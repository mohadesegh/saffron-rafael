import {describe,expect,it} from 'vitest';
import {convertPrice,currencyByLocale,getInterfaceCopy,isLocale,locales,money,products} from './catalog';
import {commerceCopy,localizeInquiryResponse,localizeProductName} from './commerce-copy';
import {journeyCopy} from './journey-copy';
import {collectionFinaleImage,collectionLineupImage,collectionProductImageSets,collectionProductPrimaryImages,originNoteImage,productMedia} from './product-media';

describe('catalog locale helpers',()=>{
  it('supports the eight storefront locales',()=>{
    expect(locales).toEqual(['en','es','tr','de','fr','it','ru','zh']);
    for(const locale of locales)expect(isLocale(locale)).toBe(true);
    expect(isLocale('fa')).toBe(false);
  });

  it('formats sample values as localized EUR amounts',()=>{
    for(const locale of locales){
      expect(money(12345,locale)).toBe(
        new Intl.NumberFormat(locale,{style:'currency',currency:'EUR'}).format(123.45),
      );
    }
  });

  it('localizes the footer for every storefront language',()=>{
    const titles=locales.map(locale=>getInterfaceCopy(locale).footerTitle);
    expect(new Set(titles).size).toBe(locales.length);
    expect(getInterfaceCopy('tr').backToTop).toBe('Başa dön');
    expect(getInterfaceCopy('zh').backToTop).toBe('返回顶部');
  });

  it('provides all ten translated story chapters for every non-English locale',()=>{
    for(const locale of locales.filter(locale=>locale!=='en')){
      const scenes=journeyCopy[locale]?.scenes;
      expect(scenes).toHaveLength(10);
      expect(scenes?.[0].title).not.toBe('Life beneath the soil.');
    }
    expect(journeyCopy.tr?.scenes[0].title).toBe('Toprağın altındaki yaşam.');
  });

  it('localizes collection and wholesale copy in every storefront language',()=>{
    for(const locale of locales.filter(locale=>locale!=='en')){
      expect(commerceCopy[locale].shopIntro).not.toBe(commerceCopy.en.shopIntro);
      expect(commerceCopy[locale].wholesaleEyebrow).not.toBe(commerceCopy.en.wholesaleEyebrow);
      expect(commerceCopy[locale].requestConfirmation.length).toBeGreaterThan(0);
    }
    expect(localizeProductName('Persian Saffron','tr')).toBe('İran safranı');
    expect(localizeInquiryResponse('Enquiry sent. Await merchant confirmation.','tr')).toBe('Talep gönderildi. Satıcı onayı bekleniyor.');
  });

  it('offers the three requested package sizes with TRY base prices',()=>{
    expect(products.map(product=>product.weight)).toEqual(['1 g','2 g','3 g']);
    expect(products.map(product=>product.price)).toEqual([75000,120000,180000]);
    expect(products.every(product=>product.currency==='TRY')).toBe(true);
    expect(products.map(product=>product.image)).toEqual(collectionProductPrimaryImages);
    expect(currencyByLocale).toEqual({en:'USD',es:'EUR',tr:'TRY',de:'EUR',fr:'EUR',it:'EUR',ru:'RUB',zh:'CNY'});
  });

  it('converts TRY base prices using rates relative to EUR',()=>{
    expect(convertPrice(75000,'TRY','EUR',{TRY:55.083083})).toBe(1362);
    expect(convertPrice(2140,'USD','CNY',{USD:1.070243,CNY:7.184091})).toBe(14365);
    expect(convertPrice(1000,'EUR','EUR',{})).toBe(1000);
  });

  it('assigns four photos to each collection item and the requested single images to the landing sections',()=>{
    expect(collectionProductImageSets.map(images=>images.length)).toEqual([4,4,4]);
    expect(collectionProductImageSets.map(images=>images[0])).toEqual(collectionProductPrimaryImages);
    expect(collectionLineupImage).toBe(productMedia[14]);
    expect(originNoteImage).toBe(productMedia[0]);
    expect(collectionFinaleImage).toBe(productMedia[18]);
    const images=[...collectionProductImageSets.flat(),collectionLineupImage,originNoteImage,collectionFinaleImage];
    expect(new Set(images).size).toBe(images.length);
    for(const image of images)expect(productMedia).toContain(image);
  });
});
