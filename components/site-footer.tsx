import Link from 'next/link';
import {Icon} from './icon';
import {copy,getInterfaceCopy,type Locale} from '@/lib/catalog';
import type {SiteContent} from '@/lib/site-content';

export function SiteFooter({locale,seo}:{locale:Locale;seo:SiteContent['seo']}){
 const t=getInterfaceCopy(locale);
 const message=encodeURIComponent(t.whatsappMessage);
 const whatsapp=seo.whatsappNumber?`https://wa.me/${seo.whatsappNumber}?text=${message}`:`https://wa.me/?text=${message}`;
 return <footer className="site-footer">
  <div className="footer-lead"><p className="eyebrow">{t.footerEyebrow}</p><h2>{t.footerTitle}</h2><p className="footer-intro">{t.footerIntro}</p></div>
  <div className="footer-grid">
   <div><span className="wordmark">RezaRafael<small>PERSIAN SAFFRON</small></span><p>{t.footerBrand}</p><div className="footer-socials"><a href={seo.facebookUrl} target="_blank" rel="noreferrer" aria-label={t.facebookLabel}><Icon icon="logos:facebook"/></a><a href={whatsapp} target="_blank" rel="noreferrer" aria-label={t.whatsappLabel}><Icon icon="logos:whatsapp-icon"/></a></div></div>
   <nav aria-label={copy[locale].mainNavigation}><strong>{t.explore}</strong><Link href={`/${locale}`}>{t.ourStory}</Link><Link href={`/${locale}/shop`}>{copy[locale].shop}</Link><Link href={`/${locale}/wholesale`}>{copy[locale].wholesale}</Link></nav>
   <div className="footer-contact"><strong>{t.enquiries}</strong><Link href={whatsapp} target="_blank" rel="noreferrer">{t.talkWhatsApp} <Icon icon="solar:arrow-right-up-linear"/></Link><Link href={seo.facebookUrl} target="_blank" rel="noreferrer">{t.followFacebook} <Icon icon="solar:arrow-right-up-linear"/></Link></div>
  </div>
  <div className="footer-base"><small>© {new Date().getFullYear()} RezaRafael</small><small>{t.development}</small><a href="#main">{t.backToTop} <Icon icon="solar:arrow-up-linear"/></a></div>
 </footer>;
}
