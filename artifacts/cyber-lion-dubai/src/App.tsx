import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Bot, Building2, CalendarCheck, Check, ChevronDown, Clock3, Code2, Dumbbell, Factory, GraduationCap, Layers3, LayoutDashboard, Map, Megaphone, Menu, MessageSquareText, Plane, Route, ShieldCheck, ShoppingBag, Stethoscope, Users, X, Zap } from 'lucide-react';
import { type ReactNode } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ErrorBoundary } from '@/components/error-boundary';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import NotFound from '@/pages/not-found';
import { Route as WouterRoute, Switch, useLocation, Router as WouterRouter } from 'wouter';

const queryClient = new QueryClient();
const slides = [
  {
    eyebrow: 'AI automation for Dubai businesses',
    title: <>AI automation<br />for Dubai <span className="text-sky-300">business.</span></>,
    copy: 'Practical digital systems to reduce repeat work and help teams make clearer decisions across the UAE.',
    image: '/images/dubai-operations.jpg',
    alt: 'Aerial view of Dubai operations and connected city infrastructure at blue hour',
    tag: 'AI, automation and digital systems',
  },
  {
    eyebrow: 'GIS solutions for the UAE',
    title: <>See the whole<br />picture on the <span className="text-sky-300">map.</span></>,
    copy: 'Connect location data to business decisions with interactive maps, spatial insights and location analytics.',
    image: '/images/dubai-operations.jpg',
    alt: 'Aerial view of Dubai infrastructure used to illustrate GIS and location analytics',
    tag: 'GIS solutions and location intelligence',
  },
  {
    eyebrow: 'Logistics and freight systems',
    title: <>Keep freight<br /><span className="text-sky-300">moving clearly.</span></>,
    copy: 'Bring shipment tracking, delivery scheduling and customer updates into a more manageable workflow.',
    image: '/images/logistics-hub.jpg',
    alt: 'Freight containers and cranes at a modern logistics hub',
    tag: 'Logistics and freight systems',
  },
  {
    eyebrow: 'Automotive workshop systems',
    title: <>Better service<br />starts with a <span className="text-sky-300">booking.</span></>,
    copy: 'Coordinate workshop bookings, repair updates and customer follow-ups with systems shaped around your service team.',
    image: '/images/automotive-workshop.jpg',
    alt: 'A modern automotive workshop prepared for service and booking operations',
    tag: 'Automotive booking and service workflows',
  },
  {
    eyebrow: 'Facilities and construction workflows',
    title: <>From site<br />request to <span className="text-sky-300">resolution.</span></>,
    copy: 'Track maintenance requests, site progress and approvals with connected workflows for facilities and engineering teams.',
    image: '/images/construction-workflows.jpg',
    alt: 'Construction engineers reviewing project plans at a UAE site',
    tag: 'Facilities management and construction systems',
  },
];

const solutions = [
  { title: 'GIS solutions', category: 'Location intelligence', text: 'Map assets, service areas and field activity into useful operational views.', image: '/images/dubai-operations.jpg', alt: 'Dubai city grid and infrastructure seen from above', icon: Map, id: 'gis' },
  { title: 'Logistics & freight', category: 'Movement, made visible', text: 'Connect shipment milestones, teams and workflows from dispatch to delivery.', image: '/images/logistics-hub.jpg', alt: 'Freight container yard with cranes at dawn', icon: Route, id: 'logistics' },
  { title: 'Automotive workshop systems', category: 'Service operations', text: 'Manage workshop bookings, service journeys and customer communication.', image: '/images/automotive-workshop.jpg', alt: 'Clean automotive workshop with a vehicle on a service lift', icon: Zap, id: 'automotive' },
  { title: 'Facilities management', category: 'Buildings & teams', text: 'Coordinate maintenance, site activity and building operations in one flow.', image: '/images/facilities-management.jpg', alt: 'Facilities professional reviewing building systems in a modern tower', icon: Building2, id: 'facilities' },
  { title: 'Construction & engineering', category: 'Project workflows', text: 'Bring field updates, project information and engineering handoffs together.', image: '/images/construction-workflows.jpg', alt: 'Construction engineers reviewing project plans at a UAE site', icon: Layers3, id: 'construction' },
];

const industryServices = [
  {
    title: 'Recruitment agencies',
    text: 'AI-assisted recruitment workflows for agencies and hiring teams.',
    items: ['CV parsing & candidate tracking', 'AI candidate matching', 'Interview scheduling', 'Client updates & talent-pool reports'],
    image: '/images/recruitment.jpg',
    alt: 'Business team collaborating around laptops in an office',
    icon: Users,
    interest: 'Recruitment agency workflows',
  },
  {
    title: 'Facebook & Meta campaigns',
    text: 'Campaigns designed to turn ad spend into qualified leads.',
    items: ['Campaign strategy & audience targeting', 'Ad creatives and copy for Facebook & Instagram', 'Lead forms connected to WhatsApp & CRM follow-up'],
    image: '/images/meta-campaigns.jpg',
    alt: 'Digital marketing spelled out with letter tiles on a desk',
    icon: Megaphone,
    interest: 'Facebook & Meta marketing campaigns',
  },
  {
    title: 'Retail & e-commerce',
    text: 'Automate routine customer and order workflows for online retail.',
    items: ['Customer and order automation', 'Order status updates', 'Abandoned-cart follow-up', 'Customer segmentation'],
    image: '/images/retail-ecommerce.jpg',
    alt: 'Retail staff helping a customer at checkout in a small shop',
    icon: ShoppingBag,
    interest: 'Retail & e-commerce',
  },
  {
    title: 'Travel & tourism',
    text: 'Make it easier to respond to trip, tour and event enquiries.',
    items: ['AI booking agent', 'Tour booking & enquiry handling', 'Event registration & payment reminders'],
    image: '/images/travel-tourism.jpg',
    alt: 'Travel map, camera and bag laid out for trip planning',
    icon: Plane,
    interest: 'Travel & tourism automation',
  },
  {
    title: 'Clinics & beauty',
    text: 'Keep appointments and customer communication moving smoothly.',
    items: ['Appointment automation', 'Website & WhatsApp enquiry capture', 'Confirmations, reminders, reschedules & cancellations', 'Review requests & no-show dashboards'],
    image: '/images/clinics-beauty.jpg',
    alt: 'Healthcare professional using a phone for patient communication',
    icon: Stethoscope,
    interest: 'Clinics & beauty appointment systems',
  },
  {
    title: 'Education & training',
    text: 'Workflow support for schools, day-care centres, preschools and training providers.',
    items: ['Admission automation', 'Student enquiry bot', 'Admissions workflow', 'Fee reminders', 'Class scheduling & performance report'],
    image: '/images/education-training.jpg',
    alt: 'Teacher leading a lesson in a classroom of students',
    icon: GraduationCap,
    interest: 'Education & training',
  },
  {
    title: 'Gyms, fitness & wellness',
    text: 'Connect member support, class schedules and revenue visibility.',
    items: ['Membership automation & chatbot', 'Class booking & renewal reminders', 'Trainer allocation & revenue dashboards'],
    image: '/images/gym-wellness.jpg',
    alt: 'Weights and exercise machines in a modern fitness gym',
    icon: Dumbbell,
    interest: 'Gyms, fitness & wellness',
  },
  {
    title: 'Security & cleaning services',
    text: 'Coordinate field teams and keep clients informed about service delivery.',
    items: ['Staff scheduling & service tracking', 'Incident reporting', 'Client updates & performance reports'],
    image: '/images/security-cleaning.jpg',
    alt: 'Cleaning professional wiping a glass wall in a modern office',
    icon: ShieldCheck,
    interest: 'Security & cleaning services',
  },
  {
    title: 'Industrial workflows & approvals',
    text: 'Bring operational requests, reviews and handoffs into a clearer flow.',
    items: ['Digital request & approval workflows', 'Task routing and handoff tracking', 'Operational status and performance reports'],
    image: '/images/industrial-approvals.jpg',
    alt: 'Engineer working with inspection equipment on a factory floor',
    icon: Factory,
    interest: 'Industrial workflows & approvals',
  },
];

const connectedServices = [
  {
    title: 'Lead & meeting automation',
    category: 'Sales workflows',
    text: 'Capture enquiries from your website and social channels, then keep each opportunity moving with structured follow-up. Route leads to the right person, schedule meetings and send reminders without losing context.',
    items: ['Website & social lead capture', 'CRM follow-up and qualification', 'Meeting booking and reminders'],
    image: '/images/lead-meeting.jpg',
    alt: 'Business team collaborating around a meeting table in a modern office',
    icon: CalendarCheck,
  },
  {
    title: 'AI agent booking system',
    category: 'Customer bookings',
    text: 'Give customers a helpful AI agent to answer common questions and guide them through a booking or reservation. Share confirmations, reminders and updates through the channels your business uses.',
    items: ['Always-on enquiry responses', 'Booking and availability requests', 'Confirmations and reminders'],
    image: '/images/ai-booking.jpg',
    alt: 'Customer using a laptop to make an online booking or service enquiry',
    icon: Bot,
  },
  {
    title: 'AI dashboards + workflows',
    category: 'Operations & reporting',
    text: 'Bring key business data, team activity and approvals into clear dashboards. Pair timely reporting with workflow alerts so managers can spot delays, assign next steps and make informed decisions.',
    items: ['KPI and performance dashboards', 'Digital approvals and task routing', 'Automated alerts and reports'],
    image: '/images/ai-dashboards.jpg',
    alt: 'Business analytics dashboard displaying charts and performance metrics on a laptop',
    icon: LayoutDashboard,
  },
];

const capabilities = [
  { icon: Bot, title: 'AI dashboards & reports', text: 'Turn business data into clear, timely views that help teams decide what to do next.' },
  { icon: MessageSquareText, title: 'Custom chatbots', text: 'Give customers and staff a more useful way to find answers and get support.' },
  { icon: Clock3, title: 'Lead & meeting automation', text: 'Reduce repetitive follow-up with connected lead capture, scheduling and reminders.' },
  { icon: Code2, title: 'Custom software & web', text: 'Build digital products and websites around the work your business actually does.' },
];

function Home() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [formMessage, setFormMessage] = useState('');
  const [formMessageType, setFormMessageType] = useState<'success' | 'error'>('success');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isReducedMotion, setIsReducedMotion] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const sliderRef = useRef<HTMLElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const contactFormRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setIsReducedMotion(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (isReducedMotion || isPaused) return;
    const timer = window.setInterval(() => setActiveSlide((value) => (value + 1) % slides.length), 6500);
    return () => window.clearInterval(timer);
  }, [isPaused, isReducedMotion]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      if (!sliderRef.current?.contains(document.activeElement)) return;
      setActiveSlide((value) => (value + (event.key === 'ArrowRight' ? 1 : slides.length - 1)) % slides.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const moveSlide = (direction: number) => setActiveSlide((value) => (value + direction + slides.length) % slides.length);
  const jumpToContact = (service?: string) => {
    setMenuOpen(false);
    const select = document.getElementById('interest') as HTMLSelectElement | null;
    if (service && select) select.value = service;
    document.getElementById('contact')?.scrollIntoView({ behavior: isReducedMotion ? 'instant' : 'smooth' });
    window.setTimeout(() => nameRef.current?.focus(), isReducedMotion ? 0 : 500);
  };
  const submitContact = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = contactFormRef.current;
    if (!form) {
      setFormMessageType('error');
      setFormMessage('The contact form could not be submitted. Please refresh the page and try again.');
      return;
    }
    const formData = new FormData(form);
    const payload = {
      name: String(formData.get('name') ?? '').trim(),
      email: String(formData.get('email') ?? '').trim(),
      interest: String(formData.get('interest') ?? '').trim(),
      message: String(formData.get('message') ?? '').trim(),
    };

    setIsSubmitting(true);
    setFormMessage('');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const result = (await response.json()) as { message?: string };
      if (!response.ok) {
        throw new Error(result.message || 'We couldn’t send your enquiry. Please try again.');
      }

      setFormMessageType('success');
      setFormMessage(result.message || 'Thanks for getting in touch. Your enquiry has been sent.');
      form.reset();
    } catch (error) {
      setFormMessageType('error');
      setFormMessage(
        error instanceof Error
          ? error.message
          : 'We couldn’t send your enquiry. Please try again.',
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="site-shell bg-[#f7f9fb] text-[#14263d]">
      <div className="hidden sm:block bg-[#112942] text-[#d7e5f2]">
        <div className="section-wrap flex h-9 items-center justify-between text-[11px]">
          <span className="mono tracking-wide">TECHNOLOGY THAT WORKS THE WAY YOU DO</span>
          <span className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-sky-400" /> Dubai, UAE <span className="mx-2 text-white/20">/</span> Serving businesses across the UAE</span>
        </div>
      </div>
      <header className="relative z-20 border-b border-[#e2e9ef] bg-[#fbfcfd]">
        <div className="section-wrap flex h-[76px] items-center justify-between">
          <a href="#top" aria-label="Cyber Lion Solutions home" className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-[13px] bg-[#1766cc] text-white shadow-[0_7px_18px_rgba(23,102,204,.2)]"><span className="display text-[18px] font-extrabold tracking-[-.12em]">CL</span></span>
            <span className="leading-tight"><span className="display block text-[14px] font-extrabold tracking-[-.04em]">CYBER LION</span><span className="mono block pt-1 text-[8px] tracking-[.17em] text-[#778697]">SOLUTIONS</span></span>
          </a>
          <nav aria-label="Main navigation" className="hidden items-center gap-8 text-[13px] font-semibold md:flex">
            <a className="header-link" href="#solutions">Solutions</a>
            <a className="header-link" href="#capabilities">Capabilities</a>
            <a className="header-link" href="#approach">Our approach</a>
            <a className="header-link" href="#contact">Contact</a>
          </nav>
          <button onClick={() => jumpToContact()} className="hidden items-center gap-2 rounded-full bg-[#1766cc] px-5 py-3 text-[12px] font-bold text-white transition hover:bg-[#1055ae] md:flex">Talk through a project <ArrowUpRight size={15} /></button>
          <button onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={menuOpen} className="grid h-10 w-10 place-items-center rounded-full border border-[#dce5ed] text-[#1c334c] md:hidden">{menuOpen ? <X size={19} /> : <Menu size={19} />}</button>
        </div>
        {menuOpen && <nav aria-label="Mobile navigation" className="absolute left-0 right-0 top-full border-b border-[#dce5ed] bg-[#fbfcfd] px-[18px] py-4 shadow-lg md:hidden">
          {[['Solutions', '#solutions'], ['Capabilities', '#capabilities'], ['Our approach', '#approach'], ['Contact', '#contact']].map(([label, href]) => <a key={href} onClick={() => setMenuOpen(false)} href={href} className="block border-b border-[#e9eef3] py-3 text-sm font-semibold last:border-0">{label}</a>)}
        </nav>}
      </header>

      <main id="top">
        <section ref={sliderRef} aria-label="Featured solutions" aria-roledescription="carousel" className="relative isolate min-h-[650px] overflow-hidden bg-[#10233b] text-white md:min-h-[660px]" onMouseEnter={() => setIsPaused(true)} onMouseLeave={() => setIsPaused(false)} onFocusCapture={() => setIsPaused(true)} onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node)) setIsPaused(false); }}>
          {slides.map((slide, index) => <div key={slide.eyebrow} className={`hero-panel ${activeSlide === index ? 'active' : ''}`} aria-hidden={activeSlide !== index}>
            <img className="hero-image" src={slide.image} alt={slide.alt} width="1800" height="1000" fetchPriority={index === 0 ? 'high' : 'auto'} />
          </div>)}
          <div className="relative z-10 section-wrap flex min-h-[650px] flex-col justify-center pb-24 pt-20 md:min-h-[660px]">
            <div className="max-w-[750px]">
              <p key={`eyebrow-${activeSlide}`} className="eyebrow rise-in !text-sky-300">{slides[activeSlide].eyebrow}</p>
              <h1 key={`title-${activeSlide}`} className="display rise-in mt-7 text-[clamp(48px,8vw,88px)] font-extrabold leading-[1.04]">{slides[activeSlide].title}</h1>
              <p key={`copy-${activeSlide}`} className="rise-in mt-6 max-w-[520px] text-[16px] leading-7 text-[#d5dfeb] md:text-[18px]">{slides[activeSlide].copy}</p>
              <div className="mt-9 flex flex-wrap items-center gap-3">
                <button onClick={() => jumpToContact()} className="flex items-center gap-3 rounded-full bg-[#f7fbff] px-6 py-4 text-[13px] font-bold text-[#17334f] transition hover:bg-sky-100">Let's talk about your workflow <ArrowUpRight size={16} /></button>
                <a href="#solutions" className="flex items-center gap-2 rounded-full border border-white/30 px-5 py-4 text-[13px] font-semibold text-white transition hover:bg-white/10">Explore solutions <ArrowDown size={15} /></a>
              </div>
            </div>
            <div className="absolute bottom-8 left-0 right-0 flex items-end justify-between">
              <div className="flex items-center gap-3">
                <span className="mono text-[11px] text-white/65">0{activeSlide + 1} <span className="mx-1 text-white/35">/</span> 0{slides.length}</span>
                <span className="hidden h-px w-12 bg-white/35 sm:block" />
                <span className="hidden text-[11px] text-white/65 sm:block">{slides[activeSlide].tag}</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="mr-2 flex gap-2" role="group" aria-label="Choose a slide">
                  {slides.map((slide, index) => <button key={slide.eyebrow} onClick={() => setActiveSlide(index)} aria-label={`Show slide ${index + 1}: ${slide.eyebrow}`} aria-current={activeSlide === index} className={`h-2 rounded-full transition-all ${activeSlide === index ? 'w-7 bg-white' : 'w-2 bg-white/40 hover:bg-white/75'}`} />)}
                </div>
                <button onClick={() => moveSlide(-1)} aria-label="Previous slide" className="grid h-10 w-10 place-items-center rounded-full border border-white/30 transition hover:bg-white/15"><ArrowLeft size={16} /></button>
                <button onClick={() => moveSlide(1)} aria-label="Next slide" className="grid h-10 w-10 place-items-center rounded-full border border-white/30 transition hover:bg-white/15"><ArrowRight size={16} /></button>
              </div>
            </div>
          </div>
          <div className="pointer-events-none absolute right-[8%] top-[16%] z-[1] hidden h-[420px] w-[420px] rounded-full border border-white/10 md:block" />
          <div className="pointer-events-none absolute right-[14%] top-[24%] z-[1] hidden h-[300px] w-[300px] rounded-full border border-white/10 md:block" />
        </section>

        <section className="border-b border-[#e2e9ef] bg-[#edf3f8]">
          <div className="section-wrap grid gap-5 py-6 md:grid-cols-[1fr_auto] md:items-center">
            <p className="max-w-[650px] text-[13px] leading-6 text-[#516174]"><strong className="font-bold text-[#172f49]">Built for the real working day.</strong> Local understanding, clear communication and technology that earns its place in your operation.</p>
            <a href="#approach" className="flex items-center gap-2 text-[12px] font-bold text-[#1766cc]">How we work <ArrowRight size={14} /></a>
          </div>
        </section>

        <section id="solutions" className="section-wrap scroll-mt-20 py-24 md:py-28">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div><p className="eyebrow">Solutions for how business moves</p><h2 className="display mt-5 max-w-[650px] text-[clamp(36px,5.4vw,58px)] font-extrabold leading-[1.08]">Technology with a job to do.</h2></div>
            <p className="max-w-[340px] pb-1 text-[14px] leading-6 text-[#667587]">Focused systems for the industries and teams shaping day-to-day business across the UAE.</p>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
            {solutions.map((item, index) => <article key={item.id} className={`solution-card group overflow-hidden rounded-[15px] border border-[#e1e8ef] bg-white ${index < 2 ? 'lg:col-span-3' : 'lg:col-span-2'}`}>
              <a href="#contact" onClick={() => { const select = document.getElementById('interest') as HTMLSelectElement | null; if (select) select.value = item.title; }} className="block h-full">
                <div className={`relative overflow-hidden bg-[#dfe9f2] ${index < 2 ? 'h-[230px]' : 'h-[190px]'}`}>
                  <img src={item.image} alt={item.alt} width="900" height="600" loading="lazy" className="h-full w-full object-cover" />
                  <span className="absolute left-4 top-4 grid h-10 w-10 place-items-center rounded-full border border-white/50 bg-white/90 text-[#1766cc]"><item.icon size={18} strokeWidth={1.8} /></span>
                  <span className="absolute right-4 top-4 rounded-full bg-[#102942]/80 px-3 py-1.5 mono text-[9px] uppercase tracking-[.08em] text-white">{item.category}</span>
                </div>
                <div className="p-5 md:p-6">
                  <div className="flex items-start justify-between gap-3"><h3 className="display max-w-[330px] text-[20px] font-bold leading-tight">{item.title}</h3><ArrowUpRight className="card-arrow shrink-0 text-[#1766cc]" size={18} /></div>
                  <p className="mt-3 max-w-[450px] text-[13px] leading-6 text-[#667587]">{item.text}</p>
                </div>
              </a>
            </article>)}
          </div>
          <div className="mt-20 border-t border-[#dce5ed] pt-12">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div><p className="eyebrow">More workflows for your team</p><h3 className="display mt-4 text-[clamp(28px,4vw,40px)] font-extrabold leading-tight">Practical systems for more industries.</h3></div>
              <p className="max-w-[380px] text-[13px] leading-6 text-[#667587]">From recruitment and customer bookings to team scheduling, approvals and reporting.</p>
            </div>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {industryServices.map((service, index) => <article key={service.title} data-testid={`card-service-${index}`} className="group flex flex-col overflow-hidden rounded-[14px] border border-[#e1e8ef] bg-white transition hover:-translate-y-1 hover:border-[#b8d4ed] hover:shadow-[0_12px_30px_rgba(28,56,82,.07)]">
                <div className="relative h-[132px] shrink-0 overflow-hidden bg-[#dfe9f2] sm:h-[140px]">
                  <img src={service.image} alt={service.alt} width="900" height="558" loading="lazy" decoding="async" data-testid={`img-service-${index}`} className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0c2238]/45 via-transparent to-black/5" />
                  <span className="absolute left-3 top-3 rounded-full border border-white/70 bg-white/90 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[.08em] text-[#536579]">Sample image</span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-start justify-between gap-3">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#eaf3fc] text-[#1766cc]"><service.icon size={19} strokeWidth={1.8} /></span>
                    <span className="mono pt-2 text-[9px] tracking-wide text-[#8a9aaa]">0{index + 1}</span>
                  </div>
                  <h4 className="display mt-5 text-[18px] font-bold leading-snug">{service.title}</h4>
                  <p className="mt-2 min-h-[44px] text-[12px] leading-5 text-[#667587]">{service.text}</p>
                  <ul className="mt-4 space-y-2 border-t border-[#e8edf2] pt-4 text-[11px] leading-[1.5] text-[#536579]">
                    {service.items.map((item) => <li key={item} className="flex gap-2"><span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-[#2585dd]" /><span>{item}</span></li>)}
                  </ul>
                  <button type="button" data-testid={`button-enquire-service-${index}`} onClick={() => jumpToContact(service.interest)} className="mt-auto flex items-center gap-2 pt-5 text-left text-[11px] font-bold text-[#1766cc] transition hover:text-[#0f4e9f]">Discuss this workflow <ArrowUpRight size={14} /></button>
                </div>
              </article>)}
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {connectedServices.map((service, index) => <article key={service.title} data-testid={`card-connected-service-${index}`} className="overflow-hidden rounded-[14px] border border-[#dce5ed] bg-white transition hover:-translate-y-1 hover:border-[#b8d4ed] hover:shadow-[0_12px_30px_rgba(28,56,82,.07)]">
                <div className="relative h-[160px] overflow-hidden bg-[#dfe9f2] sm:h-[145px] lg:h-[170px]">
                  <img src={service.image} alt={service.alt} width="900" height="507" loading="lazy" decoding="async" className="h-full w-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0c2238]/70 via-transparent to-black/10" />
                  <span className="absolute left-4 top-4 rounded-full border border-white/70 bg-white/90 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[.08em] text-[#536579]">Sample image</span>
                  <span className="absolute bottom-4 left-4 rounded-full bg-[#102942]/80 px-3 py-1.5 mono text-[9px] uppercase tracking-[.08em] text-white">{service.category}</span>
                </div>
                <div className="flex h-full flex-col bg-[#f5f9fc] p-5 md:p-6">
                  <div className="flex items-center gap-3"><span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white text-[#1766cc]"><service.icon size={17} strokeWidth={1.8} /></span><h4 className="display text-[14px] font-bold">{service.title}</h4></div>
                  <p className="mt-3 text-[12px] leading-5 text-[#667587]">{service.text}</p>
                  <ul className="mt-4 space-y-2 border-t border-[#e1e8ef] pt-4 text-[11px] leading-[1.5] text-[#536579]">
                    {service.items.map((item) => <li key={item} className="flex gap-2"><span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-[#2585dd]" /><span>{item}</span></li>)}
                  </ul>
                </div>
              </article>)}
            </div>
          </div>
        </section>

        <section id="capabilities" className="scroll-mt-16 bg-[#132b45] text-white">
          <div className="section-wrap grid gap-12 py-20 md:grid-cols-[.9fr_1.1fr] md:gap-20 md:py-24">
            <div>
              <p className="eyebrow !text-sky-300">Beyond the platform</p>
              <h2 className="display mt-5 text-[clamp(36px,5vw,56px)] font-extrabold leading-[1.08]">Useful AI.<br />Less busywork.</h2>
              <p className="mt-6 max-w-[420px] text-[14px] leading-7 text-[#c4d1df]">Add the right digital capability at the right point in your process. No complicated tech for its own sake.</p>
              <button onClick={() => jumpToContact()} className="mt-8 inline-flex items-center gap-2 border-b border-sky-300 pb-2 text-[13px] font-bold text-sky-200 transition hover:text-white">Explore a practical next step <ArrowRight size={15} /></button>
            </div>
            <div className="grid gap-x-8 sm:grid-cols-2">
              {capabilities.map((capability, index) => <article key={capability.title} className="border-t border-white/20 py-6">
                <div className="flex items-center justify-between"><span className="mono text-[10px] text-sky-300">0{index + 1}</span><capability.icon size={19} strokeWidth={1.6} className="text-sky-300" /></div>
                <h3 className="display mt-5 text-[18px] font-bold">{capability.title}</h3><p className="mt-2 text-[12px] leading-6 text-[#b9c8d7]">{capability.text}</p>
              </article>)}
            </div>
          </div>
        </section>

        <section id="approach" className="scroll-mt-16 bg-[#edf3f8]">
          <div className="section-wrap grid gap-12 py-20 md:grid-cols-[.8fr_1.2fr] md:gap-24 md:py-24">
            <div><p className="eyebrow">A clearer way to get started</p><h2 className="display mt-5 text-[clamp(36px,5vw,55px)] font-extrabold leading-[1.08]">Understand first.<br />Build what fits.</h2><p className="mt-5 max-w-[380px] text-[14px] leading-7 text-[#657588]">We start with the work, the people and the friction points. Then we shape the system around what will actually help.</p></div>
            <div className="grid gap-0 sm:grid-cols-3">
              {[['01', 'Listen', 'Get close to the workflow, priorities and constraints behind the brief.'], ['02', 'Shape', 'Map out a practical solution, the people it serves and how it fits.'], ['03', 'Build & improve', 'Deliver in clear steps, then refine as real teams put it to work.']].map(([number, title, text]) => <article key={number} className="border-t border-[#cbd8e4] py-5 sm:mr-6 sm:py-6">
                <span className="mono text-[10px] text-[#1766cc]">{number} <span className="ml-2 text-[#9aaaba]">/</span></span>
                <h3 className="display mt-5 text-[21px] font-bold">{title}</h3><p className="mt-3 text-[12px] leading-6 text-[#667587]">{text}</p>
              </article>)}
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden bg-[#f8fafc] py-20 md:py-24">
          <div className="grid-lines pointer-events-none absolute inset-0 opacity-50" />
          <div className="section-wrap relative grid gap-10 rounded-[20px] border border-[#dfe8f0] bg-white/85 p-7 md:grid-cols-[1fr_1fr] md:items-center md:p-12">
            <div><p className="eyebrow">Made for your context</p><h2 className="display mt-5 text-[clamp(32px,4.5vw,48px)] font-extrabold leading-[1.1]">Local perspective.<br />UAE-wide reach.</h2></div>
            <div className="flex gap-4"><span className="mt-1 grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#e8f2fc] text-[#1766cc]"><Check size={19} /></span><div><p className="text-[14px] font-bold text-[#1b334c]">A grounded technology partner in Dubai</p><p className="mt-2 text-[13px] leading-6 text-[#67778a]">Cyber Lion Solutions works with businesses in Dubai and across the UAE, bringing clarity to operational technology and digital change.</p><p className="mt-4 flex items-center gap-2 text-[11px] font-semibold text-[#53677c]"><span className="h-1.5 w-1.5 rounded-full bg-[#2585dd]" /> Dubai, UAE</p></div></div>
          </div>
        </section>

        <section id="contact" className="scroll-mt-10 bg-[#eaf1f7]">
          <div className="section-wrap grid gap-12 py-20 md:grid-cols-[.86fr_1.14fr] md:gap-20 md:py-24">
            <div>
              <p className="eyebrow">Start with a conversation</p><h2 className="display mt-5 text-[clamp(38px,5vw,58px)] font-extrabold leading-[1.04]">What should work better?</h2>
              <p className="mt-5 max-w-[380px] text-[14px] leading-7 text-[#627387]">Tell us what your team is trying to improve. We’ll use it to start a focused conversation about the right next step.</p>
              <div className="mt-8 border-l-2 border-[#2886dc] pl-4"><p className="mono text-[10px] uppercase tracking-[.12em] text-[#44749e]">Based in</p><p className="mt-2 text-[14px] font-bold text-[#1c344d]">Dubai, UAE</p><p className="mt-1 text-[12px] text-[#68798b]">Working with businesses across the UAE</p></div>
              <a href="mailto:cyberlionai@gmail.com" className="mt-7 inline-flex text-[13px] font-semibold text-[#1766cc] hover:underline">cyberlionai@gmail.com</a>
            </div>
            <form ref={contactFormRef} onSubmit={submitContact} className="rounded-[18px] border border-[#dbe5ed] bg-white p-6 shadow-[0_15px_45px_rgba(28,56,82,.06)] md:p-8">
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="text-[11px] font-bold text-[#364c63]">Your name<input ref={nameRef} name="name" required autoComplete="name" placeholder="Name" className="contact-field mt-2 h-12 w-full rounded-lg border border-[#d8e2eb] bg-[#fbfcfd] px-4 text-[13px] font-normal text-[#1b334c] placeholder:text-[#a1acb8]" /></label>
                <label className="text-[11px] font-bold text-[#364c63]">Work email<input name="email" required type="email" autoComplete="email" placeholder="you@company.com" className="contact-field mt-2 h-12 w-full rounded-lg border border-[#d8e2eb] bg-[#fbfcfd] px-4 text-[13px] font-normal text-[#1b334c] placeholder:text-[#a1acb8]" /></label>
              </div>
              <label className="mt-5 block text-[11px] font-bold text-[#364c63]">What are you looking to improve?
                <span className="relative mt-2 block"><select id="interest" name="interest" defaultValue="" className="contact-field h-12 w-full appearance-none rounded-lg border border-[#d8e2eb] bg-[#fbfcfd] px-4 pr-10 text-[13px] font-normal text-[#41566b]"><option value="" disabled>Select a focus area</option><option>GIS solutions</option><option>Logistics & freight</option><option>Automotive workshop systems</option><option>Facilities management</option><option>Construction & engineering workflows</option><option>Recruitment agency workflows</option><option>Facebook & Meta marketing campaigns</option><option>Retail & e-commerce</option><option>Lead & meeting automation</option><option>AI agent booking system</option><option>Travel & tourism automation</option><option>Clinics & beauty appointment systems</option><option>Education & training</option><option>Gyms, fitness & wellness</option><option>Security & cleaning services</option><option>AI dashboards & workflow automation</option><option>Industrial workflows & approvals</option><option>AI dashboards & reports</option><option>Custom chatbots</option><option>Custom software or web development</option><option>Something else</option></select><ChevronDown size={15} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#8191a2]" /></span>
              </label>
              <label className="mt-5 block text-[11px] font-bold text-[#364c63]">A little about the challenge<textarea name="message" required rows={4} placeholder="What does your team need to make easier?" className="contact-field mt-2 w-full resize-y rounded-lg border border-[#d8e2eb] bg-[#fbfcfd] px-4 py-3 text-[13px] font-normal leading-6 text-[#1b334c] placeholder:text-[#a1acb8]" /></label>
              <button type="submit" disabled={isSubmitting} className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-[#1766cc] px-6 py-4 text-[13px] font-bold text-white transition hover:bg-[#1055ae] disabled:cursor-wait disabled:opacity-70">{isSubmitting ? 'Sending enquiry…' : 'Send your enquiry'} {!isSubmitting && <ArrowUpRight size={16} />}</button>
              {formMessage && <p role={formMessageType === 'error' ? 'alert' : 'status'} aria-live={formMessageType === 'error' ? 'assertive' : 'polite'} className={`mt-4 rounded-lg border p-4 text-[12px] leading-5 ${formMessageType === 'error' ? 'border-red-200 bg-red-50 text-red-800' : 'border-green-200 bg-green-50 text-green-800'}`}>{formMessage}</p>}
            </form>
          </div>
        </section>
      </main>
      <footer className="bg-[#10243a] text-white">
        <div className="section-wrap flex flex-col gap-7 py-8 sm:flex-row sm:items-center sm:justify-between">
          <a href="#top" className="flex items-center gap-3"><span className="grid h-9 w-9 place-items-center rounded-xl bg-[#1766cc]"><span className="display text-[15px] font-extrabold tracking-[-.12em]">CL</span></span><span><span className="display block text-[12px] font-bold">CYBER LION SOLUTIONS</span><span className="mt-1 block text-[10px] text-[#aab9c8]">AI, automation & digital systems</span></span></a>
          <div className="flex flex-wrap gap-x-6 gap-y-3 text-[11px] text-[#bdcad7]"><a href="#solutions" className="hover:text-white">Solutions</a><a href="#capabilities" className="hover:text-white">Capabilities</a><a href="#approach" className="hover:text-white">Our approach</a><a href="#contact" className="hover:text-white">Contact</a></div>
          <p className="text-[10px] text-[#95a7b9]">Dubai, UAE <span className="mx-2 text-white/25">·</span> © {new Date().getFullYear()} Cyber Lion Solutions</p>
        </div>
      </footer>
      <a
        href="https://wa.me/94740847102?text=Hi%2C%20I%20found%20your%20website%20and%20would%20like%20to%20know%20more%20about%20your%20services."
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Cyber Lion Solutions on WhatsApp"
        className="fixed bottom-5 right-5 z-40 flex min-h-14 items-center gap-3 rounded-full bg-[#1fa855] px-5 text-sm font-bold text-white shadow-[0_8px_24px_rgba(16,91,49,.28)] transition hover:bg-[#188d46] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1766cc]"
      >
        <MessageSquareText size={20} aria-hidden="true" />
        <span>Chat on WhatsApp</span>
      </a>
    </div>
  );
}

function Router() {
  return <RoutedErrorBoundary><Switch><WouterRoute path="/" component={Home} /><WouterRoute component={NotFound} /></Switch></RoutedErrorBoundary>;
}

function RoutedErrorBoundary({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  return <ErrorBoundary resetKey={location}>{children}</ErrorBoundary>;
}

function App() {
  return <QueryClientProvider client={queryClient}><TooltipProvider><WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}><Router /></WouterRouter><Toaster /></TooltipProvider></QueryClientProvider>;
}

export default App;
