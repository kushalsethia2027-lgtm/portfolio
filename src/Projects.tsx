import {useState} from 'react';
import {motion} from 'framer-motion';
import {projects} from './projects';
import './projects.css';
function ProjectCard({project,index,paused}:{project:typeof projects[number],index:number,paused:boolean}){
 const [imageFailed,setImageFailed]=useState(!project.image);
 return <div className="project-stage"><motion.article className="project-card" initial={paused?false:{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.1}} transition={{duration:paused?0:.5}} aria-labelledby={project.id+'-title'}>
 <div className="project-details"><div className="project-top"><span className="project-number" aria-hidden="true">0{index+1}</span><div className="project-identity"><p>{project.category}</p><h3 id={project.id+'-title'}>{project.title}</h3></div><div className="project-action">{project.url?<a href={project.url} target="_blank" rel="noopener noreferrer">{project.action}</a>:<><button disabled>{project.action}</button><small>Pitch link coming soon</small></>}</div></div>
 <div className="project-grid"><div className="project-story"><div className="project-premise"><span className="project-eyebrow">THE QUESTION</span><h4>{project.headline}</h4><p>{project.description}</p></div><div className="project-proof"><span className="project-eyebrow">{project.id==='nourishloop'||project.id==='duolingo'?'RECOGNITION':'THE WORK'}</span><strong>{project.proof}</strong><p>{project.note}</p></div></div>
 <div className="project-image">{!imageFailed?<img src={project.image} alt={project.alt} loading="lazy" onError={()=>setImageFailed(true)}/>:<div className={'project-placeholder placeholder-'+project.id}><div className="project-frame-art" aria-hidden="true"><i/><i/><i/></div><span className="project-placeholder-type">{project.detail}</span><strong>{project.title}</strong><span className="project-image-label">IMAGE PLACEHOLDER<br/>{project.imageLabel}</span></div>}</div></div>
 </div></motion.article></div>
}
export function Projects({paused}:{paused:boolean}){return <section id="projects" className={'projects-section '+(paused?'projects-still':'')} aria-labelledby="projects-heading"><div className="projects-heading"><p>STRATEGY. PRODUCTS. OPERATIONS.</p><h2 id="projects-heading" className="projects-title">THE WORK<br/>IN MOTION</h2><span>Five projects. Different questions. A point of view in each.</span></div><div className="projects-stack">{projects.map((p,i)=><ProjectCard key={p.id} project={p} index={i} paused={paused}/>)}</div></section>}
