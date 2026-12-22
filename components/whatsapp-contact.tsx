'use client';

import {Icon} from './icon';
import type {Locale} from '@/lib/catalog';

const labels:Record<Locale,string>={
 en:'Message us on WhatsApp',
 es:'Escríbenos por WhatsApp',
 tr:'WhatsApp\u2019tan yaz\u0131n',
 de:'Per WhatsApp schreiben',
 fr:'\u00c9crivez-nous sur WhatsApp',
 it:'Scrivici su WhatsApp',
 ru:'Напишите нам в WhatsApp',
 zh:'通过 WhatsApp 联系我们',
};

const messages:Record<Locale,string>={
 en:'Hello REZARAFAEL, I would like to learn more about your premium Persian saffron.',
 es:'Hola REZARAFAEL, me gustaría saber más sobre su azafrán persa prémium.',
 tr:'Merhaba REZARAFAEL, premium \u0130ran safran\u0131n\u0131z hakk\u0131nda daha fazla bilgi almak istiyorum.',
 de:'Hallo REZARAFAEL, ich m\u00f6chte mehr \u00fcber Ihren hochwertigen persischen Safran erfahren.',
 fr:'Bonjour REZARAFAEL, je souhaite en savoir plus sur votre safran persan haut de gamme.',
 it:'Buongiorno REZARAFAEL, vorrei saperne di pi\u00f9 sul vostro pregiato zafferano persiano.',
 ru:'Здравствуйте, REZARAFAEL! Я хотел(а) бы узнать больше о вашем премиальном персидском шафране.',
 zh:'您好，REZARAFAEL！我想进一步了解贵品牌的优质波斯藏红花。',
};

export function WhatsAppContact({locale,number}:{locale:Locale;number:string}){
 const href=`https://wa.me/${number}?text=${encodeURIComponent(messages[locale])}`;
 return <a className="whatsapp-contact" href={href} target="_blank" rel="noreferrer" aria-label={labels[locale]}>
  <span className="whatsapp-contact-icon" aria-hidden="true"><Icon icon="logos:whatsapp-icon"/></span>
  <span className="whatsapp-contact-copy"><strong>WhatsApp</strong><small>{labels[locale]}</small></span>
  <Icon className="whatsapp-contact-arrow" icon="solar:arrow-right-up-linear" aria-hidden="true"/>
 </a>;
}
