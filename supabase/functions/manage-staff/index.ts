import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';
const cors={'Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'authorization, x-client-info, apikey, content-type','Access-Control-Allow-Methods':'POST, OPTIONS'};
const reply=(body:unknown,status=200)=>new Response(JSON.stringify(body),{status,headers:{...cors,'Content-Type':'application/json'}});
Deno.serve(async req=>{
 if(req.method==='OPTIONS')return new Response('ok',{headers:cors});if(req.method!=='POST')return reply({error:'Method not allowed'},405);
 try{const url=Deno.env.get('SUPABASE_URL')!,anon=Deno.env.get('SUPABASE_ANON_KEY')!,service=Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;const auth=req.headers.get('Authorization');if(!auth)return reply({error:'Authentication required'},401);
 const caller=createClient(url,anon,{global:{headers:{Authorization:auth}}});const {data:{user}}=await caller.auth.getUser();if(!user)return reply({error:'Authentication required'},401);
 const {data:profile}=await caller.from('profiles').select('role,is_active').eq('id',user.id).single();if(profile?.role!=='super_admin'||!profile.is_active)return reply({error:'Super Administrator access required'},403);
 const admin=createClient(url,service);const body=await req.json();
 if(body.action==='invite'){const email=String(body.email??'').trim().toLowerCase(),full_name=String(body.full_name??'').trim(),role=String(body.role??'read_only');if(!email||!full_name||!['department_staff','content_editor','read_only'].includes(role))return reply({error:'Valid email, name and non-super-admin role are required.'},400);const {data,error}=await admin.auth.admin.inviteUserByEmail(email);if(error)throw error;const {error:profileError}=await admin.from('profiles').upsert({id:data.user.id,full_name,role,is_active:true});if(profileError)throw profileError;return reply({success:true,message:'Invitation sent. The user must accept it and set a password.'});}
 if(body.action==='update'){const id=String(body.id??''),role=String(body.role??'read_only'),is_active=Boolean(body.is_active);if(!id||!['department_staff','content_editor','read_only'].includes(role))return reply({error:'Invalid account update.'},400);const {error}=await admin.from('profiles').update({role,is_active,updated_at:new Date().toISOString()}).eq('id',id);if(error)throw error;return reply({success:true});}
 return reply({error:'Unknown action'},400);
 }catch(error){console.error(error);return reply({error:error instanceof Error?error.message:'Unable to manage staff account.'},500)}
});
