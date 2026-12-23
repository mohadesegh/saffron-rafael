import {redirect} from 'next/navigation';
import {adminConfigured,isAdmin} from '@/lib/admin-auth';
import {getSiteContent} from '@/lib/site-content';
import {AdminEditor} from './admin-editor';
export const dynamic='force-dynamic';
export default async function AdminPage(){
 const configured=adminConfigured();
 const authenticated=await isAdmin();
 if(authenticated){
  const content=await getSiteContent();
  return <AdminEditor initial={content}/>;
 }
 return <main className="admin-login"><section><span className="admin-mark">RezaRafael</span><p className="admin-kicker">اتاق کنترل محتوا</p><h1>ورود به آتلیه</h1>{!configured&&<div className="admin-warning">برای فعال‌سازی پنل، مقادیر ورود را در فایل <code>.env.local</code> تنظیم کنید.</div>}<form action={async(formData)=>{'use server';const username=String(formData.get('username')??'');const password=String(formData.get('password')??'');const {validCredentials,setAdminCookie}=await import('@/lib/admin-auth');if(validCredentials(username,password)){await setAdminCookie();redirect('/admin')}redirect('/admin?error=1')}}><label>نام کاربری<input name="username" required autoComplete="username" defaultValue="admin" disabled={!configured}/></label><label>رمز عبور<input name="password" type="password" required autoComplete="current-password" disabled={!configured}/></label><button disabled={!configured}>ورود امن</button></form></section></main>;
}
