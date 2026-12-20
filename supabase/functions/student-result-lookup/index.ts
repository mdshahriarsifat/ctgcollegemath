import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';
const cors={ 'Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'authorization, x-client-info, apikey, content-type','Access-Control-Allow-Methods':'POST, OPTIONS' };
const json=(body:unknown,status=200)=>new Response(JSON.stringify(body),{status,headers:{...cors,'Content-Type':'application/json'}});
async function hash(value:string){const bytes=new TextEncoder().encode(value);const digest=await crypto.subtle.digest('SHA-256',bytes);return [...new Uint8Array(digest)].map(x=>x.toString(16).padStart(2,'0')).join('');}
Deno.serve(async(req)=>{
 if(req.method==='OPTIONS')return new Response('ok',{headers:cors});if(req.method!=='POST')return json({error:'Method not allowed'},405);
 const {SUPABASE_URL,SUPABASE_SERVICE_ROLE_KEY}=Deno.env.toObject();if(!SUPABASE_URL||!SUPABASE_SERVICE_ROLE_KEY)return json({error:'Results service is not configured'},503);
 try{
  const body=await req.json();const roll=String(body.roll_number??'').trim();const reg=String(body.registration_number??'').trim();const session=String(body.session??'').trim();const exam=String(body.exam_name??'').trim();
  if(!roll||!reg||!session||!exam||roll.length>32||reg.length>48||session.length>20||exam.length>100)return json({error:'Please provide valid examination details.'},400);
  const forwarded=req.headers.get('x-forwarded-for')??'unknown';const ipHash=await hash(forwarded.split(',')[0].trim());const db=createClient(SUPABASE_URL,SUPABASE_SERVICE_ROLE_KEY);
  const since=new Date(Date.now()-15*60*1000).toISOString();const {count}=await db.from('result_lookup_attempts').select('*',{count:'exact',head:true}).eq('ip_hash',ipHash).gte('attempted_at',since);
  if((count??0)>=20)return json({error:'Too many attempts. Please wait and try again later.'},429);
  await db.from('result_lookup_attempts').insert({ip_hash:ipHash});
  const {data,error}=await db.from('student_results').select('student_name,roll_number,registration_number,programme,year_level,session,exam_name,gpa,result_status,subjects,exam_sessions!inner(import_status)').eq('roll_number',roll).eq('registration_number',reg).eq('session',session).eq('exam_name',exam).eq('exam_sessions.import_status','published').maybeSingle();
  if(error)throw error;if(!data)return json({result:null});
  const {exam_sessions:_,...safeResult}=data as Record<string,unknown>;
  return json({result:safeResult});
 }catch(e){console.error(e);return json({error:'Unable to retrieve the result at this time.'},500);}
});
