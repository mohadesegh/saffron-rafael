import {isAdmin} from '@/lib/admin-auth';
import {saveSiteContent} from '@/lib/site-content';
import {revalidatePath} from 'next/cache';
import {locales} from '@/lib/catalog';
export const runtime='nodejs';
export async function PUT(request:Request){if(!await isAdmin())return Response.json({error:'Unauthorized'},{status:401});try{await saveSiteContent(await request.json());for(const locale of locales){revalidatePath(`/${locale}`);revalidatePath(`/${locale}/shop`);revalidatePath(`/${locale}/shop/[id]`,'page')}return Response.json({ok:true})}catch{return Response.json({error:'Invalid content'},{status:400})}}
