import Link from 'next/link';
import {landingCopy} from '@/lib/landing-copy';
import type {Locale} from '@/lib/catalog';

export function OriginNote({locale}:{locale:Locale}){
  const text=landingCopy[locale];

  return <section className="origin-note" aria-labelledby="origin-note-title">
    <p className="origin-note-kicker">{text.originEyebrow}</p>
    <div className="origin-note-grid">
      <h2 id="origin-note-title">{text.originTitle}</h2>
      <div className="origin-note-copy">
        <p>{text.originBody}</p>
        <Link href="#journey">{text.originLink}<span aria-hidden="true"> ↗</span></Link>
      </div>
    </div>
  </section>;
}