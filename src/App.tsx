import { useState, useEffect } from 'react'
import luxeLogo from './assets/luxe-logo-banner.jpg'
import './App.css'

type Page = 'home' | 'services' | 'aftercare' | 'booking' | 'reviews'

const services = [
{ name: 'Express Tan', price: '£30', description: 'A personalised express tanning treatment.' },
{ name: 'Original Tan', price: '£25', description: 'Our classic professional spray tan.' },
{ name: 'Under 16 Express', price: '£20', description: 'Express tanning treatment.' },
{ name: 'Under 16 Original', price: '£15', description: 'Original tanning treatment.' },
{ name: 'Bring a Friend', price: '£20 each', description: 'Original tan when booking together.' },
]

function App() {
const [page, setPage] = useState<Page>('home')
const [menuOpen, setMenuOpen] = useState(false)

useEffect(() => {
const iframe = document.getElementById(
'sleeksuite-form-luxe-spray-tanning-glasgow-aec09bec'
) as HTMLIFrameElement | null

if (!iframe) return

const expectedOrigin = new URL(iframe.src).origin

const handleMessage = (event: MessageEvent) => {
if (event.origin !== expectedOrigin) return
if (event.source !== iframe.contentWindow) return

const data = event.data

if (
data &&
data.type === 'sleeksuite:resize' &&
Number.isFinite(data.height)
) {
const newHeight = Math.max(300, Math.min(data.height, 10000))

iframe.style.height = `${newHeight}px`
iframe.setAttribute('height', String(newHeight))
}
}

window.addEventListener('message', handleMessage)

return () => {
window.removeEventListener('message', handleMessage)
}
}, [])

const navigate = (nextPage: Page) => {
setPage(nextPage)
setMenuOpen(false)
window.scrollTo({ top: 0, behavior: 'smooth' })
}

const navItems: { label: string; page: Page }[] = [
{ label: 'Home', page: 'home' },
{ label: 'Services & Prices', page: 'services' },
{ label: 'Prep & Aftercare', page: 'aftercare' },
{ label: 'Reviews', page: 'reviews' },
]

return (
<div className="website">
<div className="announcement">
LUXURY SPRAY TANNING · GLASGOW · G82
</div>

<header className="header">
<button className="brand" onClick={() => navigate('home')}>
<span className="brand-name">LUXE</span>
<span className="brand-subtitle">SPRAY TANNING GLASGOW</span>
</button>

<button
className="menu-toggle"
onClick={() => setMenuOpen(!menuOpen)}
aria-label="Toggle navigation"
aria-expanded={menuOpen}
>
{menuOpen ? '✕' : '☰'}
</button>

<nav className={menuOpen ? 'navigation open' : 'navigation'}>
{navItems.map((item) => (
<button
key={item.page}
className={page === item.page ? 'nav-link active' : 'nav-link'}
onClick={() => navigate(item.page)}
>
{item.label}
</button>
))}

<button className="nav-book" onClick={() => navigate('booking')}>
BOOK NOW
</button>
</nav>
</header>

<main>
{page === 'home' && (
<>
<section className="hero">
<div className="hero-copy">
<span className="eyebrow">THE LUXE EXPERIENCE</span>

<h1>
Your Glow.
<br />
<em>Your Way.</em>
</h1>

<div className="hero-divider">
<span />
✦
<span />
</div>

<p>
Luxury spray tanning, tailored to you.
<br />
Professional treatments. Beautiful results.
</p>

<button
className="gold-button"
onClick={() => navigate('booking')}
>
BOOK YOUR TAN <span>→</span>
</button>

<div className="hero-location">
<span>10+ YEARS EXPERIENCE</span>
<span>GLASGOW · G82</span>
</div>
</div>

<div className="hero-art">
<img
src={luxeLogo}
alt="Luxe Spray Tanning Glasgow gold logo on a zebra-print background"
/>
<span className="hero-art-caption">
LUXURY · CONFIDENCE · GLOW
</span>
</div>
</section>

<section className="intro section-padding">
<span className="eyebrow">WELCOME TO LUXE</span>
<h2>
A little luxury.
<br />
<em>A lot of glow.</em>
</h2>
<p>
Welcome to Luxe Spray Tanning Glasgow, where professional
tanning meets a personalised experience. With over 10 years
of industry experience, Dion is dedicated to helping you
achieve your perfect glow.
</p>
<button
className="text-link"
onClick={() => navigate('services')}
>
DISCOVER OUR SERVICES →
</button>
</section>

<section className="services-preview section-padding">
<span className="eyebrow">THE MENU</span>
<h2>
Find your <em>perfect tan.</em>
</h2>

<div className="service-grid">
{services.slice(0, 2).map((service) => (
<article className="service-card" key={service.name}>
<span className="service-name">{service.name}</span>
<span className="service-price">{service.price}</span>
<p>{service.description}</p>
</article>
))}
</div>

<button
className="dark-button"
onClick={() => navigate('services')}
>
VIEW FULL PRICE LIST →
</button>
</section>

<section className="experience section-padding">
<span className="eyebrow">WHY LUXE?</span>
<h2>
Expertise in every <em>detail.</em>
</h2>
<p>
Over a decade of experience, professional treatments
and a personalised approach to your tanning experience.
</p>

<div className="experience-points">
<div>01 <span>10+ YEARS EXPERIENCE</span></div>
<div>02 <span>PERSONALISED TREATMENTS</span></div>
<div>03 <span>PRIVATE TANNING SUITE</span></div>
</div>
</section>

<section className="review-preview section-padding">
<span className="eyebrow">THE LUXE COMMUNITY</span>
<h2>
Loved by our <em>clients.</em>
</h2>
<p>
Discover what our customers have to say about their Luxe experience.
</p>
<button
className="text-link"
onClick={() => navigate('reviews')}
>
READ OUR REVIEWS →
</button>
</section>
</>
)}

{page === 'services' && (
<section className="page-section">
<span className="eyebrow">THE LUXE MENU</span>
<h1>Services & <em>Prices.</em></h1>

<p className="page-intro">
Find your perfect treatment and discover our range of
professional spray tanning services.
</p>

<div className="price-list">
{services.map((service) => (
<article className="price-item" key={service.name}>
<div>
<h3>{service.name}</h3>
<p>{service.description}</p>
</div>
<strong>{service.price}</strong>
</article>
))}
</div>

<div className="extras">
<span className="eyebrow">THE FINISHING TOUCHES</span>
<h2>Little <em>extras.</em></h2>

<div className="price-item">
<h3>Double Layer Add-on</h3>
<strong>£10</strong>
</div>

<div className="price-item">
<h3>Shimmer Setting Powder</h3>
<strong>£5</strong>
</div>
</div>

<button
className="gold-button"
onClick={() => navigate('booking')}
>
ENQUIRE ABOUT AN APPOINTMENT →
</button>
</section>
)}

{page === 'aftercare' && (
<section className="page-section">
<span className="eyebrow">YOUR LUXE TAN GUIDE</span>
<h1>Prep & <em>Aftercare.</em></h1>

<p className="page-intro">
A little preparation goes a long way. Follow our guidance
to help you get the most from your spray tan.
</p>

<div className="care-block">
<span className="eyebrow">01 · BEFORE YOUR APPOINTMENT</span>
<h2>Preparation.</h2>
<ul>
<li>Exfoliate your skin before your appointment.</li>
<li>Shave or wax in advance rather than immediately before tanning.</li>
<li>Arrive with clean skin, free from moisturiser and oils.</li>
<li>Avoid deodorant, perfume and makeup before your treatment.</li>
<li>Wear loose, dark clothing to your appointment.</li>
</ul>
</div>

<div className="care-block">
<span className="eyebrow">02 · AFTER YOUR APPOINTMENT</span>
<h2>Aftercare.</h2>
<ul>
<li>Follow the rinse time recommended for your specific tan.</li>
<li>Avoid sweating or getting your tan wet before your first rinse.</li>
<li>Pat your skin dry rather than rubbing with a towel.</li>
<li>Moisturise regularly to help maintain your tan.</li>
<li>Avoid exfoliating until you are ready for your tan to fade.</li>
</ul>
</div>

<p className="care-note">
Please follow the personalised instructions provided by Dion
during your appointment. Product-specific timings may vary.
</p>

<button
className="gold-button"
onClick={() => navigate('booking')}
>
BOOK YOUR TAN →
</button>
</section>
)}

{page === 'booking' && (
<section className="page-section booking-section">
<span className="eyebrow">YOUR LUXE EXPERIENCE STARTS HERE</span>
<h1>Let's get you <em>glowing.</em></h1>

<p className="page-intro">
Ready for your next glow? Send us an appointment enquiry
and we'll be in touch.
</p>

<div className="booking-form">
<iframe
id="sleeksuite-form-luxe-spray-tanning-glasgow-aec09bec"
src="https://bck-lead-system.vercel.app/form/luxe-spray-tanning-glasgow-aec09bec"
width="100%"
height="600"
style={{
border: 0,
display: 'block',
width: '100%',
height: '600px',
}}
loading="lazy"
title="Customer enquiry form"
/>
</div>
</section>
)}

{page === 'reviews' && (
<section className="page-section">
<span className="eyebrow">KIND WORDS</span>
<h1>The Luxe <em>community.</em></h1>

<p className="page-intro">
Your experience means everything to us.
Discover feedback from our lovely customers.
</p>

<div className="booking-placeholder">
<h2>Customer reviews.</h2>
<p>
Our Facebook customer recommendations will be displayed here.
</p>
<span className="placeholder-label">
FACEBOOK REVIEWS INTEGRATION COMING SOON
</span>
</div>
</section>
)}
</main>

<footer className="footer">
<div className="footer-brand">
<span className="brand-name">LUXE</span>
<span className="brand-subtitle">SPRAY TANNING GLASGOW</span>
</div>

<p>Luxury spray tanning in Glasgow.</p>

<button
className="gold-button"
onClick={() => navigate('booking')}
>
MAKE AN ENQUIRY →
</button>

<div className="footer-bottom">
<span>© {new Date().getFullYear()} Luxe Spray Tanning Glasgow</span>
<span>G82 · GLASGOW</span>
</div>
</footer>
</div>
)
}

export default App
