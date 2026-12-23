'use client';
import {useState,type FormEvent} from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {copy,money,type Locale,type Product} from '@/lib/catalog';
import {commerceCopy,localizeInquiryResponse} from '@/lib/commerce-copy';
import {useCart} from './cart';
import {Button} from '@mui/material';
import {Icon} from './icon';

export function Buy({product,locale}:{product:Product;locale:Locale}){const {add}=useCart();return <Button className="button add-to-bag" disabled={!product.availableForSale} onClick={()=>add(product.id)} endIcon={<Icon icon="solar:bag-4-bold-duotone"/>}>{product.availableForSale?copy[locale].add:commerceCopy[locale].soldOut}</Button>}

export function Cart({locale}:{locale:Locale}){const {products,lines,set,total}=useCart();const currency=products[0]?.currency||'EUR';return <div className="commerce"><h1>{copy[locale].bag}</h1>{!lines.length?<p>Your bag is empty. <Link href={`/${locale}/shop`}>Explore collection ↗</Link></p>:<>{lines.map(l=>{const p=products.find(p=>p.id===l.id);if(!p)return null;return <article className="cart-line" key={l.id}><Image src={p.image} alt={p.name} width={140} height={100}/><div><Link href={`/${locale}/shop/${p.id}`}>{p.name}</Link><p>{p.weight}{p.weight?' · ':''}{money(p.price,locale,p.currency)}</p></div><label>Quantity <input type="number" min="1" max="99" value={l.quantity} onChange={e=>{if(e.target.valueAsNumber>0)set(l.id,e.target.valueAsNumber)}}/></label><button onClick={()=>set(l.id,0)}>Remove</button><strong>{money(p.price*l.quantity,locale,p.currency)}</strong></article>})}<p className="total">Subtotal {money(total,locale,currency)}</p><p>Shipping and taxes are calculated securely by Shopify at checkout.</p><Link className="button" href={`/${locale}/checkout`}>{copy[locale].checkout} ↗</Link></>}</div>}

export function ShopifyCheckout({locale}:{locale:Locale}){const {products,lines,total}=useCart();const [status,setStatus]=useState('');const [busy,setBusy]=useState(false);const currency=products[0]?.currency||'EUR';async function checkout(){setBusy(true);setStatus('');try{const response=await fetch('/api/shopify/checkout',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({locale,lines})});const result=await response.json() as {checkoutUrl?:string;message?:string};if(!response.ok||!result.checkoutUrl){setStatus(result.message||'Checkout is unavailable.');return}window.location.assign(result.checkoutUrl)}catch{setStatus('Connection failed. Please try again.')}finally{setBusy(false)}}return <div className="commerce narrow"><p className="eyebrow">REZARAFAEL / SECURE CHECKOUT</p><h1>{copy[locale].checkout}</h1><p>Your order, shipping, taxes and payment are completed securely by Shopify.</p><p className="total">Subtotal {money(total,locale,currency)}</p><Button className="button" onClick={checkout} disabled={busy||!lines.length} endIcon={<Icon icon="solar:arrow-right-up-linear"/>}>{busy?'Connecting to Shopify…':'Continue to secure checkout'}</Button>{!lines.length&&<p>Your bag is empty. <Link href={`/${locale}/shop`}>Explore collection ↗</Link></p>}<p role="status">{status}</p></div>}

export function Inquiry({locale,kind}:{locale:Locale;kind:'retail'|'wholesale'}){
 const {lines,total,products}=useCart();
 const [status,setStatus]=useState('');
 const [busy,setBusy]=useState(false);
 const text=commerceCopy[locale];

 async function submit(e:FormEvent<HTMLFormElement>){
  e.preventDefault();
  setBusy(true);
  setStatus('');
  const form=new FormData(e.currentTarget);
  try{
   const res=await fetch('/api/inquiry',{
    method:'POST',
    headers:{'Content-Type':'application/json'},
    body:JSON.stringify({
     kind,
     name:form.get('name'),
     email:form.get('email'),
     country:form.get('country'),
     message:form.get('message'),
     lines:kind==='retail'?lines:[],
    }),
   });
   const data:unknown=await res.json();
   if(typeof data==='object'&&data!==null&&'message' in data&&typeof data.message==='string')setStatus(localizeInquiryResponse(data.message,locale));
   else setStatus(text.unexpectedResponse);
  }catch{
   setStatus(text.connectionFailed);
  }finally{
   setBusy(false);
  }
 }

 return <div className="commerce narrow">
  <p className="eyebrow">{kind==='wholesale'?text.wholesaleEyebrow:`REZARAFAEL / ${copy[locale].checkout.toUpperCase()}`}</p>
  <h1>{kind==='retail'?copy[locale].checkout:copy[locale].wholesale}</h1>
  <p>{text.enquiryNotice}</p>
  {kind==='retail'&&<p>{text.subtotal}: {money(total,locale,products[0]?.currency||'EUR')}</p>}
  <form onSubmit={submit}>
   <label>{text.fullName}<input name="name" required maxLength={120} autoComplete="name"/></label>
   <label>{text.email}<input type="email" name="email" required autoComplete="email" maxLength={200}/></label>
   <label>{text.deliveryCountry}<input name="country" required maxLength={100} autoComplete="country-name"/></label>
   <label>{kind==='wholesale'?text.businessDetails:text.orderNotes}<textarea name="message" maxLength={2000} required={kind==='wholesale'}/></label>
   <button className="button" disabled={busy||(kind==='retail'&&!lines.length)}>{busy?text.submitting:text.requestConfirmation} ↗</button>
   <p role="status">{status}</p>
  </form>
 </div>;
}
