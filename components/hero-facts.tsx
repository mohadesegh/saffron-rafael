import {landingCopy} from '@/lib/landing-copy';
import type {Locale} from '@/lib/catalog';

export function HeroFacts({locale}:{locale:Locale}){
  const facts=landingCopy[locale].heroFacts;

  return <aside className="hero-facts" aria-label="Saffron story highlights">
    {facts.map((fact,index)=><div className="hero-fact" key={fact.label}>
      <span className="hero-fact-number">{String(index+1).padStart(2,'0')}</span>
      <div>
        <p>{fact.label}</p>
        <strong>{fact.value}</strong>
      </div>
    </div>)}
  </aside>;
}