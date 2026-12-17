import { BrowserRouter, NavLink, Route, Routes, Link, useParams, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { Menu, X, ArrowRight, MapPin, Phone, Mail, Clock, ChevronRight, Search } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { chairman, councillors, wards, projects, news, departments } from './data';
import './index.css';

const officialLogo = 'https://apapaiganmulcda.lg.gov.ng/wp-content/uploads/2025/10/cropped-Picture1.jpg';

function ScrollTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function RouteMetadata() {
  const { pathname } = useLocation();
  useEffect(() => {
    const titles = {
      '/': 'Apapa-Iganmu LCDA | People, Progress, Community',
      '/about': 'About the LCDA | Apapa-Iganmu LCDA',
      '/leadership': 'Executive Leadership | Apapa-Iganmu LCDA',
      '/legislative-council': 'Legislative Council | Apapa-Iganmu LCDA',
      '/wards': 'Our Seven Wards | Apapa-Iganmu LCDA',
      '/projects': 'Development Projects | Apapa-Iganmu LCDA',
      '/news': 'News and Media | Apapa-Iganmu LCDA',
      '/public-information': 'Public Information | Apapa-Iganmu LCDA',
      '/contact': 'Contact the Council Secretariat | Apapa-Iganmu LCDA',
      '/privacy': 'Privacy Information | Apapa-Iganmu LCDA',
    };
    document.title = titles[pathname] || 'Page Not Found | Apapa-Iganmu LCDA';
  }, [pathname]);
  return null;
}

function Header() {
  const [open, setOpen] = useState(false);
  const nav = [
    ['/', 'Home'], ['/about', 'About Us'], ['/leadership', 'Leadership'],
    ['/legislative-council', 'Legislative Council'], ['/wards', 'Our Wards'],
    ['/projects', 'Development'], ['/news', 'News & Media'], ['/public-information', 'Public Information'],
  ];
  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, []);
  return (
    <header className="site-header">
      <div className="utility-bar"><div className="container utility-inner"><span>Official website of Apapa-Iganmu LCDA</span><Link to="/contact">Council Secretariat <ChevronRight size={14}/></Link></div></div>
      <div className="container nav-wrap">
        <Link className="brand" to="/" aria-label="Apapa-Iganmu LCDA home">
          <img src={officialLogo} alt="" />
          <span><strong>APAPA-IGANMU</strong><small>LOCAL COUNCIL DEVELOPMENT AREA</small></span>
        </Link>
        <button className="menu-btn" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="main-navigation" aria-label="Toggle navigation">{open ? <X/> : <Menu/>}</button>
        <nav id="main-navigation" className={open ? 'main-nav open' : 'main-nav'} aria-label="Main navigation">
          {nav.map(([to, label]) => <NavLink key={to} to={to} onClick={() => setOpen(false)} end={to === '/'}>{label}</NavLink>)}
        </nav>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div><div className="footer-brand"><img src={officialLogo} alt="" /><strong>Apapa-Iganmu LCDA</strong></div><p>Serving communities with accountable, transparent and people-focused local governance.</p></div>
        <div><h3>Institution</h3><Link to="/about">About the LCDA</Link><Link to="/leadership">Executive Leadership</Link><Link to="/legislative-council">Legislative Council</Link><Link to="/wards">Our Wards</Link></div>
        <div><h3>Information</h3><Link to="/projects">Development</Link><Link to="/news">News & Media</Link><Link to="/public-information">Public Information</Link><Link to="/contact">Contact</Link></div>
        <div><h3>Council Secretariat</h3><p><MapPin size={16}/> 41 Gaskiya College Road, Badia, Ijora, Lagos</p><p><Clock size={16}/> Monday–Friday, 8:00 am–4:00 pm</p><p><Phone size={16}/> 08888008800</p><p><Mail size={16}/> info@apapaiganmulcda.lg.gov.ng</p></div>
      </div>
      <div className="container footer-base"><span>© 2026 Apapa-Iganmu LCDA</span><Link to="/privacy">Privacy information</Link></div>
    </footer>
  );
}

function PageHero({ eyebrow, title, text }) {
  return <section className="page-hero"><div className="container"><div className="eyebrow gold">{eyebrow}</div><h1>{title}</h1>{text && <p>{text}</p>}</div></section>;
}

function SectionHeading({ eyebrow, title, text, link, linkText }) {
  return <div className="section-heading"><div>{eyebrow && <div className="eyebrow">{eyebrow}</div>}<h2>{title}</h2>{text && <p>{text}</p>}</div>{link && <Link className="text-link" to={link}>{linkText || 'Explore'} <ArrowRight size={17}/></Link>}</div>;
}

function Home() {
  const reduceMotion = useReducedMotion();
  return <>
    <section className="hero">
      <img className="hero-image" src="https://apapaiganmulcda.lg.gov.ng/wp-content/uploads/2025/10/President-Tinubu-commissions-National-Theatre-600x400.webp" alt="Wole Soyinka Centre for Culture and Creative Arts" width="600" height="400" fetchPriority="high"/>
      <div className="hero-shade"/>
      <motion.div className="container hero-copy" initial={reduceMotion ? false : {opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:reduceMotion ? 0 : .7}}>
        <div className="eyebrow gold">People · Progress · Community</div>
        <h1>Connecting people.<br/>Building communities.</h1>
        <p>Apapa-Iganmu Local Council Development Area is committed to accessible, accountable and people-focused local governance.</p>
        <div className="hero-actions"><Link className="btn btn-gold" to="/about">Discover our LCDA</Link><Link className="btn btn-outline" to="/projects">View development</Link></div>
      </motion.div>
    </section>

    <section className="welcome-strip">
      <div className="container welcome-grid">
        <div><div className="eyebrow">From the Executive Chairman</div><h2>Serving every community, together.</h2><blockquote>“{chairman.welcome}”</blockquote><span>— {chairman.name}</span><Link className="text-link" to="/leadership">Read the Chairman's message <ArrowRight size={17}/></Link></div>
        <img src={chairman.image} alt={`Official portrait of ${chairman.name}`} />
      </div>
    </section>

    <section className="section">
      <div className="container">
        <SectionHeading eyebrow="Our LCDA" title="Local identity, shared purpose." text="Learn about the communities, public institutions and civic responsibilities that shape life in Apapa-Iganmu." link="/about" />
        <div className="about-layout">
          <div className="about-editorial"><span className="large-number">7</span><h3>Wards representing our communities</h3><p>Residents are represented through seven elected councillors, each serving a designated ward of the LCDA.</p><Link className="text-link" to="/wards">Explore the ward directory <ArrowRight size={17}/></Link></div>
          <div className="values-panel"><div><span>01</span><strong>Vision</strong><p>To be a first-class local government model that responds to the needs of its people.</p></div><div><span>02</span><strong>Mission</strong><p>To deliver government policy and services with commitment, integrity and focus on grassroots development.</p></div></div>
        </div>
      </div>
    </section>

    <section className="section green-section">
      <div className="container">
        <SectionHeading eyebrow="Your representatives" title="Leadership for the people." text="Meet the executive and legislative leadership serving Apapa-Iganmu." link="/legislative-council" linkText="Meet the council" />
        <div className="people-grid">
          {councillors.slice(0,4).map((person) => <article className="person-card" key={person.name}><div className="portrait-placeholder">{person.name.split(' ').slice(-2).map(n=>n[0]).join('')}</div><div><span>{person.ward}</span><h3>{person.name}</h3><p>{person.role}</p></div></article>)}
        </div>
      </div>
    </section>

    <section className="section">
      <div className="container">
        <SectionHeading eyebrow="Development portfolio" title="Projects in our communities." text="A public view of infrastructure and community development initiatives." link="/projects" />
        <div className="project-grid">{projects.map(p => <article className="project-card" key={p.id}><Link to={`/projects/${p.id}`} aria-label={`View details for ${p.title}`}><div className="project-image"><img src={p.image} alt={`${p.title} project photograph`} loading="lazy" width="600" height="470"/><span>{p.status}</span></div><div className="project-body"><small>{p.category}</small><h3>{p.title}</h3><p><MapPin size={15}/> {p.location}</p></div></Link></article>)}</div>
      </div>
    </section>

    <section className="section news-section">
      <div className="container">
        <SectionHeading eyebrow="Newsroom" title="From the LCDA." text="Official notices, programmes and community updates." link="/news" />
        <div className="news-grid">{news.map(n => <article className="news-card" key={n.slug}><Link to={`/news/${n.slug}`}><img src={n.image} alt={`Featured image for ${n.title}`} loading="lazy" width="549" height="560"/><div><small>{n.category} · {n.date}</small><h3>{n.title}</h3><span className="text-link">Read story <ArrowRight size={16}/></span></div></Link></article>)}</div>
      </div>
    </section>
  </>;
}

function About() {
  return <>
    <PageHero eyebrow="Institutional profile" title="About Apapa-Iganmu LCDA" text="A growing local government community committed to public service, civic identity and grassroots development."/>
    <section className="section"><div className="container two-col"><div><div className="eyebrow">Our identity</div><h2>A community rooted in Lagos heritage.</h2><p>Apapa-Iganmu Local Council Development Area serves diverse communities within Lagos State. This institutional platform presents the LCDA's identity, leadership, public services and development agenda clearly and accessibly.</p><p>Official history, boundaries and population information should be confirmed through LCDA publications before formal publication.</p></div><div className="info-panel"><h3>Institutional information</h3><dl><div><dt>Administrative type</dt><dd>Local Council Development Area</dd></div><div><dt>Location</dt><dd>Lagos State, Nigeria</dd></div><div><dt>Representation</dt><dd>7 elected wards</dd></div></dl></div></div></section>
    <section className="section soft"><div className="container"><SectionHeading eyebrow="Values" title="Our public purpose."/><div className="values-cards"><article><span>01</span><h3>Vision</h3><p>To be a first-class local government model that answers to the needs and aspirations of the people with quality service delivery in a safe environment.</p></article><article><span>02</span><h3>Mission</h3><p>To raise a contemporary, ethically vibrant workforce committed to the delivery of government policy and services for people at the grassroots.</p></article><article><span>03</span><h3>Accountability</h3><p>Maintain clear communication, responsible stewardship and transparent access to institutional information.</p></article></div></div></section>
  </>;
}

function Leadership() {
  return <>
    <PageHero eyebrow="Executive Leadership" title="The Executive Arm" text="Public service led with a commitment to communities and accountable governance."/>
    <section className="section"><div className="container profile-layout"><img src={chairman.image} alt={`Official portrait of ${chairman.name}`}/><div><div className="eyebrow">Executive Chairman</div><h2>{chairman.name}</h2><blockquote>“{chairman.welcome}”</blockquote><p>{chairman.name}, known as {chairman.alias}, is a public servant with a record of political and grassroots leadership. Detailed education, professional and public-service history is available in structured content and may be expanded after official verification.</p><h3>Public priorities</h3><ul className="check-list"><li>Transparent governance</li><li>Sustainable community development</li><li>Youth empowerment</li><li>Improving quality of life</li></ul></div></div></section>
    <section className="section soft"><div className="container empty-state"><h3>Vice Chairman profile</h3><p>Awaiting official name, portrait and verified biography from the LCDA.</p></div></section>
  </>;
}

function LegislativeCouncil() {
  return <><PageHero eyebrow="Legislative Council" title="Seven voices for seven wards" text="The councillors represent the communities of Wards A through G."/><section className="section"><div className="container"><div className="legislative-grid">{councillors.map((p,i)=><article className="councillor-card" key={p.name}><div className="portrait-placeholder">{String(i+1).padStart(2,'0')}</div><div><span>{p.ward}</span><h3>{p.name}</h3><p>{p.role}</p><small>Official profile requires confirmation</small></div></article>)}</div></div></section></>;
}

function Wards() {
  return <><PageHero eyebrow="Communities" title="Our seven wards" text="A clear directory to help residents identify their ward and elected representative."/><section className="section"><div className="container ward-grid">{wards.map(w=><article className="ward-card" key={w.id}><div className="ward-letter">{w.letter}</div><div><span>{w.name}</span><h3>{w.councillor}</h3><p>Ward councillor</p><Link className="text-link" to={`/wards/${w.id}`}>View ward <ArrowRight size={16}/></Link></div></article>)}</div></section></>;
}

function WardDetail() {
  const { id } = useParams();
  const ward = wards.find(w=>w.id===id);
  if (!ward) return <NotFound />;
  return <><PageHero eyebrow="Ward profile" title={ward.name} text={`Ward representation and community information for ${ward.name}.`}/><section className="section"><div className="container detail-layout"><div><div className="eyebrow">Elected representative</div><h2>{ward.councillor}</h2><p>Community boundaries, neighbourhood coverage and ward-level development records are awaiting official confirmation.</p></div><aside className="info-panel"><h3>Ward information</h3><p><strong>Status:</strong> Requires official verification</p><p><strong>Map boundaries:</strong> Not published until verified</p></aside></div></section></>;
}

function Projects() {
  const [filter,setFilter]=useState('All');
  const categories=['All',...new Set(projects.map(p=>p.category))];
  const visible=filter==='All'?projects:projects.filter(p=>p.category===filter);
  return <><PageHero eyebrow="Development" title="Projects and initiatives" text="Explore infrastructure and public facility interventions connected to the LCDA."/><section className="section"><div className="container"><div className="filter-bar" aria-label="Filter projects">{categories.map(c=><button className={filter===c?'active':''} aria-pressed={filter===c} onClick={()=>setFilter(c)} key={c}>{c}</button>)}</div><div className="project-grid">{visible.map(p=><article className="project-card" key={p.id}><Link to={`/projects/${p.id}`} aria-label={`View details for ${p.title}`}><div className="project-image"><img src={p.image} alt={`${p.title} project photograph`} loading="lazy" width="600" height="470"/><span>{p.status}</span></div><div className="project-body"><small>{p.category}</small><h3>{p.title}</h3><p><MapPin size={15}/> {p.location}</p></div></Link></article>)}</div></div></section></>;
}

function ProjectDetail() {
  const { id }=useParams(); const project=projects.find(p=>p.id===id);
  if(!project)return <NotFound />;
  return <><PageHero eyebrow="Project profile" title={project.title}/><section className="section"><div className="container detail-layout"><img className="detail-image" src={project.image} alt={`${project.title} project photograph`} width="600" height="470" /><aside className="info-panel"><h3>Project information</h3><dl><div><dt>Location</dt><dd>{project.location}</dd></div><div><dt>Ward</dt><dd>{project.ward}</dd></div><div><dt>Category</dt><dd>{project.category}</dd></div><div><dt>Status</dt><dd>{project.status}</dd></div></dl><p>Completion dates and official project status are awaiting confirmation.</p></aside></div></section></>;
}

function News() {
  return <><PageHero eyebrow="Newsroom" title="News and official updates" text="Community reports, public announcements and government programmes."/><section className="section"><div className="container"><div className="news-grid">{news.map(n=><article className="news-card" key={n.slug}><Link to={`/news/${n.slug}`}><img src={n.image} alt={`Featured image for ${n.title}`} loading="lazy" width="549" height="560"/><div><small>{n.category} · {n.date}</small><h3>{n.title}</h3><span className="text-link">Read story <ArrowRight size={16}/></span></div></Link></article>)}</div></div></section></>;
}

function NewsDetail(){const {slug}=useParams();const item=news.find(n=>n.slug===slug);if(!item)return <NotFound/>;return <><PageHero eyebrow={item.category} title={item.title}/><article className="section"><div className="container article-layout"><img src={item.image} alt={`Featured image for ${item.title}`} width="549" height="560" /><div><small>{item.date}</small><p>This article is published as part of the LCDA's institutional content review. Official supporting text and publication authorisation should be added by the council communications office before a final release.</p></div></div></article></>}

function PublicInformation() {
  return <><PageHero eyebrow="Public Information" title="Documents and public services" text="Institutional information, publications and service directories."/><section className="section"><div className="container"><SectionHeading eyebrow="Departments" title="Administrative departments"/><div className="department-grid">{departments.map(d=><article key={d.name}><h3>{d.name}</h3><p>{d.description}</p><span>Service directory</span></article>)}</div></div></section><section className="section soft"><div className="container"><SectionHeading eyebrow="Document centre" title="Publications"/><div className="empty-state"><Search size={28}/><h3>No verified documents published yet</h3><p>Official budgets, reports and public notices will appear here once supplied and verified.</p></div></div></section></>;
}

function Contact() {
  return <><PageHero eyebrow="Contact" title="Council Secretariat" text="Institutional contact information requires final confirmation."/><section className="section"><div className="container contact-grid"><div className="contact-panel"><h2>Visit or get in touch</h2><p><MapPin/>41 Gaskiya College Road,<br/>Badia, Ijora, Lagos.</p><p><Phone/>08888008800</p><p><Mail/>info@apapaiganmulcda.lg.gov.ng</p><p><Clock/>Monday–Friday, 8:00 am–4:00 pm</p><a className="btn btn-green" href="https://www.google.com/maps/search/?api=1&query=41+Gaskiya+College+Road+Badia+Ijora+Lagos" target="_blank" rel="noopener noreferrer">Open map <ArrowRight size={16}/></a></div><div className="map-placeholder"><span>Location route</span><p>Final address details should be confirmed by the LCDA.</p></div></div></section></>;
}

function Privacy(){return <><PageHero eyebrow="Transparency" title="Privacy information"/><section className="section"><div className="container prose"><p>This static website does not collect personal information through account creation or submitted forms. External social media and map links are governed by the privacy policies of those services.</p></div></section></>}
function NotFound(){return <><PageHero eyebrow="404" title="Page not found" text="The page you are looking for may have moved or is no longer available."/><section className="section"><div className="container"><Link className="btn btn-green" to="/">Return home</Link></div></section></>}

export default function App() {
  return <BrowserRouter><ScrollTop/><RouteMetadata/><a className="skip-link" href="#main-content">Skip to main content</a><Header/><main id="main-content"><Routes><Route path="/" element={<Home/>}/><Route path="/about" element={<About/>}/><Route path="/leadership" element={<Leadership/>}/><Route path="/legislative-council" element={<LegislativeCouncil/>}/><Route path="/wards" element={<Wards/>}/><Route path="/wards/:id" element={<WardDetail/>}/><Route path="/projects" element={<Projects/>}/><Route path="/projects/:id" element={<ProjectDetail/>}/><Route path="/news" element={<News/>}/><Route path="/news/:slug" element={<NewsDetail/>}/><Route path="/public-information" element={<PublicInformation/>}/><Route path="/contact" element={<Contact/>}/><Route path="/privacy" element={<Privacy/>}/><Route path="*" element={<NotFound/>}/></Routes></main><Footer/></BrowserRouter>;
}
