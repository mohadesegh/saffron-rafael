'use client';
import Link from 'next/link';
import {usePathname,useRouter} from 'next/navigation';
import {useEffect,useRef,useState} from 'react';
import {Badge,IconButton,Menu,MenuItem} from '@mui/material';
import {Icon} from '@iconify/react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import {copy,locales,type Locale} from '@/lib/catalog';
import {useCart} from './cart';

export function Header({locale}:{locale:Locale}){
 const {lines,openBag}=useCart();const router=useRouter();const t=copy[locale];const count=lines.reduce((n,line)=>n+line.quantity,0);const [languageAnchor,setLanguageAnchor]=useState<HTMLElement|null>(null);
 return <header className="header"><div className="header-inner"><Link className="wordmark" href={`/${locale}`}>RezaRafael<small>PERSIAN SAFFRON</small></Link><nav aria-label="Main navigation"><Link href={`/${locale}#journey`}>{t.story}</Link><Link href={`/${locale}/shop`}>{t.shop}</Link><Link href={`/${locale}/wholesale`}>{t.wholesale}</Link></nav><div className="header-end"><IconButton className="language-trigger" aria-label="Change language" aria-haspopup="menu" aria-expanded={Boolean(languageAnchor)} onClick={event=>setLanguageAnchor(event.currentTarget)}><Icon icon="solar:global-linear"/><small>{locale.toUpperCase()}</small></IconButton><Menu anchorEl={languageAnchor} open={Boolean(languageAnchor)} onClose={()=>setLanguageAnchor(null)} slotProps={{paper:{className:'language-menu'}}}>{locales.map(item=><MenuItem key={item} selected={item===locale} onClick={()=>{setLanguageAnchor(null);router.push(`/${item}`)}}><span>{item.toUpperCase()}</span><Icon icon={item===locale?'solar:check-circle-bold':'solar:global-linear'}/></MenuItem>)}</Menu><IconButton className="bag-trigger" onClick={openBag} aria-label={`${t.bag}, ${count} items`}><Badge badgeContent={count} color="secondary" showZero><Icon icon="solar:bag-4-bold-duotone"/></Badge></IconButton></div></div></header>
}

export function MotionRoot(){
 const path=usePathname();const overlay=useRef<HTMLDivElement>(null);
 useEffect(()=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;gsap.registerPlugin(ScrollTrigger);const lenis=new Lenis({autoRaf:false,prevent:node=>Boolean(node.closest('.bag-drawer'))});const update=()=>ScrollTrigger.update();const tick=(time:number)=>lenis.raf(time*1000);lenis.on('scroll',update);gsap.ticker.add(tick);return()=>{gsap.ticker.remove(tick);lenis.destroy()}},[]);
 useEffect(()=>{if(!overlay.current||matchMedia('(prefers-reduced-motion: reduce)').matches)return;const animation=gsap.fromTo(overlay.current,{scaleY:1,transformOrigin:'top'},{scaleY:0,duration:.7,ease:'power3.inOut'});return()=>{animation.kill()}},[path]);
 return <div aria-hidden="true" ref={overlay} className="route-wipe"/>
}
