import './metals.css';

export const metadata = {
  title: 'Alias Metals | Industrial Recycling & Bulk Clearance',
  description: 'Bulk scrap purchasing, factory liquidation and commercial space clearance in Bengaluru.'
};

const services = [
  ['01','Business shutdown clearance','Closing or relocating? We assess unwanted assets and coordinate their purchase and removal.'],
  ['02','Factory liquidation','Surplus machinery, equipment, metal stock and recoverable industrial materials.'],
  ['03','Warehouse clearance','Old inventory, storage racks, packaging and mixed materials.'],
  ['04','Office clearance','Workstations, furniture, cabinets and reusable commercial assets.'],
  ['05','Bulk scrap purchasing','Copper, aluminium, brass, steel, iron and mixed metal lots.'],
  ['06','Asset removal','Coordinated loading, collection and transport for the agreed clearance scope.']
];
const contactEmail = 'support@aliasdata.in';
const contactPhone = '+91 8431111867';
const phoneHref = 'tel:+918431111867';
const whatsappHref = 'https://wa.me/918431111867?text=' + encodeURIComponent('Hello Alias Metals, I would like a quote for bulk scrap or commercial space clearance.');
const contactPerson = 'Mohammed Mudassir Pasha S';
const website = 'https://nexusalias.com';
const materials = ['Copper','Aluminium','Iron & steel','Brass','Stainless steel','Motors','Machinery','Furniture','Mixed scrap'];
const steps = ['Share your requirements','Arrange a site inspection','Receive a bulk purchase offer','Coordinate removal','Complete site handover'];

export default function Home() {
  return <main className="metals">
    <header className="metal-nav" id="top">
      <a className="metal-logo" href="#top">ALIAS<span>.</span> METALS<small>INDUSTRIAL RECYCLING</small></a>
      <nav><a href="#services">Services</a><a href="#materials">Materials</a><a href="#process">How it works</a><a href="#contact">Contact</a></nav>
      <a className="metal-button nav-cta" href={whatsappHref} target="_blank" rel="noopener noreferrer">WhatsApp for a quote ↗</a>
    </header>
    <section className="metal-hero">
      <div className="hero-copy"><p className="metal-eyebrow">BENGALURU · INDUSTRIAL RECYCLING & BULK PURCHASING</p><h1>We buy in bulk.<br/>We clear it <em>all.</em></h1><p>Shutting down, relocating or clearing your commercial space? We purchase unwanted assets, machinery and scrap in bulk — helping you recover value and reclaim your space.</p><div className="hero-actions"><a className="metal-button" href="#contact">Request a site visit ↗</a><a className="metal-outline" href="#services">Explore services</a></div></div>
      <div className="hero-art" aria-hidden="true"><div className="art-grid"/><span className="art-word">RECOVER<br/>RECLAIM.</span><div className="art-ring ring-one"/><div className="art-ring ring-two"/><div className="art-ring ring-three"/><span className="art-index">01 / INDUSTRIAL RECOVERY</span><span className="art-index art-bottom">BENGALURU, INDIA — B2B</span></div>
    </section>
    <div className="metal-strip"><span><b>B2B</b> Commercial focused</span><span><b>Bulk</b> Asset purchasing</span><span><b>End-to-end</b> Clearance coordination</span></div>
    <section className="metal-section" id="services"><p className="metal-eyebrow">01 / WHAT WE DO</p><h2>One buyer.<br/><em>Multiple materials.</em></h2><div className="service-grid">{services.map(([n,t,d])=><article key={n}><span>{n}</span><h3>{t}</h3><p>{d}</p></article>)}</div></section>
    <section className="metal-section closure"><div><p className="metal-eyebrow">02 / COMPANY SHUTDOWN & RELOCATION</p><h2>Closing your business?<br/><em>Turn unwanted assets into value.</em></h2><p>From a warehouse full of surplus stock to an entire facility that needs clearing, we can assess your requirements and make an offer.</p><a className="metal-button" href="#contact">Request a clearance assessment ↗</a></div><div className="closure-list">{['Company closures','Factory shutdowns','Warehouse liquidation','Office relocation','Lease-end clearance','Industrial surplus disposal'].map(x=><div key={x}>↗ {x}</div>)}</div></section>
    <section className="metal-section" id="materials"><p className="metal-eyebrow">03 / WHAT WE BUY</p><h2>Materials & <em>assets.</em></h2><div className="materials-grid">{materials.map((x,i)=><div key={x}><span>0{i+1}</span><h3>{x}</h3></div>)}</div><p className="metal-note">Purchases are subject to inspection, ownership verification and applicable handling requirements. Contact us for other bulk lots.</p></section>
    <section className="metal-section process" id="process"><p className="metal-eyebrow">04 / SIMPLE BY DESIGN</p><h2>From shutdown to<br/><em>clean slate.</em></h2><ol>{steps.map((s,i)=><li key={s}><span>0{i+1}</span>{s}</li>)}</ol></section>
      <section id="contact" className="metal-section alias-contact-v3">
      <div className="alias-contact-panel">
        <p className="alias-contact-kicker">05 / START A CONVERSATION</p>
        <h2>Let's clear the way.</h2>
        <p className="alias-contact-lead">Tell us what you have, where it's located and when you need the space cleared.</p>
        <div className="alias-contact-info">
          <div><span>CONTACT PERSON</span><strong>{contactPerson}</strong></div>
          <div><span>PHONE / WHATSAPP</span><a href={phoneHref}>{contactPhone}</a></div>
          <div><span>EMAIL</span><a href={`mailto:${contactEmail}`}>{contactEmail}</a></div>
          <div><span>LOCATION</span><span className="alias-contact-value">Bangalore, Karnataka, India</span></div>
          <div><span>WORKING HOURS</span><span className="alias-contact-value">24 Hours</span></div>
        </div>
        <div className="alias-contact-buttons">
          <a className="alias-contact-wa" href={whatsappHref} target="_blank" rel="noopener noreferrer">WhatsApp for a quote ↗</a>
          <a className="alias-contact-secondary" href={phoneHref}>Call Now</a>
          <a className="alias-contact-secondary" href={`mailto:${contactEmail}`}>Email Us</a>
        </div>
      </div>
    </section>
    <footer className="metal-footer"><a className="metal-logo" href="#top">ALIAS<span>.</span> METALS</a><span>Industrial recycling · Bengaluru, India</span><div className="metal-footer-contact"><a href={phoneHref}>{contactPhone}</a><a href={`mailto:${contactEmail}`}>{contactEmail}</a><a href={website}>{website}</a><span>24 hours</span></div><a href="#top">Back to top ↑</a></footer>
    <a className="metal-whatsapp-float" href={whatsappHref} target="_blank" rel="noopener noreferrer" aria-label="Contact Alias Metals on WhatsApp"><svg width="23" height="23" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18a8 8 0 0 1-4.1-1.1l-.3-.2-2.9.8.8-2.8-.2-.3A8 8 0 1 1 12 20Zm4.4-6c-.2-.1-1.2-.6-1.4-.7-.2-.1-.3-.1-.5.1l-.6.7c-.1.2-.3.2-.5.1-1.3-.6-2.3-1.5-3-2.7-.1-.2 0-.3.1-.4l.4-.5c.1-.1.1-.3 0-.4l-.6-1.5c-.1-.4-.3-.4-.5-.4h-.4c-.2 0-.4.1-.6.3-.6.6-.8 1.3-.6 2 .3 1.1 1 2.2 1.8 3.1 1.1 1.3 2.6 2.2 4.2 2.6.6.1 1.3 0 1.8-.3.4-.2.7-.6.8-1.1.1-.3.1-.6 0-.8-.1-.1-.3-.2-.5-.3Z"/></svg><span>WhatsApp</span></a>
  </main>;
}
import './metals.css';

export const metadata = {
  title: 'Alias Metals | Industrial Recycling & Bulk Clearance',
  description: 'Bulk scrap purchasing, factory liquidation and commercial space clearance in Bengaluru.'
};

const services = [
  ['01','Business shutdown clearance','Closing or relocating? We assess unwanted assets and coordinate their purchase and removal.'],
  ['02','Factory liquidation','Surplus machinery, equipment, metal stock and recoverable industrial materials.'],
  ['03','Warehouse clearance','Old inventory, storage racks, packaging and mixed materials.'],
  ['04','Office clearance','Workstations, furniture, cabinets and reusable commercial assets.'],
  ['05','Bulk scrap purchasing','Copper, aluminium, brass, steel, iron and mixed metal lots.'],
  ['06','Asset removal','Coordinated loading, collection and transport for the agreed clearance scope.']
];
const contactEmail = 'support@aliasdata.in';
const contactPhone = '+91 8431111867';
const phoneHref = 'tel:+918431111867';
const whatsappHref = 'https://wa.me/918431111867?text=' + encodeURIComponent('Hello Alias Metals, I would like a quote for bulk scrap or commercial space clearance.');
const contactPerson = 'Mohammed Mudassir Pasha S';
const website = 'https://nexusalias.com';
const materials = ['Copper','Aluminium','Iron & steel','Brass','Stainless steel','Motors','Machinery','Furniture','Mixed scrap'];
const steps = ['Share your requirements','Arrange a site inspection','Receive a bulk purchase offer','Coordinate removal','Complete site handover'];

export default function Home() {
  return <main className="metals">
    <header className="metal-nav" id="top">
      <a className="metal-logo" href="#top">ALIAS<span>.</span> METALS<small>INDUSTRIAL RECYCLING</small></a>
      <nav><a href="#services">Services</a><a href="#materials">Materials</a><a href="#process">How it works</a><a href="#contact">Contact</a></nav>
      <a className="metal-button nav-cta" href={whatsappHref} target="_blank" rel="noopener noreferrer">WhatsApp for a quote ↗</a>
    </header>
    <section className="metal-hero">
      <div className="hero-copy"><p className="metal-eyebrow">BENGALURU · INDUSTRIAL RECYCLING & BULK PURCHASING</p><h1>We buy in bulk.<br/>We clear it <em>all.</em></h1><p>Shutting down, relocating or clearing your commercial space? We purchase unwanted assets, machinery and scrap in bulk — helping you recover value and reclaim your space.</p><div className="hero-actions"><a className="metal-button" href="#contact">Request a site visit ↗</a><a className="metal-outline" href="#services">Explore services</a></div></div>
      <div className="hero-art" aria-hidden="true"><div className="art-grid"/><span className="art-word">RECOVER<br/>RECLAIM.</span><div className="art-ring ring-one"/><div className="art-ring ring-two"/><div className="art-ring ring-three"/><span className="art-index">01 / INDUSTRIAL RECOVERY</span><span className="art-index art-bottom">BENGALURU, INDIA — B2B</span></div>
    </section>
    <div className="metal-strip"><span><b>B2B</b> Commercial focused</span><span><b>Bulk</b> Asset purchasing</span><span><b>End-to-end</b> Clearance coordination</span></div>
    <section className="metal-section" id="services"><p className="metal-eyebrow">01 / WHAT WE DO</p><h2>One buyer.<br/><em>Multiple materials.</em></h2><div className="service-grid">{services.map(([n,t,d])=><article key={n}><span>{n}</span><h3>{t}</h3><p>{d}</p></article>)}</div></section>
    <section className="metal-section closure"><div><p className="metal-eyebrow">02 / COMPANY SHUTDOWN & RELOCATION</p><h2>Closing your business?<br/><em>Turn unwanted assets into value.</em></h2><p>From a warehouse full of surplus stock to an entire facility that needs clearing, we can assess your requirements and make an offer.</p><a className="metal-button" href="#contact">Request a clearance assessment ↗</a></div><div className="closure-list">{['Company closures','Factory shutdowns','Warehouse liquidation','Office relocation','Lease-end clearance','Industrial surplus disposal'].map(x=><div key={x}>↗ {x}</div>)}</div></section>
    <section className="metal-section" id="materials"><p className="metal-eyebrow">03 / WHAT WE BUY</p><h2>Materials & <em>assets.</em></h2><div className="materials-grid">{materials.map((x,i)=><div key={x}><span>0{i+1}</span><h3>{x}</h3></div>)}</div><p className="metal-note">Purchases are subject to inspection, ownership verification and applicable handling requirements. Contact us for other bulk lots.</p></section>
    <section className="metal-section process" id="process"><p className="metal-eyebrow">04 / SIMPLE BY DESIGN</p><h2>From shutdown to<br/><em>clean slate.</em></h2><ol>{steps.map((s,i)=><li key={s}><span>0{i+1}</span>{s}</li>)}</ol></section>
      <section className="metal-section contact metal-contact-reference" id="contact">
      <div className="metal-contact-card">

        <p className="metal-eyebrow">
          05 / START A CONVERSATION
        </p>

        <h2>Let's clear the way.</h2>

        <p className="metal-contact-intro">
          Tell us what you have, where it's located and when you need the space cleared.
        </p>

        <div className="metal-contact-details">

          <span>
            <b>CONTACT PERSON</b>
            <strong>{contactPerson}</strong>
          </span>

          <span>
            <b>PHONE / WHATSAPP</b>
            <strong>{contactPhone}</strong>
          </span>

          <span>
            <b>EMAIL</b>
            <strong>{contactEmail}</strong>
          </span>

          <span>
            <b>LOCATION</b>
            Bangalore, Karnataka, India
          </span>

          <span>
            <b>WORKING HOURS</b>
            24 Hours
          </span>

        </div>

        <div className="metal-contact-actions">

          <a
            className="metal-contact-whatsapp"
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp for a quote ↗
          </a>

          <a
            className="metal-outline"
            href={phoneHref}
          >
            Call Now
          </a>

          <a
            className="metal-outline"
            href={`mailto:${contactEmail}`}
          >
            Email Us
          </a>

        </div>

      </div>
    </section>
    <footer className="metal-footer"><a className="metal-logo" href="#top">ALIAS<span>.</span> METALS</a><span>Industrial recycling · Bengaluru, India</span><div className="metal-footer-contact"><a href={phoneHref}>{contactPhone}</a><a href={`mailto:${contactEmail}`}>{contactEmail}</a><a href={website}>{website}</a><span>24 hours</span></div><a href="#top">Back to top ↑</a></footer>
    <a className="metal-whatsapp-float" href={whatsappHref} target="_blank" rel="noopener noreferrer" aria-label="Contact Alias Metals on WhatsApp"><svg width="23" height="23" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18a8 8 0 0 1-4.1-1.1l-.3-.2-2.9.8.8-2.8-.2-.3A8 8 0 1 1 12 20Zm4.4-6c-.2-.1-1.2-.6-1.4-.7-.2-.1-.3-.1-.5.1l-.6.7c-.1.2-.3.2-.5.1-1.3-.6-2.3-1.5-3-2.7-.1-.2 0-.3.1-.4l.4-.5c.1-.1.1-.3 0-.4l-.6-1.5c-.1-.4-.3-.4-.5-.4h-.4c-.2 0-.4.1-.6.3-.6.6-.8 1.3-.6 2 .3 1.1 1 2.2 1.8 3.1 1.1 1.3 2.6 2.2 4.2 2.6.6.1 1.3 0 1.8-.3.4-.2.7-.6.8-1.1.1-.3.1-.6 0-.8-.1-.1-.3-.2-.5-.3Z"/></svg><span>WhatsApp</span></a>
  </main>;
}
