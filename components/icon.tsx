import type {SVGProps} from 'react';

type Props=SVGProps<SVGSVGElement>&{icon:string};

export function Icon({icon,...props}:Props){
 const common={viewBox:'0 0 24 24',width:'1em',height:'1em',fill:'none',stroke:'currentColor',strokeWidth:1.8,strokeLinecap:'round' as const,strokeLinejoin:'round' as const,'aria-hidden':props['aria-label']?undefined:true};
 if(icon.includes('whatsapp'))return <svg {...common} {...props} viewBox="0 0 32 32"><path fill="#25D366" stroke="none" d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3Z"/><path fill="#fff" stroke="none" d="M11.2 9.2c-.3-.7-.7-.7-1-.7h-.8c-.3 0-.7.1-1.1.5-.4.4-1.4 1.4-1.4 3.4s1.5 4 1.7 4.3c.2.3 2.9 4.5 7.1 6.1 3.5 1.4 4.2 1.1 5 .9.8-.1 2.5-1 2.8-2 .4-1 .4-1.8.3-2-.1-.2-.4-.3-.9-.6l-2.9-1.4c-.4-.2-.8-.3-1.1.3-.3.4-1.1 1.4-1.4 1.7-.2.3-.5.3-.9.1-2.6-1.3-4.3-2.4-6-5.3-.4-.7.4-.7 1.2-2.2.1-.3.1-.6 0-.8l-.6-2.3Z"/></svg>;
 if(icon.includes('facebook'))return <svg {...common} {...props} viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#1877F2" stroke="none"/><path d="M13.4 20v-7h2.4l.4-2.8h-2.8V8.4c0-.8.2-1.4 1.4-1.4h1.5V4.5c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2.1H8V13h2.4v7h3Z" fill="#fff" stroke="none"/></svg>;
 if(icon.includes('global'))return <svg {...common} {...props}><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.2 2.5 3.3 5.5 3.3 9s-1.1 6.5-3.3 9c-2.2-2.5-3.3-5.5-3.3-9S9.8 5.5 12 3Z"/></svg>;
 if(icon.includes('bag'))return <svg {...common} {...props}><path d="M5.5 8.5h13l1 12h-15l1-12Z"/><path d="M9 9V6a3 3 0 0 1 6 0v3"/></svg>;
 if(icon.includes('close'))return <svg {...common} {...props}><circle cx="12" cy="12" r="9"/><path d="m9 9 6 6m0-6-6 6"/></svg>;
 if(icon.includes('minus'))return <svg {...common} {...props}><circle cx="12" cy="12" r="9"/><path d="M8 12h8"/></svg>;
 if(icon.includes('add-circle'))return <svg {...common} {...props}><circle cx="12" cy="12" r="9"/><path d="M8 12h8m-4-4v8"/></svg>;
 if(icon.includes('check'))return <svg {...common} {...props}><circle cx="12" cy="12" r="9"/><path d="m8 12 2.6 2.7L16.5 9"/></svg>;
 if(icon.includes('arrow-right-up'))return <svg {...common} {...props}><path d="M7 17 17 7M9 7h8v8"/></svg>;
 if(icon.includes('arrow-right'))return <svg {...common} {...props}><path d="M5 12h14m-5-5 5 5-5 5"/></svg>;
 if(icon.includes('arrow-down'))return <svg {...common} {...props}><path d="M12 5v14m-5-5 5 5 5-5"/></svg>;
 if(icon.includes('arrow-up'))return <svg {...common} {...props}><path d="m7 11 5-5 5 5M12 6v12"/></svg>;
 if(icon.includes('download'))return <svg {...common} {...props}><path d="M12 3v12m-4-4 4 4 4-4M5 20h14"/></svg>;
 if(icon.includes('diskette'))return <svg {...common} {...props}><path d="M5 3h12l2 2v16H5V3Z"/><path d="M8 3v6h8V3M8 21v-7h8v7"/></svg>;
 if(icon.includes('gallery'))return <svg {...common} {...props}><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="9" r="1.5"/><path d="m5 18 5-5 3 3 2-2 4 4M18 2v5m-2.5-2.5h5"/></svg>;
 if(icon.includes('video'))return <svg {...common} {...props}><rect x="3" y="5" width="14" height="14" rx="2"/><path d="m17 10 4-2v8l-4-2v-4ZM9 9l4 3-4 3V9Z"/></svg>;
 if(icon.includes('magnifer'))return <svg {...common} {...props}><circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/></svg>;
 if(icon.includes('info'))return <svg {...common} {...props}><circle cx="12" cy="12" r="9"/><path d="M12 11v6m0-10v.2"/></svg>;
 return <svg {...common} {...props}><circle cx="12" cy="12" r="9"/></svg>;
}
