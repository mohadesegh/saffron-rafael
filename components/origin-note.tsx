import Link from 'next/link';
import {landingCopy} from '@/lib/landing-copy';
import type {Locale} from '@/lib/catalog';
import {Icon} from './icon';

export function OriginNote({locale}:{locale:Locale}){
 const text=landingCopy[locale];
 return <section className="origin-note" aria-labelledby="origin-note-title">
  <p className="origin-note-kicker">{text.originEyebrow}</p>
  <div className="origin-note-grid">
   <h2 id="origin-note-title">{text.originTitle}</h2>
   <div className="origin-note-copy">
    <p>{text.originBody}</p>
    <Link href="#journey">{text.originLink}<Icon icon="solar:arrow-right-up-linear" aria-hidden="true"/></Link>
   </div>
  </div>
 </section>;
}
