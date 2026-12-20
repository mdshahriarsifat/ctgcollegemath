import { Link, NavLink, Outlet } from 'react-router-dom';
import { Search, Menu, ArrowUpRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';

const nav = [
 {label:'Home',to:'/'}, {label:'Undergraduate',to:'/honours'}, {label:'Postgraduate',to:'/masters'},
 {label:'Research',to:'/research'}, {label:'Faculty & Staff',to:'/faculty'}, {label:'News & Events',to:'/news'},
 {label:'About Us',to:'/about'}, {label:'Resources',to:'/resources'}
];
type SiteSettings={college_name?:string;department_name?:string;established?:string;notice_label?:string;contact_email?:string;contact_phone?:string;address?:string;footer_intro?:string;primary_color?:string;accent_color?:string};
export default function SiteLayout(){
 const [menu,setMenu]=useState(false);const [settings,setSettings]=useState<SiteSettings>({});
 useEffect(()=>{let live=true;(async()=>{if(!supabase)return;const {data}=await supabase.from('site_settings').select('settings').eq('id','global').maybeSingle();if(live&&data?.settings){setSettings(data.settings as SiteSettings);if(data.settings.primary_color)document.documentElement.style.setProperty('--navy',data.settings.primary_color);if(data.settings.accent_color)document.documentElement.style.setProperty('--teal',data.settings.accent_color);}})();return()=>{live=false}},[]);
 return <><div className="utility"><div className="wrap utility-inner"><Link to="/" className="brand"><div className="crest">CC</div><div><strong>{settings.college_name??'CHITTAGONG COLLEGE'}</strong><span>{settings.department_name??'DEPARTMENT OF MATHEMATICS'}</span><small>{settings.established??'Established 1869'}</small></div></Link><div className="utility-links"><Link to="/news">Notice Board</Link><Link to="/about">Contact Us</Link><Link to="/admin/login" className="admin-link">Staff Login <ArrowUpRight size={13}/></Link></div></div></div>
 <header className="main-nav"><div className="wrap nav-inner"><button className="mobile-menu" onClick={()=>setMenu(!menu)} aria-label="Toggle menu"><Menu/></button><nav className={menu?'nav-links open':'nav-links'}>{nav.map(n=><NavLink key={n.to} to={n.to} end={n.to==='/'} onClick={()=>setMenu(false)}>{n.label}</NavLink>)}</nav><Link className="nav-result" to="/results">{settings.notice_label??'Results Portal'}</Link></div></header>
 <div className="department-band"><div className="wrap"><span>Department of</span> <strong>Mathematics</strong></div></div>
 <Outlet/>
 <footer className="footer"><div className="wrap footer-grid"><div><div className="footer-brand">Department of Mathematics</div><p>{settings.college_name??'Chittagong College'}<br/>{settings.address??'College Road, Chawkbazar, Chattogram, Bangladesh'}{settings.contact_phone&&<><br/>{settings.contact_phone}</>}{settings.contact_email&&<><br/><a href={`mailto:${settings.contact_email}`}>{settings.contact_email}</a></>}</p></div><div><h4>Explore</h4><Link to="/honours">Undergraduate</Link><Link to="/masters">Postgraduate</Link><Link to="/research">Research</Link><Link to="/faculty">Faculty & Staff</Link></div><div><h4>Student Information</h4><Link to="/results">Examination Results</Link><Link to="/news">Notices & News</Link><Link to="/resources">Student Resources</Link><Link to="/about">Contact Department</Link></div><div><h4>Department</h4><p>{settings.footer_intro??'Committed to mathematical learning, academic inquiry and student development.'}</p><Link to="/admin/login" className="footer-login">Administrator & Staff Login <ArrowUpRight size={14}/></Link></div></div><div className="footer-bottom"><div className="wrap">© {new Date().getFullYear()} Department of Mathematics, Chittagong College. All rights reserved.</div></div></footer></>;
}
