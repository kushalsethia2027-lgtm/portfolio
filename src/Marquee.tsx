import {useEffect, useRef, useState} from 'react';
import {motion, useScroll, useTransform, useSpring} from 'framer-motion';
type Tile = {title:string;type:string;line:string;color:string;image?:string;alt?:string;video?:string;poster?:string};
const tiles:Tile[]=[
 {title:'alliantgroup',type:'GTM & transformation',line:'PIPELINE → POSSIBILITY',color:'#273e8a',image:'/assets/marquee/alliantgroup.webp',alt:'Kushal at Independence Plaza during his US HQ visit'},
 {title:'Unwind After Nine',type:'Venture building',line:'IDEA / MARKET / LEARN',color:'#733f63',image:'/assets/marquee/unwind-stall1.jpg',alt:'Kushal and teammates at their Unwind After Nine stall'},
 {title:'Jet Airways Revival',type:'Strategy case',line:'A NEW FLIGHT PLAN',color:'#725338',video:'/assets/marquee/jet-airways.mp4',poster:'/assets/marquee/jet-airways-poster.webp',alt:'Jet Airways Revival project video'},
 {title:'My work family',type:'Team alliantgroup',line:'MORE THAN A TEAM',color:'#43395f',video:'/assets/marquee/alliant-team.mp4',poster:'/assets/marquee/alliant-team-poster.webp',alt:'Kushal and the alliantgroup team together'},
 {title:'Masters’ Union',type:'Technology & business',line:'ALWAYS A STUDENT',color:'#39444b',image:'/assets/marquee/masters-union.webp',alt:'Masters’ Union group at an event'},
 {title:'Jewelbox',type:'Founder’s office',line:'NUMBERS MEET EXECUTION',color:'#294f48',image:'/assets/marquee/jewelbox.webp',alt:'Interior of a Jewelbox store'},
];

function CardVideo({tile,paused}:{tile:Tile;paused:boolean}) {
  const ref=useRef<HTMLVideoElement>(null);
  useEffect(()=>{const video=ref.current;if(!video)return;const observer=new IntersectionObserver(entries=>{if(entries[0].isIntersecting&&!paused)video.play().catch(()=>{});else video.pause();},{threshold:0.1});observer.observe(video);return()=>{observer.disconnect();video.pause();};},[paused]);
  return <video ref={ref} className="tile-photo" src={tile.video} poster={tile.poster} aria-label={tile.alt} muted loop playsInline preload="none"/>;
}

function Row({row, paused, offset}: {row:number; paused:boolean; offset:ReturnType<typeof useScroll>['scrollY']}) {
  const groupRef = useRef<HTMLDivElement>(null);
  const [cycleWidth, setCycleWidth] = useState(1296);
  const [leadingCrop, setLeadingCrop] = useState(0);
  useEffect(() => {
    const group = groupRef.current;
    if (!group) return;
    const update = () => {
      setCycleWidth(group.getBoundingClientRect().width);
      const cardWidth = group.firstElementChild?.getBoundingClientRect().width || 420;
      setLeadingCrop(Math.max(0, cardWidth - window.innerWidth * 0.25));
    };
    const observer = new ResizeObserver(update);
    window.addEventListener('resize', update);
    update();
    observer.observe(group);
    return () => {observer.disconnect(); window.removeEventListener('resize', update);};
  }, []);
  const smoothOffset = useSpring(offset, {stiffness: 220, damping: 25, mass: 0.4});
  const x = useTransform(smoothOffset, value => {
    // Start with one quarter of the viewport showing the team card.
    // Keep the original scroll speed and opposite travel direction.
    const movement = (row === 0 ? value : -leadingCrop - Math.max(0, value + 200));
    return -cycleWidth + ((movement % cycleWidth) + cycleWidth) % cycleWidth;
  });
  const rowTiles = tiles.slice(row * 3, row * 3 + 3);
  return <div className={'marquee-window ' + (paused ? 'marquee-manual' : '')}
    tabIndex={paused ? 0 : undefined} aria-label={paused ? 'Scroll horizontally to view cards' : undefined}>
    <motion.div className="marquee-track" style={{x:paused ? 0 : x}}>
      {Array.from({length:paused ? 1 : 3}, (_, copy) => <div className="marquee-group"
        key={copy} ref={copy === 0 ? groupRef : undefined} aria-hidden={copy > 0 ? true : undefined}>
        {rowTiles.map(tile => <article key={tile.title} className={'work-tile ' + (tile.image || tile.video ? 'has-photo' : '')} style={{backgroundColor:tile.color}}>
          {tile.video ? <><CardVideo tile={tile} paused={paused}/><div className="tile-shade" aria-hidden="true"/></> : tile.image ? <><img className="tile-photo" src={tile.image} alt={tile.alt} loading="lazy"/><div className="tile-shade" aria-hidden="true"/></> : <div className="tile-art" aria-hidden="true"><i/><i/><i/></div>}
          <small>{tile.type}</small><strong>{tile.line}</strong><span>{tile.title}</span>
        </article>)}
      </div>)}
    </motion.div>
  </div>;
}
export function Marquee({paused}:{paused:boolean}) {
  const ref = useRef<HTMLElement>(null);
  const [sectionTop, setSectionTop] = useState(0);
  const [viewportHeight, setViewportHeight] = useState(0);
  const {scrollY} = useScroll();
  useEffect(() => {
    const update = () => {
      setSectionTop((ref.current?.getBoundingClientRect().top || 0) + window.scrollY);
      setViewportHeight(window.innerHeight);
    };
    window.addEventListener('resize', update);
    update();
    return () => {window.removeEventListener('resize', update);};
  }, []);
  const offset = useTransform(scrollY, value => (value - sectionTop + viewportHeight) * 0.6 - 200);
  return <section ref={ref} className="work-marquee" aria-label="A glimpse of my work">
    <p className="marquee-label">A FEW THINGS I’VE PUT IN MOTION</p>
    <Row row={0} paused={paused} offset={offset}/><Row row={1} paused={paused} offset={offset}/>
    <p className="marquee-note">Selected experience, ventures and case work.</p>
  </section>;
}
