'use client';

import Link from 'next/link';
import {usePathname,useRouter} from 'next/navigation';
import {useEffect,useState} from 'react';
import {Badge,IconButton,Menu,MenuItem} from '@mui/material';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import {copy,localeNames,locales,type Locale} from '@/lib/catalog';
import {useCart} from './cart';
import {Icon} from './icon';

export function Header({locale}:{locale:Locale}){
 const {lines,openBag}=useCart();
 const router=useRouter();
 const pathname=usePathname();
 const t=copy[locale];
 const count=lines.reduce((total,line)=>total+line.quantity,0);
 const [languageAnchor,setLanguageAnchor]=useState<HTMLElement|null>(null);
 const [navigationOpen,setNavigationOpen]=useState(false);
 const [scrolled,setScrolled]=useState(false);
 const navigationId='primary-navigation';

 useEffect(()=>{
  const update=()=>setScrolled(window.scrollY>48);
  update();
  window.addEventListener('scroll',update,{passive:true});
  return()=>window.removeEventListener('scroll',update);
 },[]);

 return <header className={`header ${navigationOpen?'navigation-open':''} ${scrolled?'scrolled':''}`}>
  <div className="header-inner">
   <Link className="wordmark" href={`/${locale}`} onClick={()=>setNavigationOpen(false)}>RezaRafael<small>Persian saffron</small></Link>
   <nav id={navigationId} aria-label={t.mainNavigation}>
    <Link href={`/${locale}#journey`} onClick={()=>setNavigationOpen(false)}>{t.story}</Link>
    <Link href={`/${locale}/shop`} onClick={()=>setNavigationOpen(false)}>{t.shop}</Link>
    <Link href={`/${locale}/wholesale`} onClick={()=>setNavigationOpen(false)}>{t.wholesale}</Link>
   </nav>
   <div className="header-end">
    <IconButton className="language-trigger" aria-label={t.changeLanguage} aria-haspopup="menu" aria-expanded={Boolean(languageAnchor)} onClick={event=>setLanguageAnchor(event.currentTarget)}>
     <Icon icon="solar:global-linear"/><small>{locale.toUpperCase()}</small>
    </IconButton>
    <Menu anchorEl={languageAnchor} open={Boolean(languageAnchor)} onClose={()=>setLanguageAnchor(null)} slotProps={{paper:{className:'language-menu'}}}>
     {locales.map(item=><MenuItem key={item} lang={item} selected={item===locale} onClick={()=>{setLanguageAnchor(null);router.push(pathname.replace(/^\/[a-z]{2}(?=\/|$)/,`/${item}`))}}><span>{localeNames[item]}</span><small>{item.toUpperCase()}</small><Icon icon={item===locale?'solar:check-circle-bold':'solar:global-linear'}/></MenuItem>)}
    </Menu>
    <IconButton className="bag-trigger" onClick={openBag} aria-label={`${t.bag}, ${count} ${t.items}`}>
     <Badge badgeContent={count} color="secondary" showZero><Icon icon="solar:bag-4-bold-duotone"/></Badge>
    </IconButton>
    <button className="navigation-trigger" type="button" aria-controls={navigationId} aria-expanded={navigationOpen} aria-label={navigationOpen?t.closeNavigation:t.openNavigation} onClick={()=>setNavigationOpen(open=>!open)}>
     <span/><span/>
    </button>
   </div>
  </div>
 </header>;
}

export function MotionRoot(){
 useEffect(()=>{
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  gsap.registerPlugin(ScrollTrigger);
  const lenis=new Lenis({autoRaf:false,prevent:node=>Boolean(node.closest('.bag-drawer'))});
  const update=()=>ScrollTrigger.update();
  const tick=(time:number)=>lenis.raf(time*1000);
  lenis.on('scroll',update);
  gsap.ticker.add(tick);
  return()=>{gsap.ticker.remove(tick);lenis.destroy()};
 },[]);
 return null;
}
