import type Lenis from 'lenis';
let instance:Lenis|null=null;
export function setSmoothScroll(value:Lenis|null){instance=value;}
export function scrollToPosition(value:number,immediate=false){if(instance)instance.scrollTo(value,{immediate});else window.scrollTo({top:value,behavior:immediate?'instant':'smooth'});}
