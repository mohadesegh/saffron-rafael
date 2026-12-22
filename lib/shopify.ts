import 'server-only';
import {cache} from 'react';
import {products as sampleProducts,type Locale,type Product} from './catalog';
import {getSiteContent} from './site-content';

const apiVersion='2026-10';
type GraphQlResponse<T>={data?:T;errors?:Array<{message:string}>};

function config(){
 const domain=process.env.SHOPIFY_STORE_DOMAIN?.trim().replace(/^https?:\/\//,'').replace(/\/$/,'');
 const token=process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN?.trim();
 return domain&&token?{domain,token}:null;
}

async function shopifyFetch<T>(query:string,variables:Record<string,unknown>={},buyerIp?:string,mutation=false):Promise<T>{
 const settings=config();
 if(!settings)throw new Error('Shopify is not configured.');
 const endpoint=`https://${settings.domain}/api/${apiVersion}/graphql.json`;
 const body=JSON.stringify({query,variables});
 const request=(authenticated:boolean)=>fetch(endpoint,{method:'POST',headers:{'content-type':'application/json',...(authenticated?{'X-Shopify-Storefront-Access-Token':settings.token}:{}),...(buyerIp?{'Shopify-Storefront-Buyer-IP':buyerIp}:{})},body,...(mutation?{cache:'no-store' as const}:{next:{revalidate:300}})});
 let response=await request(true);
 if(response.status===401)response=await request(false);
 const result=await response.json() as GraphQlResponse<T>;
 if(!response.ok||result.errors?.length||!result.data)throw new Error(result.errors?.[0]?.message||`Shopify request failed (${response.status}).`);
 return result.data;
}

type ShopifyProductNode={handle:string;title:string;description:string;featuredImage:{url:string;altText:string|null}|null;variants:{nodes:Array<{id:string;title:string;availableForSale:boolean;price:{amount:string;currencyCode:string}}>}};

const shopifyLanguage:Record<Locale,string>={en:'EN',es:'ES',tr:'TR',de:'DE',fr:'FR',it:'IT',ru:'RU',zh:'ZH_CN'};

export const getCatalog=cache(async(locale:Locale='en'):Promise<Product[]>=>{
 const managedProducts=(await getSiteContent()).products;
 if(managedProducts.length)return managedProducts;
 if(!config())return sampleProducts;
 try{
  const data=await shopifyFetch<{products:{nodes:ShopifyProductNode[]}}>(`query Catalog($language: LanguageCode) @inContext(language: $language) { products(first: 20, sortKey: TITLE) { nodes { handle title description featuredImage { url altText } variants(first: 1) { nodes { id title availableForSale price { amount currencyCode } } } } } }`,{language:shopifyLanguage[locale]});
  return data.products.nodes.flatMap(product=>{const variant=product.variants.nodes[0];if(!variant||!/(^|\D)2\s*(g|gr|gram)(\D|$)/i.test(`${product.title} ${variant.title}`))return [];return [{id:product.handle,name:product.title,weight:'2 g',price:Math.round(Number(variant.price.amount)*100),currency:variant.price.currencyCode,variantId:variant.id,availableForSale:variant.availableForSale,image:'/media/images/WhatsApp%20Image%202026-12-22%20at%2012.54.38.jpeg',description:product.description}]});
 }catch(error){
  console.error('Shopify catalog unavailable; using the non-commerce sample catalog.',error instanceof Error?error.message:'Unknown error');
  return sampleProducts.map(product=>({...product,availableForSale:false}));
 }
});

export async function createCheckout(lines:Array<{id:string;quantity:number}>,locale:Locale,buyerIp?:string){
 const catalog=await getCatalog(locale);
 const cartLines=lines.map(line=>{const product=catalog.find(item=>item.id===line.id);if(!product?.variantId)throw new Error('A cart item is unavailable.');return {merchandiseId:product.variantId,quantity:line.quantity};});
 const data=await shopifyFetch<{cartCreate:{cart:{checkoutUrl:string}|null;userErrors:Array<{message:string}>}}>(`mutation CreateCart($input: CartInput!, $language: LanguageCode) @inContext(language: $language) { cartCreate(input: $input) { cart { checkoutUrl } userErrors { message } } }`,{input:{lines:cartLines},language:shopifyLanguage[locale]},buyerIp,true);
 if(data.cartCreate.userErrors.length||!data.cartCreate.cart)throw new Error(data.cartCreate.userErrors[0]?.message||'Shopify could not create the cart.');
 return data.cartCreate.cart.checkoutUrl;
}
