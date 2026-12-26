import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'

const colours = {
  blue: 'bg-blue text-white',
  coral: 'bg-coral text-ink',
  amber: 'bg-amber text-ink',
  green: 'bg-green text-ink',
  white: 'border border-ink bg-white text-ink',
  ink: 'bg-ink text-white',
  paper: 'border border-ink bg-paper text-ink',
}
type Tone = keyof typeof colours
type Entry = [Tone, string, string]
const shell = 'mx-auto w-[calc(100%-40px)] sm:w-[calc(100%-64px)] md:w-[calc(100%-80px)] max-w-[1200px] xl:max-w-[1320px]'
const grid = 'grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-6 sm:gap-4 md:grid-cols-12'
const half = 'sm:col-span-3 md:col-span-6'
const third = 'sm:col-span-3 md:col-span-4'
const full = 'sm:col-span-6 md:col-span-12'
const cardTitle = 'wrap-anywhere text-[length:clamp(20px,calc(16px+1vw),28px)] leading-[1.2] font-bold'
const display = 'font-bold leading-[1.05] tracking-[-.01em]'
const small = 'text-[length:clamp(13px,calc(12.5px+.15vw),14px)] font-medium'
const statText = `${display} text-[length:clamp(44px,calc(30px+3vw),72px)]`
const radius = 'rounded-[18px] sm:rounded-[24px]'
const pill = `inline-flex items-center rounded-full border border-ink px-4 py-2 ${small}`

const navigation = [
  ['about', 'About'], ['education', 'Education'], ['yan', 'YAN'], ['projects', 'Projects'],
  ['ventures', 'Ventures'], ['experience', 'Experience'], ['awards', 'Awards'],
  ['service', 'Service'], ['writing', 'Writing'], ['skills', 'Skills'], ['contact', 'Contact'],
]

const pillars: Entry[] = [
  ['blue', '01 Educational Access', 'Scholarship and application help, student profiles, learning resources and free one-to-one sessions.'],
  ['coral', '02 Digital Inclusion', 'Free websites and management systems for schools, NGOs, clinics and small businesses, with handover support.'],
  ['green', '03 Youth Development', 'SDG awareness, digital literacy, youth networking and chances to learn and work together.'],
]
const ventures: Entry[] = [
  ['blue', 'Impact Passport', 'Record projects, contributions and meaningful experiences.'],
  ['amber', 'Access Center', 'Find guidance, resources and learning opportunities.'],
  ['green', 'Opportunity Radar', 'Spot programmes and challenges that match your interests.'],
  ['white', 'Project Pods + Skill Exchange', 'Meet students, form teams, swap skills and build together.'],
]
const systems: Entry[] = [
  ['blue', 'Retail POS', 'Organises shop stock, sales and daily work.'],
  ['coral', 'Student Assignment Tracker', 'Records, sorts and tracks assignments.'],
  ['amber', 'Event Registration System', 'Makes sign-ups and participant details simple.'],
  ['green', 'Entry Registration System', 'Records entries and manages them digitally.'],
]
const awards: Entry[] = [
  ['amber', '100 Global Student Leaders', 'Top 100, CLC Global Awards 2026'],
  ['coral', '5th Global Youth Award 2026', 'By YPLO for youth leadership and service. Invited to the 5th Global Youth Conference, Kuala Lumpur, Dec 12–14, 2026.'],
  ['green', 'Google AI Seekho Hackathon 2026', 'Part of a Top 15 winning team in Pakistan'],
  ['white', 'GLEN Model United Nations', '1st Position, representing Mexico'],
  ['white', 'Access Pakistan Summit 2025', 'Top 100 out of 5,500 applicants'],
  ['amber', 'Poster Competition', 'Winner at Lincoln Corner Multan'],
  ['green', 'Alkhidmat Foundation Pakistan', 'Certificate of Achievement for digital volunteering'],
  ['coral', 'The Real Change Makers', 'Featured for achievements and community work'],
]
const learning: Entry[] = [
  ['blue', 'English Access Microscholarship · 91/100', '2024–2025 alumnus, supported by the U.S. Department of State. Grew my English, public speaking, teamwork and leadership. Met U.S. Consul General Stetson Sanders at an Access graduation.'],
  ['coral', 'Access Pakistan Students Summit', 'July 10–13, 2025, Islamabad. Top 100 of 5,500. Represented South Punjab and pitched Fuel the Future with my team; it received $750 in support.'],
  ['amber', 'Culturous Exchange from Home', 'Online cross-cultural exchange: 51 selected participants, 30 countries.'],
  ['green', 'Youth and SDG programmes', 'Global Youth SDGs Summit and other SDG learning and leadership activities.'],
]
const service: Entry[] = [
  ['blue', 'Alkhidmat Foundation Pakistan', 'Digital Volunteer. Earned a Certificate of Achievement.'],
  ['coral', 'Eczema Awareness Team Pakistan', 'Volunteer designer making awareness visuals and learning content.'],
  ['amber', 'Pakistan Life Savers · Rescue 1122', 'Trained in CPR, first aid and emergency response.'],
  ['green', 'Paklaunch', 'Ambassador Intern for six months, supporting youth and startups.'],
  ['white', 'UNEP Children and Youth Major Group', 'Member of this youth engagement group of the United Nations Environment Programme.'],
  ['ink', 'Serve and Lead Society', 'Member of a community for service, leadership and positive action.'],
]
const books: Entry[] = [
  ['green', 'Pakistan’s Economy', 'The economy and national development, explained for everyone.'],
  ['coral', 'Balochistan', 'Regional context and social realities that need informed talk.'],
  ['amber', 'Regional Conflicts', 'Complex regional topics in simple words.'],
  ['blue', 'Leadership', 'Personal growth, responsibility and positive action.'],
]
const skills: [Tone, string, string[]][] = [
  ['amber', 'Business', ['Entrepreneurship', 'E-commerce', 'Product thinking', 'Project coordination', 'Business operations', 'User needs']],
  ['blue', 'Tech and design', ['Web development', 'UI/UX', 'Management systems', 'Graphic design', 'Visual communication', 'Figma', 'Canva', 'Digital design workflows']],
  ['coral', 'Communication', ['Content writing', 'Research writing', 'Public speaking', 'Presentations', 'Community engagement', 'Student guidance', 'Cross-cultural teamwork']],
  ['green', 'Leadership', ['Planning', 'Youth leadership', 'Volunteer engagement', 'Problem solving', 'Schools, NGOs and small businesses']],
]
const certifications = [
  'EF SET English Certificate, C2 Proficient', 'Canva Design School: Essentials and Teacher Essentials',
  'DigiSkills: E-Commerce Management and Freelancing', 'Google NotebookLM AI workshop, Tech Valley Pakistan',
  'ChatGPT and AI Tools Masterclass, PW Skills', 'Content Writing and Public Speaking, Pak-Turk Maarif',
  'Pakistan Life Savers Programme, Rescue 1122', 'National Leadership Conference · Global Youth SDGs Summit',
  'AJ Science College SDGs Conference · AIESEC volunteering certificate', 'Skillistan SDG Impact Leaders Fellowship',
]
const timeline = [
  ['blue', 'July 2026 – Present', 'Freelance Website / UI Designer', 'Mazhar Creative Agency.', 'I turn project needs into clear website layouts and user-friendly interfaces.'],
  ['coral', '350+ volunteer hours', 'Friend of the Corner (FOC) Volunteer', 'Lincoln Corner Multan · American Spaces.', 'Supported 30+ educational programmes and community activities: welcoming visitors, registration, member records, inventory, coordination and student engagement.'],
  ['amber', '$750 funded project', 'Team Contributor, Fuel the Future', 'U.S.-supported digital literacy and financial independence project.', 'Helped with communication, graphic design, budget support and digital coordination. Project reported 100+ direct participants, 500+ indirect reach and 30 people trained. I was a team contributor, not the project lead.'],
] as const

// Set the src and alt for a photo ID when its real image is ready.
const photos: Record<string, { src: string; alt: string }> = {}

function Icon({ name, className = '' }: { name: string; className?: string }) {
  const paths: Record<string, ReactNode> = {
    arrow: <path d="M5 19 19 5M7 5h12v12" />,
    menu: <path d="M3 6h18M3 12h18M3 18h18" />,
    close: <path d="m5 5 14 14M19 5 5 19" />,
    shop: <path d="M3 10l2-6h14l2 6M3 10c0 3 5 3 5 0 0 3 4 3 4 0 0 3 4 3 4 0 0 3 5 3 5 0M5 13v7h14v-7M9 20v-5h6v5" />,
    document: <path d="M6 3h8l4 4v14H6zM14 3v5h4M9 12h6m-6 4h6" />,
    calendar: <path d="M3 5h18v16H3zM3 10h18M8 3v4m8-4v4M8 15h2m4 0h2" />,
    entry: <path d="M13 4h7v16h-7M3 12h12m-5-5 5 5-5 5" />,
    trophy: <path d="M7 4h10v6a5 5 0 0 1-10 0zM7 6H3v2a4 4 0 0 0 4 4m10 0a4 4 0 0 0 4-4V6h-4m-5 9v5m-4 0h8" />,
    check: <path d="m5 12 4 4L19 6" />,
  }
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" className={`size-5 shrink-0 ${className}`}>{paths[name]}</svg>
}

function Navigation() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const toggle = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    const update = () => {
      let current = ''
      for (const [id] of navigation) {
        if ((document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= 190) current = id
      }
      if (window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 3) current = 'contact'
      setActive(current)
    }
    const desktop = window.matchMedia('(min-width: 1200px)')
    const resize = () => { if (desktop.matches) setOpen(false); update() }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', resize)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', resize)
    }
  }, [])
  return (
    <header className="sticky top-0 z-20 border-b border-ink bg-paper" onKeyDown={event => {
      if (event.key === 'Escape' && open) { setOpen(false); toggle.current?.focus() }
    }}>
      <div className={`${shell} flex min-h-16 items-center justify-between gap-3`}>
        <a className="inline-flex min-h-11 items-center text-base font-bold leading-tight" href="#top" onClick={() => setOpen(false)}>Muhammad Ahmad Raza</a>
        <button ref={toggle} type="button" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} aria-controls="portfolio-navigation" className="grid size-11 shrink-0 place-items-center rounded-full border border-ink lg:hidden" onClick={() => setOpen(!open)}>
          <Icon name={open ? 'close' : 'menu'} />
        </button>
        <nav id="portfolio-navigation" aria-label="Portfolio" className={`${open ? 'grid' : 'hidden'} absolute inset-x-0 top-full max-h-[calc(100dvh-64px)] grid-cols-2 gap-1 overflow-auto border-b border-ink bg-paper px-5 py-3 sm:px-8 lg:static lg:flex lg:max-h-none lg:items-center lg:gap-0 lg:overflow-visible lg:border-0 lg:p-0`}>
          {navigation.map(([id, label]) => <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined} className={`flex min-h-11 items-center rounded-full px-3 text-sm font-medium hover:bg-amber lg:px-[9px] xl:px-3 ${active === id ? 'bg-amber' : ''}`} onClick={event => {
            if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
            event.preventDefault()
            setOpen(false)
            if (window.location.hash !== `#${id}`) window.history.pushState(null, '', `#${id}`)
            requestAnimationFrame(() => {
              const target = document.getElementById(id)
              target?.scrollIntoView()
              target?.focus({ preventScroll: true })
            })
          }}>{label}</a>)}
        </nav>
      </div>
    </header>
  )
}

function Card({ tone = 'white', className = '', children }: { tone?: Tone; className?: string; children: ReactNode }) {
  return <div className={`min-w-0 ${radius} ${colours[tone]} p-5 sm:p-8 motion-safe:transition-transform motion-safe:duration-200 motion-safe:hover:-translate-y-1 ${className}`}>{children}</div>
}

function CopyCard({ entry: [tone, title, text], className, icon, heading: Heading = 'h3' }: { entry: Entry; className?: string; icon?: string; heading?: 'h3' | 'h4' }) {
  return <Card tone={tone} className={className}>
    {icon && <Icon name={icon} className="mb-7 size-9" />}
    <Heading className={cardTitle}>{title}</Heading>
    <p className="mt-3">{text}</p>
  </Card>
}

function Stat({ value, children, tone = 'white', className = '', compact = false }: { value: string; children: ReactNode; tone?: Tone; className?: string; compact?: boolean }) {
  return <Card tone={tone} className={className}>
    <p className={compact ? `${display} text-[length:clamp(32px,calc(21px+2vw),52px)]` : statText}>{value}</p>
    <p className="mt-3">{children}</p>
  </Card>
}

function Section({ id, title, intro, children }: { id: string; title: string; intro?: string; children: ReactNode }) {
  return <section id={id} aria-labelledby={`${id}-title`} tabIndex={-1} className="mt-14 border-t border-ink pt-6 sm:mt-20 sm:pt-9 lg:mt-28 lg:pt-10">
    <div className="mb-6 sm:mb-8">
      <h2 id={`${id}-title`} className={`${display} max-w-[23ch] text-[length:clamp(36px,calc(24px+3.2vw),64px)]`}>{title}</h2>
      {intro && <p className="mt-4 max-w-[68ch]">{intro}</p>}
    </div>
    <div className="grid gap-3 sm:gap-4 motion-safe:supports-[animation-timeline:view()]:animate-[reveal_linear_both] motion-safe:[animation-timeline:view()] motion-safe:[animation-range:entry_0%_entry_65%]">{children}</div>
  </section>
}

function Photo({ id, label, className = '' }: { id: string; label: string; className?: string }) {
  const image = photos[id]
  const [failed, setFailed] = useState<string>()
  return <figure className={`relative grid min-w-0 place-items-center overflow-hidden border border-ink bg-photo text-center ${radius} ${className}`}>
    {image && failed !== image.src
      ? <img src={image.src} alt={image.alt} loading={id === 'portrait' ? 'eager' : 'lazy'} onError={() => setFailed(image.src)} className="absolute inset-0 size-full object-cover" />
      : <figcaption className={`${small} max-w-[34ch] px-4 py-5`}>{label}</figcaption>}
  </figure>
}

function Collage({ id, label, tilted = false }: { id: string; label: string; tilted?: boolean }) {
  const frame = tilted ? 'outline -outline-offset-[7px] outline-[7px] outline-white' : ''
  return <div className="grid grid-cols-2 gap-3 sm:grid-cols-6 sm:grid-rows-2 sm:gap-4">
    <Photo id={id} label={label} className={`col-span-2 min-h-[210px] sm:col-span-4 sm:row-span-2 sm:min-h-[330px] ${frame} ${tilted ? 'sm:-rotate-[.65deg]' : ''}`} />
    {['Photo 2', 'Photo 3'].map((label, index) => <Photo key={label} id={`${id}-${index + 2}`} label={label} className={`min-h-[110px] sm:col-span-2 ${frame} ${tilted ? (index ? 'sm:-rotate-1' : 'sm:rotate-1') : ''}`} />)}
  </div>
}

function Hero() {
  return <section id="top" aria-labelledby="hero-title" className="pt-8 sm:pt-10 lg:pt-12">
    <p className={`${small} mb-5 inline-flex items-center gap-2.5 sm:mb-6`}><span aria-hidden="true" className="size-2.5 rounded-full bg-coral" />Portfolio · December 2026</p>
    <div className="mb-6 flex flex-col gap-5 sm:mb-8 sm:gap-6 md:flex-row md:items-end md:justify-between">
      <h1 id="hero-title" className={`${display} text-[length:clamp(37px,11.2vw,56px)] sm:text-[length:clamp(72px,10vw,96px)] md:text-[length:clamp(96px,9.3vw,128px)]`}>
        <span className="block">Muhammad</span><span className="block">Ahmad</span><span className="block">Raza</span>
      </h1>
      <ul className="flex flex-wrap gap-2 md:max-w-60 md:justify-end lg:max-w-none" aria-label="Roles">
        {['Youth Leader', 'Builder', 'Student'].map(role => <li key={role} className={`${pill} bg-amber`}>{role}</li>)}
      </ul>
    </div>
    <div className="grid gap-3 sm:gap-4 md:grid-cols-12">
      <Photo id="portrait" label="[ADD MAIN PORTRAIT PHOTO HERE]" className="min-h-[260px] sm:min-h-[350px] md:col-span-7" />
      <div className="grid gap-3 sm:gap-4 md:col-span-5">
        <Card tone="blue">
          <p className={`${display} text-[length:clamp(27px,3vw,43px)]`}>I make things easier to reach.</p>
          <p className="mt-3 max-w-[38ch]">Practical projects and digital tools for knowledge, services and opportunities.</p>
        </Card>
        {([['coral', 'Based in', 'Multan, Punjab, Pakistan'], ['green', 'Now', 'A Level student at BCP']] as const).map(([tone, label, text]) => <Card key={label} tone={tone}><p className={small}>{label}</p><p className={`${cardTitle} mt-2`}>{text}</p></Card>)}
      </div>
    </div>
    <div className="mt-5 flex flex-wrap justify-between gap-x-6 gap-y-2 border-b border-ink pb-5 text-sm font-medium">
      <p>Youth leadership, entrepreneurship, digital innovation and education access</p>
      <p><a className="inline-flex min-h-11 items-center underline underline-offset-4" href="https://youthawarenessnetwork.org">youthawarenessnetwork.org</a> · A record of work, learning and service</p>
    </div>
  </section>
}

export default function App() {
  return <>
    <Navigation />
    <main className={shell}>
      <Hero />

      <Section id="about" title="Access first. Then action." intro="I’m a student from Multan who cares about business, tech and community. No one should be held back by a lack of guidance, resources or digital tools. So I build youth projects and digital products, support local institutions and explore responsible business.">
        <Card tone="blue">
          <p className={small}>My working principle</p>
          <p className={`${display} mt-4 max-w-[29ch] text-[length:clamp(26px,4vw,52px)]`}>Make access easier. Make knowledge useful. Build things people can actually use.</p>
        </Card>
        <div className="grid grid-cols-1 gap-3 min-[360px]:grid-cols-2 sm:gap-4 md:grid-cols-4">
          {([['coral', '2,000+', 'young people reached through YAN'], ['amber', '70+', 'free one-to-one guidance sessions'], ['green', '30+', 'free websites through Digitizing for All'], ['white', '4', 'digital management systems provided']] as const).map(([tone, value, text]) => <Stat key={value} value={value} tone={tone} className="[container-type:inline-size] [&_p:first-child]:text-[length:clamp(32px,28cqi,72px)]">{text}</Stat>)}
        </div>
        <ul className="flex flex-wrap gap-2 py-2">
          {['Youth development and education access', 'Product design and web development', 'Small-business support', 'Community awareness'].map(item => <li key={item} className={pill}>{item}</li>)}
        </ul>
        <Collage id="yan-team" label="[ADD YAN TEAM / COMMUNITY WORK PHOTO COLLAGE HERE]" />
      </Section>

      <Section id="education" title="Strong grades, real practice." intro="Good marks, plus leadership and projects of my own.">
        <div className={grid}>
          <Stat tone="blue" value="95.42%" className="sm:col-span-3 md:col-span-7">Matric 2026 · 1,145 / 1,200<br />9 A+ grades · BISE Multan</Stat>
          <Stat tone="coral" value="100%" className="sm:col-span-3 md:col-span-5">merit scholarship at Beaconhouse College Programme (BCP)</Stat>
          <CopyCard entry={['white', 'A Level student, 2026–2028', 'Business, Economics, Psychology and Urdu']} className={full} />
          <Stat tone="amber" value="97.48%" className={half}>Grade 9 (2025) · 541 / 555<br />2nd Position · PKR 10,000 award from Lakes International Colleges</Stat>
          <CopyCard entry={['green', 'Top 3 since nursery', 'Marks generally above 95%. Honoured with school certificates and two public billboards in Multan.']} className={half} />
        </div>
        <Card>
          <h3 className={`${cardTitle} mb-4`}>School leadership and activities</h3>
          <dl>{[['5 yrs', 'Class Representative in a row'], ['2×', 'Named Best Class Representative'], ['Proctor', 'Helped keep classrooms organised'], ['1st', 'School writing competition, Grade 7'], ['3rd', 'School presentation competition, Grade 7']].map(([value, meaning]) => <div key={value} className="grid grid-cols-[minmax(90px,1fr)_2.5fr] items-center gap-3 border-t border-ink py-3 sm:grid-cols-[160px_1fr]"><dt className={`${cardTitle} text-blue`}>{value}</dt><dd>{meaning}</dd></div>)}</dl>
        </Card>
      </Section>

      <Section id="yan" title="Youth Awareness Network" intro="Founder and President">
        <Card tone="amber">
          <p className={`${display} text-[length:clamp(27px,4.1vw,54px)]`}>“Access is equal, knowledge is free.”</p>
          <p className="mt-4 max-w-[67ch]">I saw talented students and small organisations struggle to find guidance, opportunities and basic digital services. YAN brings help together, especially for people who can’t afford it elsewhere.</p>
        </Card>
        <div className={grid}>{pillars.map(entry => <CopyCard key={entry[1]} entry={entry} className={third} />)}</div>
        <div className={grid}>
          { [['2,000+', 'students and youth reached globally'], ['70+', 'free one-to-one sessions'], ['30+', 'free websites delivered']].map(([value, text]) => <Stat key={value} value={value} className={third}>{text}</Stat>)}
        </div>
        <p className={`${small} py-1`}>Figures come from project records and reach reported by YAN.</p>
        <Photo id="yan-mentorship" label="[ADD YAN SESSIONS & MENTORSHIP PHOTO COLLAGE HERE]" className="min-h-[225px] sm:min-h-[330px]" />
      </Section>

      <Section id="projects" title="Digital ideas that open doors" intro="Platforms and services that make learning and daily work easier.">
        <Card tone="blue">
          <p className={small}>YAN flagship initiative</p>
          <h3 className={`${display} mt-3 text-[length:clamp(32px,5vw,60px)]`}>Digitizing for All</h3>
          <p className="mt-4 max-w-[65ch]">Free digital help for schools, NGOs, clinics, community groups and small businesses that need a professional website or a simpler way to manage work.</p>
          <div className="my-5 grid gap-3 min-[420px]:grid-cols-2 sm:my-7 sm:gap-4">
            <Stat compact tone="paper" value="30+">free websites</Stat>
            <Stat compact tone="amber" value="4">management systems</Stat>
          </div>
          <p>We study the need, design and build, then help you take over.</p>
        </Card>
        <div className={grid}>
          <CopyCard className={half} entry={['coral', 'SDG Explorer', 'An open learning platform on all 17 UN Sustainable Development Goals, their targets and activities. Has quizzes and progress tracking. No account needed.']} />
          <CopyCard className={half} entry={['green', 'Ready To Apply', 'Practice college and financial-aid applications. Includes practice forms and PDF downloads. Progress saves on your device, so go at your own pace.']} />
          <CopyCard className={full} entry={['white', 'How I design', 'Keep it simple, usable and open to all. I don’t add tech for its own sake. I learn what people need and build something they can keep using.']} />
        </div>
      </Section>

      <Section id="ventures" title="Ventures built on real needs" intro="Business has taught me about products, customers, online selling and fair business models.">
        <Card tone="coral">
          <p className={small}>Founder · Digital commerce</p>
          <h3 className={`${display} mt-3 text-[length:clamp(32px,5vw,60px)]`}>Ahmad Mart</h3>
          <p className="mt-4 max-w-[65ch]">A zero-commission online marketplace in Pakistan. Small and independent sellers reach online customers with no commissions and no listing fees.</p>
          <div className="my-5 grid gap-3 sm:my-7 sm:grid-cols-2 sm:gap-4 md:grid-cols-3">
            {[['11', 'sellers in the first 2.5 months'], ['PKR 585K', 'catalogue value, early period'], ['0', 'commission']].map(([value, text]) => <Stat key={value} compact tone="paper" value={value}>{text}</Stat>)}
          </div>
          <p className={small}>Catalogue value is not the same as sales revenue.</p>
        </Card>
        <Card tone="ink">
          <p className={small}>In development</p>
          <h3 className={`${display} mt-3 text-[length:clamp(32px,5vw,60px)]`}>Credento</h3>
          <p className="mt-4 max-w-[67ch]">For students around 12–18 to show skills, interests, real experiences and community projects beyond grades, and to find teammates and opportunities.</p>
          <div className="mt-5 grid gap-3 sm:mt-7 sm:grid-cols-2 sm:gap-4">
            {ventures.map(entry => <CopyCard key={entry[1]} entry={entry} heading="h4" />)}
          </div>
        </Card>
      </Section>

      <Section id="tools" title="Tools people can use" intro="Web design, UI/UX and product thinking that help people find information and manage work.">
        <h3 className={`${cardTitle} mb-1`}>Four management systems</h3>
        <div className="grid gap-3 sm:grid-cols-2 sm:gap-4 md:grid-cols-4">
          {systems.map((entry, index) => <CopyCard key={entry[1]} entry={entry} heading="h4" icon={['shop', 'document', 'calendar', 'entry'][index]} />)}
        </div>
        <CopyCard entry={['ink', 'Trackify', 'A budgeting and expense app concept to organise money and track spending, with an AI chat feature.']} />
        <div className={grid}>
          <Stat value="3.5+" className="sm:col-span-2 md:col-span-4">years of design practice</Stat>
          <CopyCard entry={['white', 'UI/UX and website design', 'Interfaces, website layouts, visual communication and simple management software for organisations and businesses.']} className="sm:col-span-4 md:col-span-8" />
        </div>
        <CopyCard entry={['paper', 'Given freely', 'These systems help organisations that may not have the budget to pay for them.']} />
      </Section>

      <Section id="experience" title="Ideas into finished work">
        <ol className="ml-2 grid gap-3 border-l border-ink pl-5 sm:ml-4 sm:gap-4 sm:pl-9">
          {timeline.map(([tone, label, title, org, text]) => <li key={title} className="relative">
            <span aria-hidden="true" className={`absolute top-8 -left-[29px] size-4 rounded-full border border-ink sm:-left-[45px] ${colours[tone]}`} />
            <Card>
              <p className={`${pill} ${colours[tone]}`}>{label}</p>
              <h3 className={`${cardTitle} mt-4`}>{title}</h3>
              <p className="mt-2 font-semibold">{org}</p>
              <p className="mt-2 max-w-[76ch]">{text}</p>
            </Card>
          </li>)}
        </ol>
        <Collage id="lincoln-corner" label="[ADD LINCOLN CORNER & FUEL THE FUTURE EVENT PHOTO COLLAGE HERE]" tilted />
      </Section>

      <Section id="awards" title="Awards and recognition">
        <Card tone="blue" className="flex flex-col gap-5 sm:flex-row sm:gap-8">
          <span className="grid size-16 shrink-0 place-items-center rounded-full bg-amber text-ink sm:size-20"><Icon name="trophy" className="size-9 sm:size-11" /></span>
          <div>
            <h3 className={`${display} text-[length:clamp(30px,4.4vw,54px)]`}>Top 100 Emerging Innovator Awards</h3>
            <p className="mt-3 font-semibold">International recognition, 2027 · Horn Entrepreneurship, University of Delaware.</p>
            <p className="mt-3 max-w-[72ch]">The cohort represents applicants from 29 countries and 28 U.S. states. Invited to the Limitless World Summit in Delaware, scheduled for April 29–30, 2027.</p>
          </div>
        </Card>
        <div className="grid gap-3 sm:grid-cols-2 sm:gap-4 md:grid-cols-4">{awards.map(entry => <CopyCard entry={entry} key={entry[1]} />)}</div>
      </Section>

      <Section id="learning" title="Learning across borders" intro="Programmes that built my communication, teamwork and world view.">
        <div className={grid}>{learning.map(entry => <CopyCard key={entry[1]} entry={entry} className={half} />)}</div>
        <Card><p className="max-w-[65ch] font-semibold">I gained confidence, a wider view of youth challenges, and better teamwork with people unlike me.</p></Card>
        <Collage id="exchange" label="[ADD EXCHANGE & SUMMIT PHOTO COLLAGE HERE]" />
      </Section>

      <Section id="service" title="Service with my skills" intro="I help with what I can do, and keep learning from the people I work with.">
        <div className={grid}>{service.map(entry => <CopyCard key={entry[1]} entry={entry} className={third} />)}</div>
        <Collage id="volunteering" label="[ADD VOLUNTEERING & FIELD WORK PHOTO COLLAGE HERE]" />
      </Section>

      <Section id="writing" title="Words of Ahmad" intro="Author and creator. I write research-based booklets that explain social, economic and regional issues in clear language for young readers.">
        <div className="grid gap-3 min-[400px]:grid-cols-2 sm:gap-4 md:grid-cols-4">
          {books.map(([tone, title, text]) => <article key={title} className={`flex min-w-0 flex-col justify-end border-l-[12px] border-ink p-5 sm:p-7 ${radius} ${colours[tone]} min-h-56 min-[500px]:aspect-[3/4] motion-safe:transition-transform motion-safe:hover:-translate-y-1`}>
            <h3 className={cardTitle}>{title}</h3><p className="mt-3">{text}</p>
          </article>)}
        </div>
        <CopyCard entry={['white', 'Why I write', 'Writing helps me slow down, research, see other views and explain things simply. Awareness is part of access: people choose better when information is clear and available.']} />
      </Section>

      <Section id="skills" title="Skills and what’s next">
        <div className="border-b border-ink">
          {skills.map(([tone, label, items]) => <div key={label} className="grid gap-3 border-t border-ink py-4 sm:grid-cols-[180px_1fr] sm:items-start md:grid-cols-[225px_1fr]">
            <h3 className={`${pill} ${colours[tone]} w-fit`}>{label}</h3>
            <ul className="flex flex-wrap gap-2">{items.map(item => <li className={pill} key={item}>{item}</li>)}</ul>
          </div>)}
        </div>
        <Card>
          <h3 className={cardTitle}>Certifications and training</h3>
          <ul className="mt-4 grid gap-x-8 gap-y-3 sm:grid-cols-2">
            {certifications.map(item => <li key={item} className="flex items-start gap-2.5"><Icon name="check" className="mt-0.5" />{item}</li>)}
          </ul>
        </Card>
        <p className="py-1"><strong className="font-semibold">Current interests:</strong> responsible digital commerce, practical AI tools, technology for education access.</p>
      </Section>

      <section id="contact" aria-labelledby="contact-title" tabIndex={-1} className="mt-14 sm:mt-20 lg:mt-28">
        <Card tone="ink" className="py-9 sm:p-12 lg:p-16">
          <h2 id="contact-title" className={`${display} text-[length:clamp(36px,5vw,64px)]`}>Let’s open more doors.</h2>
          <p className="mt-4 max-w-[63ch]">I want to keep building lasting ventures and digital tools that widen access to education, services and economic opportunity.</p>
          <div className="mt-6 flex flex-wrap gap-3 sm:mt-8">
            {['youthawarenessnetwork.org', 'ahmadmart.store'].map(domain => <a key={domain} href={`https://${domain}`} className={`${pill} min-h-11 gap-2 bg-amber text-ink hover:bg-white focus-visible:outline-white`}><span className="min-w-0 break-all">{domain}</span><Icon name="arrow" className="size-4" /></a>)}
          </div>
        </Card>
      </section>
    </main>
    <footer className={`${shell} mt-6 border-t border-ink py-6 ${small}`}>Muhammad Ahmad Raza · Portfolio · December 2026</footer>
  </>
}
