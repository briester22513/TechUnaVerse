"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect,useState } from "react";
const links=[{href:"/services",label:"Services"},{href:"/work",label:"Our work"},{href:"/about",label:"About"},{href:"/resources",label:"Resources"}];
export default function Nav(){const path=usePathname();const [open,setOpen]=useState(false);useEffect(()=>setOpen(false),[path]);return <header className="una-nav"><nav aria-label="Primary navigation" className="una-nav-inner"><Link href="/" className="una-wordmark">TechUnaVerse<span>.</span></Link><button type="button" className="una-menu" aria-expanded={open} aria-controls="una-nav-links" onClick={()=>setOpen(v=>!v)}>{open?"Close":"Menu"}</button><div id="una-nav-links" className={`una-nav-links ${open?"is-open":""}`}>{links.map(l=><Link href={l.href} key={l.href} aria-current={path===l.href?"page":undefined} onClick={()=>setOpen(false)}>{l.label}</Link>)}<Link href="/contact" className="una-btn" onClick={()=>setOpen(false)}>Start a project</Link></div></nav></header>}
