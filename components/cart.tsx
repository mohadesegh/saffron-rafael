'use client';
import {createContext,useCallback,useContext,useEffect,useMemo,useRef,useState,useSyncExternalStore,type ReactNode} from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {IconButton} from '@mui/material';
import {Icon} from '@iconify/react';
import {copy,money,type Locale,type Product} from '@/lib/catalog';

export type Line={id:string;quantity:number};
const EMPTY:Line[]=[];let cachedRaw:string|null=null;let cached:Line[]=EMPTY;const listeners=new Set<()=>void>();
function snapshot(){try{const raw=localStorage.getItem('rr-cart');if(raw!==cachedRaw){cachedRaw=raw;const value:unknown=JSON.parse(raw||'[]');cached=Array.isArray(value)?value.filter((x):x is Line=>typeof x==='object'&&x!==null&&typeof x.id==='string'&&Number.isInteger(x.quantity)&&x.quantity>0&&x.quantity<=99):EMPTY}return cached}catch{return EMPTY}}
function subscribe(fn:()=>void){listeners.add(fn);window.addEventListener('storage',fn);return()=>{listeners.delete(fn);window.removeEventListener('storage',fn)}}
function write(lines:Line[]){localStorage.setItem('rr-cart',JSON.stringify(lines));listeners.forEach(fn=>fn())}
type CartContext={products:Product[];lines:Line[];set:(id:string,quantity:number)=>void;add:(id:string)=>void;clear:()=>void;total:number;open:boolean;openBag:()=>void;closeBag:()=>void;toast:string|null};
const Context=createContext<CartContext|null>(null);

export function CartProvider({children,products}:{children:ReactNode;products:Product[]}){
 const lines=useSyncExternalStore(subscribe,snapshot,()=>EMPTY);const [open,setOpen]=useState(false);const [toast,setToast]=useState<string|null>(null);const timer=useRef<ReturnType<typeof setTimeout>|null>(null);
 const set=useCallback((id:string,quantity:number)=>{if(!products.some(p=>p.id===id))return;const q=Math.min(99,Math.max(0,Math.floor(quantity)));write([...snapshot().filter(l=>l.id!==id),...(q?[{id,quantity:q}]:[])])},[products]);
 const add=useCallback((id:string)=>{set(id,(snapshot().find(l=>l.id===id)?.quantity||0)+1);setOpen(true);setToast(id);if(timer.current)clearTimeout(timer.current);timer.current=setTimeout(()=>setToast(null),2800)},[set]);
 const clear=useCallback(()=>write([]),[]);const openBag=useCallback(()=>setOpen(true),[]);const closeBag=useCallback(()=>setOpen(false),[]);const total=useMemo(()=>lines.reduce((sum,l)=>sum+(products.find(p=>p.id===l.id)?.price||0)*l.quantity,0),[lines,products]);
 const value=useMemo(()=>({products,lines,set,add,clear,total,open,openBag,closeBag,toast}),[products,lines,set,add,clear,total,open,openBag,closeBag,toast]);
 useEffect(()=>()=>{if(timer.current)clearTimeout(timer.current)},[]);return <Context.Provider value={value}>{children}</Context.Provider>;
}
export function useCart(){const cart=useContext(Context);if(!cart)throw Error('Missing CartProvider');return cart}

export function CartDrawer({locale}:{locale:Locale}){
 const {products,lines,set,total,open,closeBag,toast}=useCart();const closeRef=useRef<HTMLButtonElement>(null);const count=lines.reduce((sum,line)=>sum+line.quantity,0);const currency=products[0]?.currency||'EUR';
 useEffect(()=>{if(!open)return;const previous=document.activeElement as HTMLElement|null;const scrollY=window.scrollY;const body=document.body;const html=document.documentElement;html.classList.add('bag-open');body.classList.add('bag-open');Object.assign(body.style,{position:'fixed',top:`-${scrollY}px`,left:'0',right:'0',width:'100%'});closeRef.current?.focus();const key=(event:KeyboardEvent)=>{if(event.key==='Escape')closeBag()};window.addEventListener('keydown',key);return()=>{html.classList.remove('bag-open');body.classList.remove('bag-open');body.style.position='';body.style.top='';body.style.left='';body.style.right='';body.style.width='';window.scrollTo(0,scrollY);window.removeEventListener('keydown',key);previous?.focus()}},[open,closeBag]);
 const added=products.find(product=>product.id===toast);
 return <><div className={`bag-backdrop ${open?'is-open':''}`} onClick={closeBag} aria-hidden="true"/><aside className={`bag-drawer ${open?'is-open':''}`} aria-hidden={!open} aria-label={copy[locale].bag}><header><div><p className="bag-kicker">REZARAFAEL / BAG</p><h2>{copy[locale].bag} <sup>{count}</sup></h2></div><IconButton ref={closeRef} className="bag-close" onClick={closeBag} aria-label="Close bag"><Icon icon="solar:close-circle-linear"/></IconButton></header><div className="bag-lines">{!lines.length?<div className="bag-empty"><Icon icon="solar:bag-4-bold-duotone"/><h3>Your bag is empty.</h3><p>Discover the collection and choose your saffron ritual.</p><Link href={`/${locale}/shop`} onClick={closeBag}>Explore collection <Icon icon="solar:arrow-right-up-linear"/></Link></div>:lines.map(line=>{const product=products.find(item=>item.id===line.id);if(!product)return null;return <article className="bag-line" key={line.id}><Image src={product.image} alt="" width={92} height={112}/><div><Link href={`/${locale}/shop/${product.id}`} onClick={closeBag}>{product.name}</Link><small>{product.weight}</small><div className="bag-quantity"><IconButton onClick={()=>set(line.id,line.quantity-1)} aria-label={`Remove one ${product.name}`}><Icon icon="solar:minus-circle-linear"/></IconButton><span>{line.quantity}</span><IconButton onClick={()=>set(line.id,line.quantity+1)} aria-label={`Add one ${product.name}`}><Icon icon="solar:add-circle-linear"/></IconButton></div></div><strong>{money(product.price*line.quantity,locale,product.currency)}</strong></article>})}</div>{Boolean(lines.length)&&<footer><div><span>Subtotal</span><strong>{money(total,locale,currency)}</strong></div><small>Shipping and taxes are calculated securely by Shopify.</small><Link className="bag-checkout" href={`/${locale}/checkout`} onClick={closeBag}>{copy[locale].checkout}<Icon icon="solar:arrow-right-up-linear"/></Link><Link className="bag-view" href={`/${locale}/cart`} onClick={closeBag}>View full bag</Link></footer>}</aside><div className={`bag-toast ${added?'is-visible':''}`} role="status" aria-live="polite">{added&&<><span className="bag-toast-check"><Icon icon="solar:check-circle-bold"/></span><div><strong>Added to bag</strong><small>{added.name}</small></div></>}</div></>;
}
