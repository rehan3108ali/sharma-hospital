import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import emailjs from '@emailjs/browser';
import { ArrowDown, ArrowRight, ArrowUpRight, Clock3, HeartPulse, Mail, MapPin, Menu, Phone, ShieldCheck, Stethoscope, X } from 'lucide-react';
import './style.css';

const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID?.trim() || '';
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID?.trim() || '';
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY?.trim() || '';

const copy = {
  en: { nav: ['Our care', 'Our story', 'Contact'], call: 'Call hospital', badge: 'Trusted care in Jaipur since 1999', title: <>Expert care.<br/><em>Closer to home.</em></>, intro: 'A trusted neighbourhood hospital bringing experienced specialists, advanced surgical care and a more personal touch to every patient.', book: 'Book a consultation', explore: 'Explore our care', years: 'years caring for Jaipur', beds: 'beds of advanced ICU care', specialties: 'Areas of care', specialtiesSub: 'Thoughtful expertise, for every stage of your health.', story: 'Our journey', storySub: 'Growing with our community, every step of the way.', contact: 'Letâ€™s talk about your care', contactSub: 'Share a few details and our team will help you with the next step.', formTitle: 'Request a call back', name: 'Your name', phone: 'Phone number', email: 'Email address', message: 'How can we help?', send: 'Send request', sendNote: 'Your email app will open with your request ready to send.', location: 'Find us in Mansarovar', address: '22/2 Kiran Path, Mansarovar, Jaipur, Rajasthan 302020', footer: 'Care for the community, since 1999.' },
  hi: { nav: ['à¤¹à¤®à¤¾à¤°à¥€ à¤¸à¥‡à¤µà¤¾à¤à¤', 'à¤¹à¤®à¤¾à¤°à¥€ à¤•à¤¹à¤¾à¤¨à¥€', 'à¤¸à¤‚à¤ªà¤°à¥à¤•'], call: 'à¤…à¤¸à¥à¤ªà¤¤à¤¾à¤² à¤•à¥‹ à¤•à¥‰à¤² à¤•à¤°à¥‡à¤‚', badge: '1999 à¤¸à¥‡ à¤œà¤¯à¤ªà¥à¤° à¤®à¥‡à¤‚ à¤­à¤°à¥‹à¤¸à¥‡à¤®à¤‚à¤¦ à¤¦à¥‡à¤–à¤­à¤¾à¤²', title: <>à¤¬à¥‡à¤¹à¤¤à¤° à¤‡à¤²à¤¾à¤œà¥¤<br/><em>à¤†à¤ªà¤•à¥‡ à¤…à¤ªà¤¨à¥‡ à¤¶à¤¹à¤° à¤®à¥‡à¤‚à¥¤</em></>, intro: 'à¤†à¤ªà¤•à¤¾ à¤…à¤ªà¤¨à¤¾ à¤­à¤°à¥‹à¤¸à¥‡à¤®à¤‚à¤¦ à¤…à¤¸à¥à¤ªà¤¤à¤¾à¤²â€”à¤…à¤¨à¥à¤­à¤µà¥€ à¤µà¤¿à¤¶à¥‡à¤·à¤œà¥à¤ž, à¤†à¤§à¥à¤¨à¤¿à¤• à¤¸à¤°à¥à¤œà¤°à¥€ à¤”à¤° à¤¹à¤° à¤®à¤°à¥€à¤œà¤¼ à¤•à¥‡ à¤²à¤¿à¤ à¤µà¥à¤¯à¤•à¥à¤¤à¤¿à¤—à¤¤ à¤¦à¥‡à¤–à¤­à¤¾à¤²à¥¤', book: 'à¤ªà¤°à¤¾à¤®à¤°à¥à¤¶ à¤¬à¥à¤• à¤•à¤°à¥‡à¤‚', explore: 'à¤¹à¤®à¤¾à¤°à¥€ à¤¸à¥‡à¤µà¤¾à¤à¤ à¤¦à¥‡à¤–à¥‡à¤‚', years: 'à¤µà¤°à¥à¤·à¥‹à¤‚ à¤¸à¥‡ à¤œà¤¯à¤ªà¥à¤° à¤•à¥€ à¤¸à¥‡à¤µà¤¾', beds: 'à¤†à¤§à¥à¤¨à¤¿à¤• ICU à¤¬à¥‡à¤¡', specialties: 'à¤¹à¤®à¤¾à¤°à¥€ à¤šà¤¿à¤•à¤¿à¤¤à¥à¤¸à¤¾ à¤¸à¥‡à¤µà¤¾à¤à¤', specialtiesSub: 'à¤†à¤ªà¤•à¥€ à¤¸à¥‡à¤¹à¤¤ à¤•à¥‡ à¤¹à¤° à¤ªà¤¡à¤¼à¤¾à¤µ à¤ªà¤° à¤µà¤¿à¤¶à¥‡à¤·à¤œà¥à¤ž à¤¦à¥‡à¤–à¤­à¤¾à¤²à¥¤', story: 'à¤¹à¤®à¤¾à¤°à¤¾ à¤¸à¤«à¤¼à¤°', storySub: 'à¤¹à¤° à¤•à¤¦à¤® à¤ªà¤° à¤…à¤ªà¤¨à¥‡ à¤¸à¤®à¥à¤¦à¤¾à¤¯ à¤•à¥‡ à¤¸à¤¾à¤¥ à¤†à¤—à¥‡ à¤¬à¤¢à¤¼à¤¤à¥‡ à¤¹à¥à¤à¥¤', contact: 'à¤‡à¤²à¤¾à¤œ à¤•à¥‡ à¤¬à¤¾à¤°à¥‡ à¤®à¥‡à¤‚ à¤¬à¤¾à¤¤ à¤•à¤°à¥‡à¤‚', contactSub: 'à¤…à¤ªà¤¨à¥€ à¤œà¤¾à¤¨à¤•à¤¾à¤°à¥€ à¤¸à¤¾à¤à¤¾ à¤•à¤°à¥‡à¤‚â€”à¤¹à¤®à¤¾à¤°à¥€ à¤Ÿà¥€à¤® à¤…à¤—à¤²à¥‡ à¤•à¤¦à¤® à¤®à¥‡à¤‚ à¤†à¤ªà¤•à¥€ à¤®à¤¦à¤¦ à¤•à¤°à¥‡à¤—à¥€à¥¤', formTitle: 'à¤•à¥‰à¤² à¤¬à¥ˆà¤• à¤•à¤¾ à¤…à¤¨à¥à¤°à¥‹à¤§ à¤•à¤°à¥‡à¤‚', name: 'à¤†à¤ªà¤•à¤¾ à¤¨à¤¾à¤®', phone: 'à¤«à¤¼à¥‹à¤¨ à¤¨à¤‚à¤¬à¤°', email: 'à¤ˆà¤®à¥‡à¤² à¤ªà¤¤à¤¾', message: 'à¤¹à¤® à¤•à¥ˆà¤¸à¥‡ à¤®à¤¦à¤¦ à¤•à¤°à¥‡à¤‚?', send: 'à¤…à¤¨à¥à¤°à¥‹à¤§ à¤­à¥‡à¤œà¥‡à¤‚', sendNote: 'à¤†à¤ªà¤•à¤¾ à¤ˆà¤®à¥‡à¤² à¤à¤ª à¤¤à¥ˆà¤¯à¤¾à¤° à¤¸à¤‚à¤¦à¥‡à¤¶ à¤•à¥‡ à¤¸à¤¾à¤¥ à¤–à¥à¤²à¥‡à¤—à¤¾à¥¤', location: 'à¤®à¤¾à¤¨à¤¸à¤°à¥‹à¤µà¤° à¤®à¥‡à¤‚ à¤¹à¤®à¤¸à¥‡ à¤®à¤¿à¤²à¥‡à¤‚', address: 'Amar Medical & Research Centre, 22/2 Kiran Path, Mansarovar, Jaipur 302020', footer: '1999 à¤¸à¥‡ à¤¸à¤®à¥à¤¦à¤¾à¤¯ à¤•à¥€ à¤¦à¥‡à¤–à¤­à¤¾à¤²à¥¤' }
};
const care = [
  { no: '01', title: 'Open surgery', text: 'Experienced surgical care with a steady, patient-first approach.', icon: 'âœ³', image: `${import.meta.env.BASE_URL}images/open-surgery.svg` },
  { no: '02', title: 'Gynaecology & obstetrics', text: 'Support for womenâ€™s health, pregnancy and every new beginning.', icon: 'â™¡', image: `${import.meta.env.BASE_URL}images/gynaecology-obstetrics.svg` },
  { no: '03', title: 'Orthopaedic surgery', text: 'Helping you move forward with expert bone and joint care.', icon: 'âŒ', image: `${import.meta.env.BASE_URL}images/orthopaedic-surgery.svg` },
  { no: '04', title: 'Urology', text: 'Thoughtful diagnosis and treatment for urological conditions.', icon: 'â—‰', image: `${import.meta.env.BASE_URL}images/urology.svg` },
  { no: '05', title: 'Laparoscopic surgery', text: 'Modern minimally invasive procedures and attentive recovery care.', icon: 'âŠ¹', image: `${import.meta.env.BASE_URL}images/laparoscopic-surgery.svg` },
  { no: '06', title: 'Anorectal surgery', text: 'Specialist anorectal care offered at our hospital since 2001.', icon: 'âœ£', image: `${import.meta.env.BASE_URL}images/anorectal-surgery.svg` },
];
const milestones = [
  ['1999', 'A neighbourhood hospital begins', 'Opened with 8 beds, a fully equipped OT, laboratory and X-ray facility.'],
  ['2001', 'Dedicated anorectal care', 'Added specialist anorectal surgery services for the community.'],
  ['2008â€”11', 'Growing with Jaipur', 'Expanded to 20 beds, introduced hospital management software and automated laboratory services.'],
  ['2017', 'A bigger home for care', 'Expanded to 50 beds with ICU, modular operation theatres and fully air-conditioned facilities.'],
  ['2023', 'Advanced critical care', 'Expanded fully equipped ICU care with ventilators, dialysis and laser surgery.'],
];
function App() {
  const [lang, setLang] = useState('en'); const [menu, setMenu] = useState(false); const t = copy[lang];
  const timelineRef = useRef(null);
  const [heroSlide, setHeroSlide] = useState(0);
  const [statCounts, setStatCounts] = useState([0, 0, 0, 0]);
  const statsRef = useRef(null);
  const [contactStatus, setContactStatus] = useState('');
  const [contactSending, setContactSending] = useState(false);
  useEffect(() => { document.documentElement.lang = lang; }, [lang]);
  const sendContactRequest = async event => {
    event.preventDefault();
    if (!EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID || !EMAILJS_PUBLIC_KEY) {
      setContactStatus('Email setup is incomplete. Please call the hospital.');
      return;
    }
    const form = event.currentTarget;
    if (form.elements.website.value.trim()) return;
    setContactSending(true);
    setContactStatus('Sending your requestâ€¦');
    try {
      await emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, form, { publicKey: EMAILJS_PUBLIC_KEY });
      form.reset();
      setContactStatus('Request sent. Our team will contact you soon.');
    } catch (error) {
      console.error('EmailJS contact request failed:', error);
      setContactStatus('We could not send your request. Please call the hospital or try again.');
    } finally {
      setContactSending(false);
    }
  };
  const heroImages = [
    { src: 'https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=1150&q=85', alt: 'Modern operating room at a hospital' },
    { src: 'https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=1150&q=85', alt: 'Bright and modern hospital interior' },
    { src: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1150&q=85', alt: 'Doctor providing attentive patient care' },
  ];
  useEffect(() => { const timer = window.setInterval(() => setHeroSlide(index => (index + 1) % heroImages.length), 3000); return () => window.clearInterval(timer); }, []);
  useEffect(() => {
    const bar = statsRef.current;
    if (!bar) return;
    const targets = [25, 50, 24, 6];
    let frame = 0;
    const animate = () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setStatCounts(targets); return; }
      const started = performance.now();
      const duration = 1500;
      const tick = now => {
        const progress = Math.max(0, Math.min(1, (now - started) / duration));
        const eased = 1 - Math.pow(1 - progress, 3);
        setStatCounts(targets.map(target => Math.round(target * eased)));
        if (progress < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };
    if (!('IntersectionObserver' in window)) { animate(); return () => cancelAnimationFrame(frame); }
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) { animate(); observer.disconnect(); }
    }, { threshold: 0.2 });
    observer.observe(bar);
    return () => { observer.disconnect(); cancelAnimationFrame(frame); };
  }, []);
  useEffect(() => {
    const nodes = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) { nodes.forEach(node => node.classList.add('is-visible')); return; }
    const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); } }), { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
    nodes.forEach(node => observer.observe(node));
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    const timeline = timelineRef.current;
    if (!timeline) return;
    const milestones = [...timeline.querySelectorAll('.milestone')];
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const first = milestones[0];
        const last = milestones[milestones.length - 1];
        if (!first || !last) return;
        const start = first.offsetTop + 7;
        const end = last.offsetTop + 7;
        const rect = timeline.getBoundingClientRect();
        const scrollStart = window.scrollY + rect.top + start - window.innerHeight * 0.66;
        const travel = Math.max(1, end - start);
        const progress = reducedMotion ? 1 : Math.max(0, Math.min(1, (window.scrollY - scrollStart) / travel));
        timeline.style.setProperty('--journey-progress', `${progress * 100}%`);
        timeline.style.setProperty('--journey-line-end', `${end}px`);
        milestones.forEach((item, index) => item.classList.toggle('journey-active', progress >= (milestones.length === 1 ? 0 : index / (milestones.length - 1))));
      });
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => { cancelAnimationFrame(frame); window.removeEventListener('scroll', update); window.removeEventListener('resize', update); };
  }, []);
  const scroll = id => { setMenu(false); document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); };
  return <>
    <div className="topline"><span><Clock3 size={14}/> Open 24 hours for urgent care</span><span className="topright"><MapPin size={14}/> Mansarovar, Jaipur <span className="divider"/> <a href="tel:+91893562145"><Phone size={14}/> +91 89356 2145</a></span></div>
    <header className="header wrap"><a className="brand" href="#home" onClick={e=>{e.preventDefault();scroll('home')}}><span className="brandmark"><HeartPulse size={23}/></span><span>SHARMA <b>HOSPITAL</b><small>& CLINIC Â· JAIPUR</small></span></a>
      <nav className={menu?'nav navopen':'nav'}><button onClick={()=>scroll('care')}>{t.nav[0]}</button><button onClick={()=>scroll('story')}>{t.nav[1]}</button><button onClick={()=>scroll('contact')}>{t.nav[2]}</button><a href="tel:+91893562145" className="mobileCall"><Phone size={16}/> {t.call}</a></nav>
      <div className="headright"><button className="lang" onClick={()=>setLang(lang==='en'?'hi':'en')} aria-label="Change language">{lang==='en'?'à¤¹à¤¿à¤‚à¤¦à¥€':'English'} <span>âŒ„</span></button><a className="button button-dark headcall" href="tel:+91893562145"><Phone size={16}/>{t.call}</a><button className="menuBtn" onClick={()=>setMenu(!menu)} aria-label="Toggle menu">{menu?<X/>:<Menu/>}</button></div>
    </header>
    <main>
      <section className="hero wrap" id="home"><div className="heroText"><div className="eyebrow"><span/> {t.badge}</div><h1>{t.title}</h1><p className="heroIntro">{t.intro}</p><div className="heroActions"><button className="button button-blue" onClick={()=>scroll('contact')}>{t.book}<ArrowRight size={17}/></button><button className="textlink" onClick={()=>scroll('care')}>{t.explore}<ArrowDown size={16}/></button></div><div className="proof"><div className="avatarStack"><span>âœš</span><span>âœš</span><span>âœš</span></div><span><b>Here for your health.</b><small>Care with experience and heart.</small></span></div></div>
        <div className="heroVisual"><div className="heroSlides">{heroImages.map((photo,index)=><img key={photo.src} className={index===heroSlide?'heroSlide active':'heroSlide'} fetchPriority={index===0?'high':'auto'} loading={index===0?'eager':'lazy'} width="1150" height="760" src={photo.src} alt={photo.alt}/>)}</div><div className="imageTint"/><div className="imageLabel"><span className="liveDot"/><span><b>Here when you need us</b><small>Care for every generation</small></span></div><div className="floatingCard"><span className="floatIcon"><ShieldCheck size={22}/></span><span><b>Care you can count on</b><small>Serving Jaipur since 1999</small></span></div><div className="heroDots" aria-label="Hero image slides">{heroImages.map((photo,index)=><button key={photo.src} className={index===heroSlide?'heroDot active':'heroDot'} onClick={()=>setHeroSlide(index)} aria-label={`Show image ${index+1}`} aria-current={index===heroSlide?'true':undefined}/>)}</div></div>
      </section>
      <section className="statbar wrap" ref={statsRef} aria-label="Hospital at a glance"><div className="stat"><b><span className="countValue">{statCounts[0]}</span><span>+</span></b><span>{t.years}</span></div><div className="stat"><b><span className="countValue">{statCounts[1]}</span></b><span>hospital beds at our 2017 expansion</span></div><div className="stat"><b><span className="countValue">{statCounts[2]}</span><span>/7</span></b><span>{t.beds}</span></div><div className="stat statlast"><b><span className="countValue">{statCounts[3]}</span></b><span>specialist areas of care</span></div></section>
      <section className="careSection reveal" id="care"><div className="wrap"><div className="sectionHead"><div><div className="eyebrow blueeyebrow"><span/> SHARMA HOSPITAL & CLINIC</div><h2>{t.specialties}</h2><p>{t.specialtiesSub}</p></div></div><div className="careGrid">{care.map((c,i)=><article className="careCard reveal" key={c.no}><div className="careImage"><img src={c.image} alt={`${c.title} 3D medical illustration`} loading="lazy" decoding="async" width="720" height="440"/></div><div className="careTop"><span className="careIcon">{c.icon}</span><span className="careNo">{c.no}</span></div><h3>{lang==='hi'?['à¤¸à¤¾à¤®à¤¾à¤¨à¥à¤¯ à¤¸à¤°à¥à¤œà¤°à¥€','à¤¸à¥à¤¤à¥à¤°à¥€ à¤à¤µà¤‚ à¤ªà¥à¤°à¤¸à¥‚à¤¤à¤¿ à¤°à¥‹à¤—','à¤¹à¤¡à¥à¤¡à¥€ à¤à¤µà¤‚ à¤œà¥‹à¤¡à¤¼ à¤¸à¤°à¥à¤œà¤°à¥€','à¤¯à¥‚à¤°à¥‹à¤²à¥‰à¤œà¥€','à¤²à¥‡à¤ªà¥à¤°à¥‹à¤¸à¥à¤•à¥‹à¤ªà¤¿à¤• à¤¸à¤°à¥à¤œà¤°à¥€','à¤à¤¨à¥‹à¤°à¥‡à¤•à¥à¤Ÿà¤² à¤¸à¤°à¥à¤œà¤°à¥€'][i]:c.title}</h3><p>{lang==='hi'?['à¤…à¤¨à¥à¤­à¤µà¥€ à¤¸à¤°à¥à¤œà¤¨à¥‹à¤‚ à¤•à¥‡ à¤¸à¤¾à¤¥ à¤¸à¤‚à¤µà¥‡à¤¦à¤¨à¤¶à¥€à¤², à¤®à¤°à¥€à¤œà¤¼-à¤•à¥‡à¤‚à¤¦à¥à¤°à¤¿à¤¤ à¤¦à¥‡à¤–à¤­à¤¾à¤²à¥¤','à¤®à¤¹à¤¿à¤²à¤¾à¤“à¤‚ à¤•à¥‡ à¤¸à¥à¤µà¤¾à¤¸à¥à¤¥à¥à¤¯ à¤”à¤° à¤®à¤¾à¤¤à¥ƒà¤¤à¥à¤µ à¤•à¥‡ à¤¹à¤° à¤ªà¤¡à¤¼à¤¾à¤µ à¤ªà¤° à¤¸à¤¹à¤¯à¥‹à¤—à¥¤','à¤¹à¤¡à¥à¤¡à¤¿à¤¯à¥‹à¤‚ à¤”à¤° à¤œà¥‹à¤¡à¤¼à¥‹à¤‚ à¤•à¥€ à¤µà¤¿à¤¶à¥‡à¤·à¤œà¥à¤ž à¤¦à¥‡à¤–à¤­à¤¾à¤² à¤¸à¥‡ à¤—à¤¤à¤¿à¤¶à¥€à¤²à¤¤à¤¾ à¤®à¥‡à¤‚ à¤®à¤¦à¤¦à¥¤','à¤¯à¥‚à¤°à¥‹à¤²à¥‰à¤œà¥€ à¤¸à¤‚à¤¬à¤‚à¤§à¥€ à¤¸à¤®à¤¸à¥à¤¯à¤¾à¤“à¤‚ à¤•à¤¾ à¤¨à¤¿à¤¦à¤¾à¤¨ à¤”à¤° à¤‰à¤ªà¤šà¤¾à¤°à¥¤','à¤†à¤§à¥à¤¨à¤¿à¤• à¤®à¤¿à¤¨à¤¿à¤®à¤²à¥€ à¤‡à¤¨à¤µà¥‡à¤¸à¤¿à¤µ à¤¸à¤°à¥à¤œà¤°à¥€ à¤”à¤° à¤°à¤¿à¤•à¤µà¤°à¥€ à¤¦à¥‡à¤–à¤­à¤¾à¤²à¥¤','2001 à¤¸à¥‡ à¤µà¤¿à¤¶à¥‡à¤·à¤œà¥à¤ž à¤à¤¨à¥‹à¤°à¥‡à¤•à¥à¤Ÿà¤² à¤‰à¤ªà¤šà¤¾à¤°à¥¤'][i]:c.text}</p><button className="cardArrow" onClick={()=>scroll('contact')} aria-label={`Enquire about ${c.title}`}><ArrowUpRight size={18}/></button></article>)}</div></div></section>
      <section className="storySection reveal" id="story"><div className="wrap storyLayout"><div className="storyIntro"><div className="eyebrow"><span/> ESTABLISHED 1999</div><h2>{t.story}</h2><p>{t.storySub}</p><div className="storyPhoto"><img loading="lazy" decoding="async" width="900" height="500" src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=900&q=80" alt="A clinician caring for a patient"/><span>Growing to care for more.</span></div><div className="storyYears"><b>25<sup>+</sup></b><span>years of showing up<br/>for our community</span></div></div><div className="timeline" ref={timelineRef}>{milestones.map(([year,title,desc],i)=><div className="milestone" key={year}><div className="milestoneYear">{year}</div><div className="milestoneDot"><span/></div><div className="milestoneBody"><h3>{title}</h3><p>{desc}</p></div></div>)}</div></div></section>
      <section className="contactSection reveal" id="contact"><div className="wrap"><div className="sectionHead contactHead"><div><div className="eyebrow blueeyebrow"><span/> WEâ€™RE HERE TO HELP</div><h2>{t.contact}</h2><p>{t.contactSub}</p></div></div><div className="contactGrid"><div className="contactInfo"><div className="contactNote"><div className="noteIcon"><Stethoscope size={20}/></div><h3>Your next step starts here.</h3><p>Call our team or leave a request. Weâ€™ll help connect you with the right care.</p></div><a className="contactLine" href="tel:+91893562145"><span><Phone size={18}/></span><small>Call us directly</small><b>+91 89356 2145</b><ArrowUpRight size={17}/></a><a className="contactLine emailContactLine" href="mailto:rehan3108ali@gmail.com"><span><Mail size={18}/></span><small>Email our team</small><b>rehan3108ali@gmail.com</b></a><a className="contactLine addressLine" href="https://www.google.com/maps/search/?api=1&query=Amar+Medical+%26+Research+Centre%2C+22%2F2+Kiran+Path%2C+Mansarovar%2C+Jaipur+302020" target="_blank" rel="noreferrer"><span><MapPin size={18}/></span><small>Visit us</small><b>{t.address}</b><ArrowUpRight size={17}/></a></div><form className="contactForm" onSubmit={sendContactRequest}><input className="formHoneypot" type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true"/><div className="formHeading"><div><span>GET IN TOUCH</span><h3>{t.formTitle}</h3></div><span className="formMark"><HeartPulse size={21}/></span></div><div className="inputRow"><label>{t.name}<input name="name" required maxLength="120" placeholder="e.g. Rehan Sharma" autoComplete="name"/></label><label>{t.phone}<input name="phone" type="tel" required maxLength="32" placeholder="+91" autoComplete="tel"/></label></div><label>{t.email}<input name="email" type="email" maxLength="254" placeholder="you@example.com" autoComplete="email"/></label><label>{t.message}<textarea name="message" rows="3" maxLength="1500" placeholder="Tell us what you need help with. Please don't include medical records or emergency details."/></label><button className="button button-blue submit" type="submit" disabled={contactSending}>{contactSending?'Sending…':t.send}<ArrowRight size={17}/></button><small className="formFoot" aria-live="polite">{contactStatus || 'Your request will be emailed directly to our team.'}</small></form></div><div className="mapWrap"><div className="mapLabel"><MapPin size={17}/><span><b>{t.location}</b><small>{t.address}</small></span></div><iframe title="Map to Amar Medical & Research Centre, Mansarovar, Jaipur" src="https://maps.google.com/maps?q=Amar+Medical+%26+Research+Centre%2C+22%2F2+Kiran+Path%2C+Mansarovar%2C+Jaipur+302020&t=&z=16&ie=UTF8&iwloc=&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade"/><a className="mapOpen" href="https://www.google.com/maps/search/?api=1&query=Amar+Medical+%26+Research+Centre%2C+22%2F2+Kiran+Path%2C+Mansarovar%2C+Jaipur+302020" target="_blank" rel="noreferrer">Open directions <ArrowUpRight size={16}/></a></div></div></section>
    </main>
    <footer className="siteFooter"><div className="wrap footerColumns"><div className="footerAbout"><a className="brand footerBrand" href="#home"><span className="brandmark"><HeartPulse size={22}/></span><span>SHARMA <b>HOSPITAL</b><small>& CLINIC Â· JAIPUR</small></span></a><p>{t.footer} Advanced care with a personal touch in Mansarovar.</p><a className="footerEmail" href="mailto:rehan3108ali@gmail.com">rehan3108ali@gmail.com</a></div><div className="footerCol"><h3>Quick links</h3><button onClick={()=>scroll('care')}>Our care</button><button onClick={()=>scroll('story')}>Our journey</button><button onClick={()=>scroll('contact')}>Contact</button><a href="tel:+91893562145">Call the hospital</a></div><div className="footerCol"><h3>Clinical specialities</h3>{care.map(c=><button key={c.no} onClick={()=>scroll('care')}>{c.title}</button>)}</div><div className="footerCol reachCol"><h3>Reach us</h3><a href="tel:+91893562145">+91 89356 2145</a><p>Amar Medical & Research Centre,<br/>22/2 Kiran Path, Mansarovar, Jaipur 302020.</p><a href="https://www.google.com/maps/search/?api=1&query=Amar+Medical+%26+Research+Centre%2C+22%2F2+Kiran+Path%2C+Mansarovar%2C+Jaipur+302020" target="_blank" rel="noreferrer">Get directions <ArrowUpRight size={14}/></a></div></div><div className="wrap footerBottom"><span>Â© {new Date().getFullYear()} Sharma Hospital & Clinic. All rights reserved.</span><span>For medical emergencies, call the hospital directly.</span><div><a href="mailto:rehan3108ali@gmail.com?subject=Privacy%20policy%20request">Privacy</a><a href="mailto:rehan3108ali@gmail.com?subject=Terms%20and%20conditions%20request">Terms</a></div></div></footer>
    <a href="tel:+91893562145" className="mobileSticky"><Phone size={17}/> {t.call}</a>
  </>;
}

createRoot(document.getElementById('root')).render(<App/>);
