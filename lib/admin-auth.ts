import {createHash,timingSafeEqual} from 'node:crypto';
import {cookies} from 'next/headers';
const cookieName='rr_admin';
const digest=(value:string)=>createHash('sha256').update(value).digest('hex');
export function adminConfigured(){return Boolean(process.env.ADMIN_USERNAME&&process.env.ADMIN_PASSWORD&&process.env.ADMIN_SECRET)}
function safeEqual(value:string,expected:string){return timingSafeEqual(Buffer.from(digest(value)),Buffer.from(digest(expected)))}
export function validCredentials(username:string,password:string){const expectedUser=process.env.ADMIN_USERNAME;const expectedPassword=process.env.ADMIN_PASSWORD;if(!expectedUser||!expectedPassword)return false;return safeEqual(username,expectedUser)&&safeEqual(password,expectedPassword)}
export function adminToken(){return digest(`${process.env.ADMIN_USERNAME}:${process.env.ADMIN_PASSWORD}:${process.env.ADMIN_SECRET}`)}
export async function isAdmin(){return adminConfigured()&&(await cookies()).get(cookieName)?.value===adminToken()}
export async function setAdminCookie(){(await cookies()).set(cookieName,adminToken(),{httpOnly:true,sameSite:'strict',secure:process.env.NODE_ENV==='production',path:'/',maxAge:28800})}
export async function clearAdminCookie(){(await cookies()).delete(cookieName)}
