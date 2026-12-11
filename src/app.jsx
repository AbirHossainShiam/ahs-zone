import React, {useState, useEffect} from 'react';
import {createRoot} from 'react-dom/client';
import './style.css';

const uni=document.body.dataset.page==='unibridge';
const email=uni?'unibridge.edu.info@gmail.com':'ahszone.info@gmail.com';
const pages={home:'./index.html', uni:'https://unibridge.ahs-zone.com/'};
function Brand(){
  if(uni) return <a className="ub-brand" href={pages.uni} aria-label="UniBridge Education home"><img src="./assets/unibridge-logo.webp" alt="UniBridge Education Consultancy"/></a>;
  return <a className="brand" href={pages.home} aria-label="AHS Zone home"><img alt="" src="./assets/mark.png"/>AHS <i>Zone</i></a>}
function Header(){
  const [open,setOpen]=useState(false);
  useEffect(()=>{function close(e){if(e.key==='Escape')setOpen(false)}window.addEventListener('keydown',close);return ()=>window.removeEventListener('keydown',close)},[]);
  const links=uni?[['Destinations','#destinations'],['Services','#services'],['Our process','#process']]:[['Our companies','#companies'],['The group','#about'],['News','#news']];
  return <header><div className="navwrap"><Brand/><button className="menu" aria-controls="nav" aria-expanded={open} onClick={()=>setOpen(!open)}>{open?'Close':'Menu'}</button><nav id="nav" className={open?'open':''}>{links.map(([label,url])=><a key={url} href={url} onClick={()=>setOpen(false)}>{label}</a>)}<a className="navcta" href={uni?'#consult':'#contact'} onClick={()=>setOpen(false)}>{uni?'Book a consultation':'Get in touch'}</a></nav></div></header>
}
function Seal(){
  return <div className="brandseal" role="img" aria-label="AHS Zone circular seal">
    <svg viewBox="0 0 200 200" aria-hidden="true">
      <circle cx="100" cy="100" r="98" fill="none" stroke="#a88b5b" strokeWidth="1.4"/>
      <circle cx="100" cy="100" r="85" fill="none" stroke="#16284a"/>
      <defs><path id="seal-ring" d="M100 100 m-72 0 a72 72 0 1 1 144 0 a72 72 0 1 1 -144 0"/></defs>
      <text fill="#2c3e60" fontFamily="monospace" fontSize="9.5" letterSpacing="3">
        <textPath href="#seal-ring">EST. 2026 · HOLDING COMPANY · AHS ZONE</textPath>
      </text>
    </svg>
    <img src="./assets/full-logo.webp" alt=""/>
  </div>
}
function Hero(){
  if(uni) return <section className="ub-cover">
    <div className="ub-cover-copy">
      <small>University admissions &amp; study abroad</small>
      <h1>Study abroad,<br/><em>on your terms.</em></h1>
      <p>Find a course, a city and a university that fit the life you want to build. We’ll help you plan each step from Bangladesh to campus.</p>
      <div className="actions"><a className="button" href="#destinations">Explore destinations</a><a className="line" href="#consult">Book a consultation</a></div>
    </div>
    <div className="ub-cover-image"><img src="./assets/campus.webp" alt="Afternoon light across an arched university courtyard" fetchPriority="high"/></div>
  </section>;

  return <section className="opening">
    <div className="intro">
      <small>AHS Zone · Holding company</small>
      <h1>One group.<br/>Built <em>to last.</em></h1>
      <p>We build and operate independent companies from Bangladesh. Our companies guide students through university admissions and build digital tools for businesses.</p>
      <div className="actions"><a className="button" href="#companies">Explore our companies</a><a className="line" href="#about">Meet the group</a></div>
    </div>
    <div className="sealplate"><div className="engraving"><Seal/></div></div>
  </section>
}
function Facts(){let items=uni?[['200+','Students placed'],['15','Destination countries'],['4','Practice areas']]:[['2026','Year founded'],['02','Operating companies'],['BD','Based in Bangladesh']];return <div className="facts">{items.map(([n,t])=><div key={t}><strong>{n}</strong><span>{t}</span></div>)}</div>}
const services=[
 ['University & course admissions','We match courses to your grades, interests and budget, then help you prepare applications and personal statements.','A shortlist and application timeline'],
 ['Study abroad placement','Work through country selection, visa documentation and pre-departure preparation with your adviser.','A placement plan and visa checklist'],
 ['Test prep & academic guidance','Plan IELTS, SAT and entrance preparation around your school schedule.','A study plan with progress benchmarks'],
 ['Institutional & curriculum consulting','Schools and training centres can work with us on curriculum design, accreditation pathways and programme development.','A curriculum review and implementation roadmap']
];
const serviceSymbols = [
  'M2 9l10-5 10 5-10 5-10-5zm4 2v5q6 5 12 0v-5m4-2v7',
  'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 0q-9 10 0 20 9-10 0-20zM2 12h20',
  'M3 5q5-1 9 3 4-4 9-3v13q-5-1-9 3-4-4-9-3V5zm9 3v13',
  'M2 9l10-6 10 6H2zm3 3v6m5-6v6m4-6v6m5-6v6M3 21h18'
];
function Services(){
  return <section className="section service-section" id="services">
    <small>UniBridge services</small><h2>How we can help.</h2>
    <div className="service-grid">{services.map(([title,desc,result],index)=>
      <article key={title}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true"><path d={serviceSymbols[index]}/></svg>
        <div><h3>{title}</h3><p>{desc}</p><p className="service-outcome"><b>You receive</b> {result}</p></div>
      </article>
    )}</div>
  </section>
}
function Group(){return <><section className="section" id="companies"><div className="sectionheading"><h2>Our companies</h2></div><div className="feature" id="unibridge"><div className="campus" role="img" aria-label="Sunlit university cloister"/><article><small>Operating company · Education</small><h3>UniBridge<br/><i>Education.</i></h3><p>University admissions and study abroad guidance for students and families in Bangladesh and the region.</p><a className="line" href={pages.uni}>Explore UniBridge Education</a></article></div><div className="feature tech-feature" id="ahs-technologies">
  <div className="tech-identity"><img src="./assets/processor.webp" alt="Close-up of a processor surrounded by gold circuit traces" loading="lazy"/></div>
  <article><small>Operating company · Technology</small><h3>AHS<br/><i>Technologies.</i></h3>
    <p>Web development, software engineering, automation and IT support for businesses.</p>
    <a className="line" href="https://tech.ahs-zone.com/">Explore AHS Technologies</a>
  </article>
</div></section><section className="dark" id="about"><div className="section split"><div><small>About the group</small><h2>Ownership with<br/><i>responsibility.</i></h2></div><div><p className="lead">AHS Zone owns and operates a small number of independent companies from Bangladesh.</p><p>Each company has a clear mandate and an operator responsible for its work. At UniBridge Education, that means sitting down with students and their families to build a plan around their goals, grades and budget.</p></div></div></section><section className="section split" id="news"><div><h2>Group news.</h2></div><div>{[['August 2026','Development begins on AHS Technologies','The group begins developing its second venture, now AHS Technologies.'],['June 2026','UniBridge opens its first intake','The first cohort begins university admissions and study abroad planning across 15 destination countries.']].map(([date,title,body])=><article className="news" key={title}><small>{date}</small><h3>{title}</h3><p>{body}</p></article>)}</div></section></>}
const destinations = [
  {name:'United Kingdom', city:'London', image:'uk', region:'Europe', points:['Compare living in London with a smaller university city.','Check subject prerequisites before choosing your courses.']},
  {name:'United States', city:'Boston', image:'us', region:'North America', points:['Explore how each college lets you choose or change a major.','Map essays, references and funding deadlines onto one calendar.']},
  {name:'Canada', city:'Toronto', image:'ca', region:'North America', points:['Compare programmes with and without a co-op placement.','Include winter clothing and local travel in your housing budget.']},
  {name:'Australia', city:'Sydney', image:'au', region:'Oceania', points:['Check which semester offers your preferred course.','Compare campus locations against rent and commuting time.']},
  {name:'Germany', city:'Berlin', image:'de', region:'Europe', points:['Check the teaching language and required language certificates.','Compare tuition and semester fees for each programme.']},
  {name:'Malaysia', city:'Kuala Lumpur', image:'my', region:'Asia', points:['Compare local universities and international branch campuses.','Check which campus teaches your degree and how you would get there.']},
  {name:'New Zealand', city:'Auckland', image:'nz', region:'Oceania', points:['Compare North Island and South Island campus settings.','Ask how fieldwork or practical placements fit your course.']}
];
function DestinationGuide({onChoose}){
  const [region,setRegion]=useState('All destinations');
  const shown=destinations.filter(d=>region==='All destinations'||d.region===region);
  return <section id="destinations" className="guide"><div className="section">
    <small>Destination guide</small><h2>Where will you study?</h2>
    <p>Explore seven destinations and the questions worth asking as you build your shortlist.</p>
    <div className="guide-tools"><div className="regions" role="group" aria-label="Filter destinations by region">{['All destinations','Europe','North America','Asia','Oceania'].map(r=><button key={r} type="button" aria-pressed={region===r} onClick={()=>setRegion(r)}>{r}</button>)}</div>
      <a className="line" href="#consult" onClick={()=>onChoose('')}>Help me choose a destination</a>
    </div>
    <div className="guide-grid">{shown.map(d=><article className="place" key={d.name}>
      <figure><img loading="lazy" src={'./assets/destinations/'+d.image+'.webp'} alt={'Illustrated view of '+d.city}/><figcaption>{d.city}</figcaption></figure>
      <div className="place-copy"><small>{d.region}</small><h3>{d.name}</h3><ul>{d.points.map(point=><li key={point}>{point}</li>)}</ul>
      <a className="line" href="#consult" aria-label={'Discuss studying in '+d.name} onClick={()=>onChoose(d.name)}>Discuss this destination</a></div>
    </article>)}</div>
  </div></section>
}
function Education({onChoose}){return <><DestinationGuide onChoose={onChoose}/><Services/><section className="journey" id="process"><div className="section"><div className="journey-intro"><small>Our process</small><h2>From first call <em>to departure.</em></h2><p>We work with a limited number of students each intake so your adviser can follow your application from start to finish.</p></div><ol>{[['Discovery call','Discuss your goals, budget and timeline.'],['Shortlist','Choose courses and countries that fit your profile.'],['Applications','Prepare documents and essays, then submit.'],['Visa & departure','Work through your paperwork and prepare to travel.']].map(([t,d],index)=><li key={t}><span aria-hidden="true">{String(index+1).padStart(2,'0')}</span><h3>{t}</h3><p>{d}</p></li>)}</ol></div></section><section className="tint" id="voices"><div className="section"><small>Student voices</small><h2>In their words.</h2><div className="quotes"><figure><blockquote>“UniBridge didn't hand me a ranking — they sat with my grades and budget and built a real plan. I'm at my first-choice university in the UK now.”</blockquote><figcaption>Tanvir R. · BSc, United Kingdom</figcaption></figure><figure><blockquote>“The visa step scared me most. They kept a checklist and we cleared it item by item. No surprises, no last-minute panic.”</blockquote><figcaption>Ayesha M. · Masters, Canada</figcaption></figure></div></div></section></>}
function Contact({country,onChoose}){
  const source=uni?'UniBridge Education':'AHS Zone';
  return <section className="contact" id={uni?'consult':'contact'}><div className="section split"><div><small>Contact</small><h2>{uni?'Book a consultation.':'Get in touch.'}</h2><p>{uni?'Tell us what you want to study and where you hope to go.':'For group enquiries or a UniBridge consultation, write to our team.'}</p><a className="line" href={'mailto:'+email}>{email}</a></div><form method="post" onSubmit={window.AHSInquiry?.submit || (event=>event.preventDefault())}>
    <input type="hidden" name="source" value={source}/>
    <input type="hidden" name="subject" value={source+(uni?' consultation':' inquiry')}/>
    <label>Full name<input required name="name" autoComplete="name"/></label><label>Email<input type="email" required name="email" autoComplete="email"/></label><label className="full">Phone number (optional)<input type="tel" name="phone" autoComplete="tel"/></label>
    <label className="full">School or institution (optional)<input name="school" autoComplete="organization"/></label>{uni&&<label className="full">Preferred destination<select name="country" value={country} onChange={e=>onChoose(e.target.value)}><option value="">Still exploring</option>{destinations.map(d=><option key={d.name}>{d.name}</option>)}<option>Another destination</option></select></label>}<label className="full">How can we help?<textarea required name="message" rows="3"/></label><button type="submit" className="button" disabled={!window.AHSInquiry}>Send inquiry</button><span className="full" role="status" aria-live="polite">{window.AHSInquiry?'':'Online submissions are unavailable. Please use the contact email.'}</span></form></div></section>
}
function App(){const [country,setCountry]=useState('');useEffect(()=>{document.getElementById(location.hash.slice(1))?.scrollIntoView()},[]);return <><a className="skip" href="#top">Skip to content</a><Header/><main id="top"><Hero/><Facts/>{uni?<Education onChoose={setCountry}/>:<Group/>}<Contact country={country} onChoose={setCountry}/></main><footer><Brand/>{uni?<span>A company of <a className="line" href={pages.home}>AHS Zone</a></span>:<span>© 2026 AHS Zone</span>}<a href="https://wa.me/8801973191791">WhatsApp</a><a href={uni?'https://www.facebook.com/share/1ASrsWaEcW/':'https://www.facebook.com/share/1EZnV9WJUM/'} aria-label="Facebook">{uni?<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true"><path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.413c0-3.025 1.792-4.697 4.533-4.697 1.313 0 2.686.236 2.686.236v2.972h-1.513c-1.49 0-1.956.931-1.956 1.887v2.262h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073Z"/></svg>:'Facebook'}</a></footer></>}
createRoot(document.getElementById('root')).render(<App/>);
