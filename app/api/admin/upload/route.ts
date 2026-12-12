import {promises as fs} from 'node:fs';
import path from 'node:path';
import {randomUUID} from 'node:crypto';
import {isAdmin} from '@/lib/admin-auth';
export const runtime='nodejs';
const allowed=new Map([['image/jpeg','.jpg'],['image/png','.png'],['image/webp','.webp'],['image/avif','.avif'],['video/mp4','.mp4'],['video/webm','.webm']]);
export async function POST(request:Request){if(!await isAdmin())return Response.json({error:'Unauthorized'},{status:401});const data=await request.formData();const file=data.get('file');const blockId=String(data.get('blockId')??'media').replace(/[^a-z0-9-]/gi,'');if(!(file instanceof File)||!allowed.has(file.type)||file.size>30*1024*1024)return Response.json({error:'Invalid file'},{status:400});const name=`${blockId}-${randomUUID()}${allowed.get(file.type)}`;const directory=path.join(process.cwd(),'public','media','uploads');await fs.mkdir(directory,{recursive:true});await fs.writeFile(path.join(directory,name),Buffer.from(await file.arrayBuffer()));return Response.json({url:`/media/uploads/${name}`})}
