import Link from 'next/link';
import {Icon} from './icon';
import {copy,footerMeta,getInterfaceCopy,type Locale} from '@/lib/catalog';
import type {SiteContent} from '@/lib/site-content';
export function SiteFooter({locale,seo}:{locale:Locale;seo:SiteContent['seo']}){
 const text=getInterfaceCopy(locale);
 const message=encodeURIComponent(text.whatsappMessage);
 const whatsapp=seo.whatsappNumber?`https://wa.me/${seo.whatsappNumber}?text=${message}`:`https://wa.me/?text=${message}`;
 return <footer className="site-footer">
  <div className="footer-lead">
   <p className="eyebrow">{text.footerEyebrow}</p>
   <h2>{text.footerTitle}</h2>
   <p className="footer-intro">{text.footerIntro}</p>
  </div>
  <div className="footer-grid">
   <div>
    <span className="wordmark">RezaRafael<small>{footerMeta[locale].brandDescriptor}</small></span>
    <p>{text.footerBrand}</p>
    <div className="footer-socials">
     <a href={seo.facebookUrl} target="_blank" rel="noreferrer" aria-label={text.facebookLabel}><Icon icon="logos:facebook"/></a>
     <a href={whatsapp} target="_blank" rel="noreferrer" aria-label={text.whatsappLabel}><Icon icon="logos:whatsapp-icon"/></a>
    </div>
   </div>
   <nav aria-label={footerMeta[locale].navigationLabel}>
    <strong>{text.explore}</strong>
    <Link href={`/${locale}`}>{text.ourStory}</Link>
    <Link href={`/${locale}/shop`}>{copy[locale].shop}</Link>
    <Link href={`/${locale}/wholesale`}>{copy[locale].wholesale}</Link>
   </nav>
   <div className="footer-contact">
    <strong>{text.enquiries}</strong>
    <Link href={whatsapp} target="_blank" rel="noreferrer">{text.talkWhatsApp} <Icon icon="solar:arrow-right-up-linear"/></Link>
    <Link href={seo.facebookUrl} target="_blank" rel="noreferrer">{text.followFacebook} <Icon icon="solar:arrow-right-up-linear"/></Link>
   </div>
  </div>
  <div className="footer-base">
   <small>© {new Date().getFullYear()} RezaRafael</small>
   <small>{text.development}</small>
   <a href="#main">{text.backToTop} <Icon icon="solar:arrow-up-linear"/></a>
  </div>
 </footer>;
}
