import Link from "next/link";
import Image from "next/image";
import { launchOffers, portfolio } from "@/lib/editorial-content";

export default function Home() {
 return <div className="una-page">
   <section className="una-wrap una-hero"><div>
     <p className="una-kicker">TechUnaVerse · Technology & creative studio</p>
     <h1>Better systems.<br/>Stronger brands.<br/><em>Smarter businesses.</em></h1>
     <p className="una-lede">We design websites, AI-enabled workflows and creative solutions that help small businesses operate with clarity and grow with confidence.</p>
     <div className="una-actions"><Link className="una-btn" href="/contact">Start a project</Link><Link className="una-link" href="#work">See our work →</Link></div>
   </div><div className="una-feature"><Image src="/assets/images/bri-profile.jpg" alt="Brionna Alexander, founder of TechUnaVerse" fill sizes="(max-width: 740px) 90vw, 42vw" className="una-image" priority/><div className="una-feature-caption"><strong>Founder-led. Built with intention.</strong><span>Brionna Alexander · TechUnaVerse LLC</span></div></div></section>
   <section className="una-wrap una-section una-split"><div><p className="una-kicker">Why we exist</p><h2>Give your business room to grow.</h2></div><div><p className="una-lede">Disconnected tools, repeated tasks and unclear customer experiences pull attention away from the work that matters.</p><p>We start with the problem, design the right solution, and keep the scope practical. Technology should make your business easier to run, not more complicated.</p></div></section>
   <section className="una-wrap una-section" id="capabilities"><p className="una-kicker">What we do</p><h2>Three ways to build with us.</h2><div className="una-capabilities">
    <article><h3>Technology</h3><p>Websites, workflow automation and AI systems that help your team focus on the work that needs people.</p><Link className="una-link" href="/services">Technology services →</Link></article>
    <article><h3>Creative</h3><p>Visual identity, media concepts and custom creative products built around your brand.</p><Link className="una-link" href="/divisions#una-studios">Explore UNA Studios →</Link></article>
    <article><h3>Products</h3><p>Original designs, digital tools and emerging independent product ideas.</p><Link className="una-link" href="/divisions">Explore the ecosystem →</Link></article>
   </div></section>
   <section className="una-wrap una-section" id="work"><p className="una-kicker">The work</p><h2>Ideas you can see.</h2><p>Our own ventures and clearly labeled demonstrations show the thinking and capabilities we bring to a project.</p><div className="una-projects">{portfolio.map((p,i)=><article className="una-project" key={p.slug}><Link className={`una-art una-art-${i}`} href={`/work#${p.slug}`} aria-label={`Read the ${p.name} project`}>{p.image ? <Image src={p.image} alt={p.alt} fill sizes="(max-width: 740px) 90vw, 45vw" className="una-logo" /> : <div className="una-flow"><span>Inquiry</span><span>Qualify</span><span>Route</span><span>Follow up</span></div>}</Link><div><p className="una-kicker">{p.kind}</p><h3>{p.headline}</h3><p>{p.name} · {p.status}</p><Link className="una-link" href={`/work#${p.slug}`}>Explore the project →</Link></div></article>)}</div><Link className="una-link" href="/work">All selected work →</Link></section>
   <section className="una-stone"><div className="una-wrap una-section"><p className="una-kicker">Our process</p><h2>Clear from the first conversation.</h2><ol className="una-process"><li><h3>Discover</h3><p>Understand your goals, systems and constraints.</p></li><li><h3>Design</h3><p>Agree on a specific scope, timeline and price.</p></li><li><h3>Build</h3><p>Implement, test and review together.</p></li><li><h3>Deliver</h3><p>Hand off documentation and agreed support.</p></li></ol></div></section>
   <section className="una-wrap una-section" id="services"><p className="una-kicker">Start here</p><h2>Make the next step simple.</h2><div className="una-capabilities">{launchOffers.map(p=><article key={p.name}><h3>{p.name}</h3><p className="una-price">{p.price}</p><p>{p.description}</p><Link href="/services" className="una-link">See scope →</Link></article>)}</div></section>
   <section className="una-wrap una-section una-end"><h2>Let's build something meaningful.</h2><p>Tell us what you are trying to accomplish. We will help you choose a practical first step.</p><Link href="/contact" className="una-btn">Book a discovery call</Link><p><Link className="una-link" href="/universe">Optional: explore the interactive universe →</Link></p></section>
 </div>;
}
