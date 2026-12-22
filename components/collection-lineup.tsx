'use client';
import Image from 'next/image';
import Link from 'next/link';
import {landingCopy} from '@/lib/landing-copy';
import {money,type Locale} from '@/lib/catalog';
import {Buy} from './commerce';
import {useCart} from './cart';

export function CollectionLineup({locale}:{locale:Locale}){
  const text=landingCopy[locale];
  const {products}=useCart();

  return <section className="collection-lineup" aria-labelledby="collection-lineup-title">
    <header className="collection-lineup-heading">
      <div>
        <p className="eyebrow">{text.collectionEyebrow}</p>
        <h2 id="collection-lineup-title">{text.collectionTitle}</h2>
      </div>
      <p className="collection-lineup-intro">{text.collectionBody}</p>
    </header>
    <div className="collection-lineup-layout">
      <figure className="collection-reference">
        <div className="collection-reference-image">
          <Image src="/media/images/WhatsApp%20Image%202026-12-22%20at%2012.54.38%20(4).jpeg" alt={text.collectionPhotoAlt} fill sizes="100vw"/>
        </div>
      </figure>
      <div className="collection-products">
        <ol>
          {products.map((product,index)=><li className="collection-product" key={product.id}>
            <span className="collection-product-number" aria-hidden="true">{String(index+1).padStart(2,'0')}</span>
            <div className="collection-product-info">
              <Link href={`/${locale}/shop/${product.id}`}>
                <h3>{product.name}</h3>
              </Link>
              <p>{product.weight}</p>
            </div>
            <strong>{money(product.price,locale,product.currency)}</strong>
            <div className="collection-product-action">
              <Buy product={product} locale={locale}/>
            </div>
          </li>)}
        </ol>
        <p className="collection-products-label">{text.collectionDisclaimer}</p>
      </div>
    </div>
  </section>;
}
