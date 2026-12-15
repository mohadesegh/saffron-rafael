import Image from 'next/image';
import Link from 'next/link';
import {copy,type Locale} from '@/lib/catalog';
import type {SiteContent} from '@/lib/site-content';
import {OriginNote} from './origin-note';
import {CollectionLineup} from './collection-lineup';
import {HeroFacts} from './hero-facts';
import {JourneyMotion} from './journey-motion';
import {Icon} from './icon';
import {journeyCopy} from '@/lib/journey-copy';

function Film({poster,source,priority=false}:{poster:string;source:string;priority?:boolean}){
  const eager=priority||!source;
  return <div className="film" data-film>
    <Image src={poster} alt="" fill sizes="100vw" priority={eager} quality={92} className="poster"/>
    {source&&<video data-src={source} poster={poster} muted playsInline loop preload="none" className="video" aria-hidden="true">Your browser does not support background video.</video>}
  </div>;
}

export function Journey({locale,content}:{locale:Locale;content:SiteContent}){
  const t=copy[locale];
  const localized=journeyCopy[locale];
  const cmsPublished=content.updatedAt!==new Date(0).toISOString();
  const heroTitle=locale==='en'&&cmsPublished?content.hero.title:t.hero;
  const heroBody=locale==='en'&&cmsPublished?content.hero.body:t.sub;

  return <div data-journey-root>
    <JourneyMotion/>
    <div className="progress"/>
    <section className="hero home-hero">
      <Film poster={content.hero.media.poster} source="" priority/>
      <div className="hero-copy">
        <p className="eyebrow">{localized?.heroEyebrow??content.hero.eyebrow}</p>
        <h1>{heroTitle}</h1>
        <p className="hero-intro">{heroBody}</p>
        <div className="hero-actions">
          <Link className="button" href={`/${locale}/shop`}>{t.shop}<Icon icon="solar:arrow-right-linear" aria-hidden="true"/></Link>
          <a className="text-link" href="#journey" data-journey-link>{localized?.journeyLink??'Explore the journey'} <Icon icon="solar:arrow-down-linear" aria-hidden="true"/></a>
        </div>
      </div>
    </section>
    <HeroFacts locale={locale}/>
    <CollectionLineup locale={locale}/>
    <OriginNote locale={locale}/>
    <div id="journey" className="journey-sequence" tabIndex={-1}>
      {content.scenes.map((scene,i)=>{const text=localized?.scenes[i]??scene;return <section className={`chapter ${i%2?'alternate':''} ${i===8||i===9?'gold':''}`} data-chapter={String(i+1).padStart(2,'0')} key={scene.id}>
        <div className="sticky-scene">
          <Film poster={scene.media.poster} source={scene.media.video}/>
          <div className="chapter-frame" aria-hidden="true"/>
          <div className="chapter-copy">
            <p className="eyebrow reveal">{text.eyebrow}</p>
            <h2 className="reveal">{text.title}</h2>
            <p className="reveal">{text.body}</p>
          </div>
          <div className="chapter-rail" aria-hidden="true"><span>{localized?.fromCorm??'From corm'}</span><i/><strong>{String(i+1).padStart(2,'0')}</strong><i/><span>{localized?.toTable??'To table'}</span></div>
          <span className="chapter-number" aria-hidden="true"><small>{localized?.chapter??'Chapter'}</small>{String(i+1).padStart(2,'0')}<em>/ 10</em></span>
        </div>
      </section>})}
    </div>
    <section className="hero finale">
      <Film poster={content.finale.media.poster} source={content.finale.media.video}/>
      <div className="hero-copy">
        <p className="eyebrow">{localized?.finaleEyebrow??content.finale.eyebrow}</p>
        <h2>{localized?.finaleTitle??content.finale.title}</h2>
        <div className="hero-actions"><Link className="button" href={`/${locale}/shop`}>{t.shop}<Icon icon="solar:arrow-right-up-linear" aria-hidden="true"/></Link><Link className="text-link" href={`/${locale}/wholesale`}>{t.wholesale}<Icon icon="solar:arrow-right-up-linear" aria-hidden="true"/></Link></div>
      </div>
    </section>
  </div>;
}
