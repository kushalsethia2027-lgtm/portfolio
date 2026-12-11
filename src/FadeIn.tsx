import {motion} from 'framer-motion';
import type {ReactNode} from 'react';
export function FadeIn({children,delay=0,y=30,paused=false,className=''}:{children:ReactNode,delay?:number,y?:number,paused?:boolean,className?:string}){
 return <motion.div className={className} initial={paused?false:{opacity:0,y}} animate={{opacity:1,y:0}} transition={{duration:paused?0:.7,delay:paused?0:delay,ease:[.25,.1,.25,1]}}>{children}</motion.div>
}
