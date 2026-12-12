import {isAdmin} from '@/lib/admin-auth';
import {getSiteContent} from '@/lib/site-content';
export const runtime='nodejs';
export async function GET(){if(!await isAdmin())return Response.json({error:'Unauthorized'},{status:401});const content=await getSiteContent();return new Response(JSON.stringify({format:'rezarafael-site-content',version:1,exportedAt:new Date().toISOString(),content},null,2),{headers:{'content-type':'application/json; charset=utf-8','content-disposition':`attachment; filename="rezarafael-content-${new Date().toISOString().slice(0,10)}.json"`}})}
