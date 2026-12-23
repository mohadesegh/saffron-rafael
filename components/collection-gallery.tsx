'use client';

import {useState} from 'react';
import Image from 'next/image';
import {landingCopy} from '@/lib/landing-copy';
import type {Locale} from '@/lib/catalog';
import {Icon} from './icon';

export function CollectionGallery({locale,images,label,priority=false,sizes='(max-width: 760px) 88vw, 56vw'}:{locale:Locale;images:readonly string[];label:string;priority?:boolean;sizes?:string}){
  const text=landingCopy[locale];
  const [activeIndex,setActiveIndex]=useState(0);
  const activeImage=images[activeIndex];
  const thumbnails=images.map((_,index)=>index).filter(index=>index!==activeIndex);
  const move=(direction:-1|1)=>setActiveIndex(index=>(index+direction+images.length)%images.length);

  return <div className="collection-gallery" role="group" aria-roledescription="carousel" aria-label={label}>
    <figure className="collection-gallery-feature">
      <Image src={activeImage} alt={label} fill sizes={sizes} priority={priority&&activeIndex===0}/>
      <button className="collection-gallery-previous" type="button" aria-label={text.collectionPreviousImage} onClick={()=>move(-1)}>
        <Icon icon="solar:arrow-right-linear" aria-hidden="true"/>
      </button>
      <button className="collection-gallery-next" type="button" aria-label={text.collectionNextImage} onClick={()=>move(1)}>
        <Icon icon="solar:arrow-right-linear" aria-hidden="true"/>
      </button>
    </figure>
    <div className="collection-gallery-thumbnails">
      {thumbnails.map(index=><button className="collection-gallery-thumbnail" type="button" key={images[index]} aria-label={`${text.collectionSelectImage} ${index+1} ${label}`} onClick={()=>setActiveIndex(index)}>
        <Image src={images[index]} alt="" fill sizes="(max-width: 760px) 28vw, 18vw" loading="lazy"/>
      </button>)}
    </div>
    <p className="collection-gallery-position" aria-live="polite">{activeIndex+1} / {images.length}</p>
  </div>;
}
