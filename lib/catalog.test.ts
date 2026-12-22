import {describe,expect,it} from 'vitest';
import {isLocale,locales,money} from './catalog';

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
});
