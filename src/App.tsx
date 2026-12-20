import { Routes, Route, Navigate } from 'react-router-dom';
import SiteLayout from './components/SiteLayout';
import Home from './pages/Home';
import GenericPage from './pages/GenericPage';
import Results from './pages/Results';
import Login from './admin/Login';
import Dashboard from './admin/Dashboard';

export default function App(){return <Routes><Route element={<SiteLayout/>}><Route index element={<Home/>}/><Route path="/results" element={<Results/>}/>{['why-mathematics','honours','masters','research','faculty','news','resources','about'].map(slug=><Route key={slug} path={`/${slug}`} element={<GenericPage/>}/>)}<Route path="/:slug" element={<GenericPage/>}/></Route><Route path="/admin/login" element={<Login/>}/><Route path="/admin" element={<Dashboard/>}/><Route path="*" element={<Navigate to="/" replace/>}/></Routes>}
