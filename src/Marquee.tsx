import {useEffect, useRef, useState} from 'react';
import {motion, useScroll, useTransform} from 'framer-motion';
const tiles=[
 {title:'alliantgroup',type:'GTM & transformation',line:'PIPELINE → POSSIBILITY',color:'#273e8a',image:'/assets/marquee/alliantgroup.webp',alt:'Kushal at Independence Plaza during his US HQ visit'},
 {title:'Unwind After Nine',type:'Venture building',line:'IDEA / MARKET / LEARN',color:'#733f63',image:'/assets/marquee/unwind-stall1.jpg',alt:'Kushal and teammates at their Unwind After Nine stall'},
 {title:'Jet Airways Revival',type:'Strategy case',line:'A NEW FLIGHT PLAN',color:'#725338'},
 {title:'Pioneer',type:'Business development',line:'SYSTEMS THAT MOVE',color:'#43395f'},
 {title:'Masters’ Union',type:'Technology & business',line:'ALWAYS A STUDENT',color:'#39444b',image:'/assets/marquee/masters-union.webp',alt:'Masters’ Union group at an event'},
 {title:'Jewelbox',type:'Founder’s office',line:'NUMBERS MEET EXECUTION',color:'#294f48',image:'/assets/marquee/jewelbox.webp',alt:'Interior of a Jewelbox store'},
];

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
  const x = useTransform(offset, value => {
    // Start with one quarter of the viewport showing Pioneer.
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
        {rowTiles.map(tile => <article key={tile.title} className={'work-tile ' + (tile.image ? 'has-photo' : '')} style={{backgroundColor:tile.color}}>
          {tile.image ? <><img className="tile-photo" src={tile.image} alt={tile.alt} loading="lazy"/><div className="tile-shade" aria-hidden="true"/></> : <div className="tile-art" aria-hidden="true"><i/><i/><i/></div>}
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
    const observer = new ResizeObserver(update);
    observer.observe(document.body);
    window.addEventListener('resize', update);
    update();
    return () => {observer.disconnect(); window.removeEventListener('resize', update);};
  }, []);
  const offset = useTransform(scrollY, value => (value - sectionTop + viewportHeight) * 0.3 - 200);
  return <section ref={ref} className="work-marquee" aria-label="A glimpse of my work">
    <p className="marquee-label">A FEW THINGS I’VE PUT IN MOTION</p>
    <Row row={0} paused={paused} offset={offset}/><Row row={1} paused={paused} offset={offset}/>
    <p className="marquee-note">Selected experience, ventures and case work.</p>
  </section>;
}
