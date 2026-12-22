import {z} from 'zod';
import {createCheckout} from '@/lib/shopify';
import {locales} from '@/lib/catalog';

const schema=z.object({locale:z.enum(locales),lines:z.array(z.object({id:z.string().min(1).max(200),quantity:z.number().int().min(1).max(99)})).min(1).max(50)});

export async function POST(request:Request){
 try{
  const raw=await request.text();
  if(raw.length>12000)return Response.json({message:'Request too large.'},{status:413});
  const parsed=schema.safeParse(JSON.parse(raw));
  if(!parsed.success)return Response.json({message:'Please verify your cart.'},{status:400});
  const forwarded=request.headers.get('x-forwarded-for')?.split(',')[0]?.trim();
  return Response.json({checkoutUrl:await createCheckout(parsed.data.lines,parsed.data.locale,forwarded)});
 }catch(error){
  console.error('Shopify checkout failed',error instanceof Error?error.message:'Unknown error');
  return Response.json({message:'Checkout is temporarily unavailable.'},{status:502});
 }
}
