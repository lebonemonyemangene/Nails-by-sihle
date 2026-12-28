import { useEffect, useRef, useState } from 'react'

const categories = ['Manicures', 'Pedicures', 'Enhancements & Art'] as const
const services = [
  { category: 'Manicures', name: 'Manicure', detail: 'Classic nail care for a clean, polished finish.' },
  { category: 'Manicures', name: 'Men’s manicures', detail: 'A tidy, well-groomed finish for hands and nails.' },
  { category: 'Manicures', name: 'Gel nails', detail: 'A long-lasting gel finish in a shade that suits you.' },
  { category: 'Pedicures', name: 'Pedicure', detail: 'Nail care for your feet, with time to relax.' },
  { category: 'Enhancements & Art', name: 'Acrylic nails', detail: 'Add length and shape with acrylic enhancements.' },
  { category: 'Enhancements & Art', name: 'Stiletto nails', detail: 'A sharply tapered silhouette for a statement set.' },
  { category: 'Enhancements & Art', name: 'Nail designs', detail: 'From small accents to intricate artwork, bring a design you love.' },
] as const
const looks = [
  { name: 'Pop Art Tips', style: 'Nail designs', image: 'sihle-graphic', color: '#ad1958', description: 'Short nails with tiny graphic faces and bright pops of colour.', service: 'Nail designs' },
  { name: 'Pink Swirl', style: 'Pedicure', image: 'sihle-pink', color: '#cb216c', description: 'A vivid pink pedicure with a soft white swirl accent.', service: 'Pedicure' },
  { name: 'Butterfly Details', style: 'Acrylic nails', image: 'sihle-acrylic', color: '#6a7585', description: 'Long square tips with patterned edges and a raised butterfly accent.', service: 'Acrylic nails' },
] as const
const mapQuery = encodeURIComponent('Nails by Sihle, Mlahlankunzi Street, Pimville, Soweto, Johannesburg')
const listing = `https://www.google.com/maps/search/?api=1&query=${mapQuery}`
const directions = `https://www.google.com/maps/dir/?api=1&destination=${mapQuery}`
const nav = [{ text: 'Services', id: 'services' }, { text: 'Lookbook', id: 'lookbook' }, { text: 'Reviews', id: 'reviews' }, { text: 'Visit', id: 'studio' }]
const visitDetails = [
  { title: 'Accessibility', detail: 'Wheelchair-accessible parking, entrance, seating and toilet. No assistive hearing loop.' },
  { title: 'Parking', detail: 'Free street parking, a free car park and on-site parking are listed.' },
  { title: 'Payments', detail: 'Credit cards, debit cards, contactless mobile payments and cheques.' },
  { title: 'Who’s welcome', detail: 'LGBTQ+ friendly, a transgender safe space, and good for kids.' },
]
const label = 'text-[14px] font-semibold uppercase tracking-[.19em]'
const solid = 'inline-flex min-h-12 items-center justify-center gap-4 bg-wine px-5 py-3 text-[14px] font-semibold text-cream transition-colors hover:bg-[#552336]'
const outline = 'inline-flex min-h-12 items-center justify-center gap-3 border border-line px-5 py-3 text-[14px] font-semibold transition-colors hover:border-wine hover:bg-blush'

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">{diagonal ? <path d="M6 18 18 6M7 6h11v11" /> : <path d="M3.5 12h16m-6-6 6 6-6 6" />}</svg>
}

function Spark({ size = 18 }: { size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c.55 7.6 4.4 11.45 12 12-7.6.55-11.45 4.4-12 12C11.45 16.4 7.6 12.55 0 12 7.6 11.45 11.45 7.6 12 0Z" /></svg>
}

function Wordmark() {
  return <a href="#top" aria-label="Nails by Sihle home" className="inline-flex min-h-12 flex-col items-center justify-center text-wine"><span className="font-editorial text-[29px] leading-[.85] font-semibold tracking-[-.045em] whitespace-nowrap sm:text-[38px]">Nails <em className="font-medium text-rust">by Sihle</em></span><span className="mt-2 text-[14px] leading-none font-semibold tracking-[.15em] uppercase">Nail Salon</span></a>
}

function StudioSeal() {
  return <div aria-hidden="true" className="pointer-events-none absolute top-full left-[50%] z-10 hidden size-[120px] -translate-x-1/2 -translate-y-[70%] items-center justify-center rounded-full bg-[#eadbc9] text-wine shadow-[0_2px_12px_#2e18231a] lg:flex xl:size-[132px]">
    <svg className="absolute inset-[7px] size-[calc(100%-14px)]" viewBox="0 0 112 112">
      <defs><path id="seal-circle" d="M 56,56 m -39,0 a 39,39 0 1,1 78,0 a 39,39 0 1,1 -78,0" /></defs>
      <circle cx="56" cy="56" r="51" fill="none" stroke="currentColor" strokeWidth=".55" />
      <text className="fill-current text-[12px] font-semibold tracking-[2px]"><textPath href="#seal-circle" textLength="242">NAILS BY SIHLE • SOWETO • NAIL SALON • </textPath></text>
    </svg>
    <Spark size={34} />
  </div>
}

function Photo({ src, alt, className = '', eager = false }: { src: string; alt: string; className?: string; eager?: boolean }) {
  const [failed, setFailed] = useState(false)
  return failed
    ? <div role="img" aria-label={alt} className={`grid place-items-center bg-[#ded0c2] p-5 text-center text-wine ${className}`}><span>Photo unavailable</span></div>
    : <img src={src} alt={alt} className={className} loading={eager ? 'eager' : 'lazy'} onError={() => setFailed(true)} />
}

function SectionLabel({ number, children }: { number: string; children: string }) {
  return <div className={`${label} flex items-center gap-3 text-rust`}><span>{number} /</span><span className="h-px w-6 bg-rust" /><span>{children}</span></div>
}

function Modal({ title, close, children }: { title: string; close: () => void; children: React.ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const dialog = ref.current
    const previous = document.activeElement instanceof HTMLElement ? document.activeElement : null
    dialog?.showModal()
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      dialog?.close()
      document.body.style.overflow = overflow
      previous?.focus()
    }
  }, [])
  return <dialog ref={ref} aria-labelledby="modal-title" onCancel={(event) => { event.preventDefault(); close() }} className="fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-[560px] overflow-y-auto border border-line bg-cream p-5 text-wine shadow-2xl backdrop:bg-[#25141cd0] sm:p-8">
    <div className="mb-4 flex items-start justify-between gap-4"><h2 id="modal-title" className="font-editorial text-5xl leading-[.95]">{title}</h2><button autoFocus type="button" aria-label="Close dialog" onClick={close} className="grid size-11 shrink-0 place-items-center border border-line text-2xl hover:bg-blush">×</button></div>
    {children}
  </dialog>
}

function Booking({ service, close }: { service: string; close: () => void }) {
  return <Modal title="Plan your visit" close={close}>
    <div className="space-y-4 text-ink">
      {service && <p className="border-b border-line pb-4">Ask about <strong>{service}</strong></p>}
      <p className="leading-relaxed">Appointments are required. Open our Google Maps listing to contact the salon and confirm pricing, hours and availability.</p>
      <div className="flex flex-wrap gap-2"><a className={solid} href={listing} target="_blank" rel="noopener noreferrer">Contact on Google Maps <Arrow diagonal /></a><a className={outline} href={directions} target="_blank" rel="noopener noreferrer">Get directions <Arrow diagonal /></a></div>
    </div>
  </Modal>
}

export default function App() {
  const [category, setCategory] = useState<(typeof categories)[number]>('Manicures')
  const [activeLook, setActiveLook] = useState<(typeof looks)[number] | null>(null)
  const [booking, setBooking] = useState<string | null>(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [lookFilter, setLookFilter] = useState('All looks')
  const visibleLooks = looks.filter((look) => lookFilter === 'All looks' || look.style === lookFilter)
  const openBooking = (service = '') => { setActiveLook(null); setBooking(service) }

  return <div id="top">
    <a href="#main" className="sr-only z-50 bg-cream p-3 focus:not-sr-only focus:absolute">Skip to content</a>
    <header className="relative z-20 border-b border-line bg-cream">
      <div className="mx-auto flex min-h-[82px] max-w-[1600px] items-center justify-between gap-3 px-5 sm:px-10 lg:px-[5.5%]">
        <Wordmark />
        <nav aria-label="Main navigation" className="hidden items-center gap-10 md:flex">
          {nav.map((item) => <a className="inline-flex min-h-11 items-center text-[14px] font-medium hover:text-rust hover:underline hover:underline-offset-5" key={item.id} href={`#${item.id}`}>{item.text}</a>)}
        </nav>
        <div className="flex shrink-0 items-center gap-2"><button className={`${outline} min-h-11 px-3 whitespace-nowrap sm:px-5`} onClick={() => openBooking()}>Book a visit <span className="hidden sm:inline-flex"><Arrow diagonal /></span></button><button aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} aria-controls="mobile-navigation" className="grid size-11 place-items-center border border-line md:hidden" onClick={() => setMenuOpen(!menuOpen)}><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d={menuOpen ? 'm5 5 14 14M19 5 5 19' : 'M4 8h16M4 16h16'} /></svg></button></div>
      </div>
      <nav id="mobile-navigation" aria-label="Mobile navigation" hidden={!menuOpen} className="absolute top-full right-0 left-0 border-y border-line bg-cream px-5 py-2 shadow-md md:hidden">{nav.map((item) => <a key={item.id} href={`#${item.id}`} onClick={() => setMenuOpen(false)} className="flex min-h-12 items-center border-b border-line last:border-0">{item.text}</a>)}</nav>
    </header>

    <main id="main">
      <section aria-labelledby="hero-title" className="relative mx-auto grid max-w-[1600px] lg:grid-cols-[1fr_1fr]">
        <div className="relative flex min-h-[490px] items-center px-6 py-14 sm:px-12 lg:min-h-[580px] lg:pl-[11%] xl:min-h-[612px]">
          <div>
            <p className={`${label} mb-6 flex items-center gap-3 text-rust sm:mb-8`}><Spark size={16} /> Nail salon <span aria-hidden="true">·</span> Soweto, Johannesburg</p>
            <h1 id="hero-title" className="font-editorial text-[clamp(4.2rem,11vw,7.1rem)] leading-[.79] font-medium tracking-[-.062em] text-wine lg:text-[clamp(5.2rem,7.8vw,7.8rem)]">Nails, made<br /><em className="font-normal text-rust">personal.</em></h1>
            <p className="mt-7 max-w-[385px] text-[16px] leading-[1.75] text-ink sm:mt-9 sm:text-[17px]">Manicures, pedicures, and expressive nail art in Pimville. Come for the details; take a moment for yourself.</p>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 sm:mt-8"><button className={solid} onClick={() => openBooking()}>Book an appointment <Arrow /></button><a className="inline-flex min-h-12 items-center text-[14px] font-semibold text-wine underline decoration-line underline-offset-[6px] hover:decoration-wine" href="#services">Explore services</a></div>
          </div>
        </div>
        <figure className="relative min-h-[345px] overflow-hidden bg-[#9e8071] sm:min-h-[460px] lg:min-h-0">
          <Photo src="/images/studio-hero.webp" alt="Glossy oxblood almond nails and a sculptural gold ring resting on travertine" eager className="absolute inset-0 h-full w-full object-cover object-center" />
          <figcaption className="absolute right-5 bottom-5 flex items-center gap-3 bg-[#291a16] px-3 py-2 text-[14px] tracking-[.1em] text-cream sm:right-7 sm:bottom-7"><span>01</span><span className="h-px w-5 bg-cream" /> STYLE INSPIRATION</figcaption>
        </figure>
        <StudioSeal />
      </section>

      <div className="bg-wine px-5 py-4 text-cream">
        <ul aria-label="Our studio values" className="mx-auto flex min-h-8 max-w-[1080px] flex-wrap items-center justify-center gap-x-5 gap-y-3 text-center sm:justify-around lg:gap-x-8">
          {['Appointments required', 'LGBTQ+ friendly', 'Wheelchair accessible'].map((value, index) => <li key={value} className={`${label} flex items-center gap-3 sm:gap-6`}><span className={index === 1 ? 'text-[#ddad96]' : 'text-[#eadbc9]'}><Spark size={14} /></span>{value}</li>)}
        </ul>
      </div>

      <section id="services" className="mx-auto max-w-[1440px] scroll-mt-5 px-6 py-14 sm:px-12 sm:py-18 lg:px-[5.5%]">
        <SectionLabel number="01">The service menu</SectionLabel>
        <div className="mt-4 flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
          <h2 className="font-editorial text-[clamp(3.7rem,7vw,6rem)] leading-[.88] tracking-[-.05em] text-wine">The <em className="text-rust">rituals.</em></h2>
          <p className="max-w-[320px] text-base leading-relaxed">From a classic manicure to an acrylic set with intricate nail art. Contact the salon for current pricing.</p>
        </div>
        <div aria-label="Service categories" role="group" className="mt-8 flex flex-wrap gap-2 sm:mt-10">
          {categories.map((item) => <button key={item} aria-pressed={category === item} onClick={() => setCategory(item)} className={`min-h-11 border px-4 text-sm font-semibold transition-colors sm:px-6 ${category === item ? 'border-wine bg-wine text-cream' : 'border-line hover:bg-blush'}`}>{item}</button>)}
        </div>
        <ul aria-label={`${category} services`} className="mt-5 border-t border-line">
          {services.filter((item) => item.category === category).map((item, index) => <li key={item.name} className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-3 border-b border-line py-5 sm:grid-cols-[40px_1fr_auto] sm:gap-x-5">
            <span aria-hidden="true" className="hidden text-sm font-semibold text-rust sm:block">0{index + 1}</span>
            <div className="col-span-2 sm:col-span-1"><h3 className="font-editorial text-[33px] leading-none font-semibold text-wine">{item.name}</h3><p className="mt-2 text-sm leading-relaxed">{item.detail}</p></div>
            <div className="col-span-2 flex items-center sm:col-span-1 sm:justify-end"><button className="inline-flex min-h-11 items-center gap-2 px-2 text-sm font-semibold text-wine hover:bg-blush" aria-label={`Enquire about ${item.name}`} onClick={() => openBooking(item.name)}>Enquire <Arrow diagonal /></button></div>
          </li>)}
        </ul>
      </section>

      <section id="lookbook" className="scroll-mt-5 border-y border-line bg-blush">
        <div className="mx-auto max-w-[1440px] px-6 py-14 sm:px-12 sm:py-18 lg:px-[5.5%]">
          <SectionLabel number="02">The lookbook</SectionLabel>
          <div className="mt-4 flex flex-wrap items-end justify-between gap-4"><h2 className="font-editorial text-[clamp(3.7rem,7vw,6rem)] leading-[.88] tracking-[-.05em] text-wine">The <em className="text-rust">polish edit.</em></h2><p className="max-w-[320px] text-base leading-relaxed">A few looks from the Nails by Sihle listing. Tap a photo for a closer look.</p></div>
          <div role="group" aria-label="Filter looks" className="mt-8 flex flex-wrap gap-2">
            {['All looks', ...looks.map((look) => look.style)].map((filter) => <button key={filter} aria-pressed={lookFilter === filter} onClick={() => setLookFilter(filter)} className={`min-h-11 rounded-full border px-4 text-sm font-semibold ${lookFilter === filter ? 'border-wine bg-wine text-cream' : 'border-line hover:bg-cream'}`}>{filter}</button>)}
          </div>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visibleLooks.map((look) => <button key={look.name} onClick={() => setActiveLook(look)} className="group overflow-hidden border border-line bg-cream text-left">
              <div className="aspect-[5/4] overflow-hidden"><Photo src={`/images/${look.image}.webp`} alt={look.description} className="h-full w-full object-cover object-bottom transition-transform duration-500 group-hover:scale-105" /></div>
              <div className="flex items-center justify-between gap-3 p-4 sm:p-5"><div><p className="font-editorial text-[34px] leading-none font-semibold text-wine">{look.name}</p><p className="mt-2 flex items-center gap-2 text-sm"><span className="size-3 rounded-full border border-wine/40" style={{ background: look.color }} />{look.style}</p></div><span className="grid size-11 shrink-0 place-items-center rounded-full border border-line text-wine group-hover:bg-blush"><Arrow diagonal /></span></div>
            </button>)}
          </div>
        </div>
      </section>

      <section id="reviews" className="scroll-mt-5 border-b border-line bg-cream">
        <div className="mx-auto grid max-w-[1440px] gap-8 px-6 py-14 sm:px-12 sm:py-18 md:grid-cols-[1fr_1.2fr] md:items-center lg:px-[5.5%]">
          <div><SectionLabel number="03">Client reviews</SectionLabel><h2 className="mt-4 font-editorial text-[clamp(3.7rem,7vw,6rem)] leading-[.88] tracking-[-.05em] text-wine">Word of <em className="text-rust">mouth.</em></h2><p className="mt-5 text-base"><strong>4.7 out of 5</strong> · 3 Google reviews</p><a className={`${outline} mt-5`} href={listing} target="_blank" rel="noopener noreferrer">Read Google reviews <Arrow diagonal /></a></div>
          <figure className="border border-line bg-blush p-6 sm:p-9"><p aria-label="5 out of 5 stars" className="text-lg tracking-widest text-rust">★★★★★</p><blockquote className="mt-3 font-editorial text-[32px] leading-tight font-medium text-wine sm:text-4xl">“Had a great experience very professional and his work is clean”</blockquote><figcaption className="mt-4 text-sm"><strong>Linda Msibi</strong> · Manicure review</figcaption></figure>
        </div>
      </section>

      <section id="studio" className="scroll-mt-5 bg-cream">
        <div className="mx-auto max-w-[1440px] px-6 py-14 sm:px-12 sm:py-18 lg:px-[5.5%]">
          <div className="grid gap-8 md:grid-cols-[1fr_1.2fr] md:items-center">
            <div><SectionLabel number="04">Visit the salon</SectionLabel><h2 className="mt-4 font-editorial text-[clamp(3.7rem,7vw,6rem)] leading-[.88] tracking-[-.05em] text-wine">A moment <br /><em className="text-rust">to yourself.</em></h2><p className="mt-5 max-w-md text-base leading-relaxed">We use sanitised tools and premium products, with careful attention to shaping, finish and the details that make your nails yours.</p></div>
            <div className="border border-line bg-blush p-6 sm:p-8">
              <h3 className="font-editorial text-4xl font-semibold text-wine">Find us in Pimville</h3>
              <address className="mt-3 text-base leading-relaxed not-italic">Mlahlankunzi Street, Pimville<br />Soweto, Johannesburg, South Africa</address>
              <p className="mt-4 text-sm leading-relaxed">On-site services by appointment. Check Google Maps for current hours and contact details.</p>
              <div className="mt-5 flex flex-wrap gap-2"><a className={solid} href={directions} target="_blank" rel="noopener noreferrer">Get directions <Arrow diagonal /></a><a className={outline} href={listing} target="_blank" rel="noopener noreferrer">Hours & contact <Arrow diagonal /></a></div>
            </div>
          </div>
          <div className="mt-8 grid gap-x-6 sm:grid-cols-2">
            {visitDetails.map((item) => <details key={item.title} className="group border-t border-line"><summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 py-3 text-sm font-semibold text-wine [&::-webkit-details-marker]:hidden">{item.title}<span aria-hidden="true" className="text-xl leading-none group-open:rotate-45">+</span></summary><p className="pb-4 text-sm leading-relaxed">{item.detail}</p></details>)}
          </div>
        </div>
      </section>
    </main>
    <footer className="border-t border-line bg-blush"><div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-6 py-7 sm:px-12 lg:px-[5.5%]"><Wordmark /><p className="text-sm">© {new Date().getFullYear()} Nails by Sihle</p><a href="#top" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold underline-offset-4 hover:underline">Back to top <Arrow diagonal /></a></div></footer>

    {activeLook && <Modal title={activeLook.name} close={() => setActiveLook(null)}><Photo key={activeLook.image} src={`/images/${activeLook.image}.webp`} alt={activeLook.description} className="h-56 w-full bg-blush object-contain sm:h-72" /><p className="my-4 text-ink">{activeLook.description}</p><button className={solid} onClick={() => openBooking(activeLook.service)}>Enquire about this look <Arrow /></button></Modal>}
    {booking !== null && <Booking service={booking} close={() => setBooking(null)} />}
  </div>
}
