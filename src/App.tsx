import { useEffect, useRef, useState, type ReactNode } from 'react';

const images = {
  logo: 'https://sofiatest.nyc3.digitaloceanspaces.com/proto-ntxba/ntxba-logo-transparent.png',
  hero: 'https://sofiatest.nyc3.digitaloceanspaces.com/proto-ntxba/forgePic.jpg',
  membership: 'https://sofiatest.nyc3.digitaloceanspaces.com/proto-ntxba/hammerAndAnvilPic.jpg',
  shop: 'https://sofiatest.nyc3.digitaloceanspaces.com/proto-ntxba/GabysShop.jpeg',
  abana: 'https://sofiatest.nyc3.digitaloceanspaces.com/proto-ntxba/ABANALogo.png',
  bylaws: 'https://sofiatest.nyc3.digitaloceanspaces.com/proto-ntxba/NTxBA%20Bylaws%202026.pdf',
};

const zeffy = {
  membership: 'https://www.zeffy.com/en-US/ticketing/prototype-ntxbas-memberships',
  donation: 'https://www.zeffy.com/en-US/donation-form/keep-the-forges-burning',
  merchandise: 'https://www.zeffy.com/en-US/ticketing/prototype-ntxbas-shop',
};

const eventImages = [images.hero, images.membership, images.shop, images.hero];
const newsStories = [
  { title: 'December member meeting', date: 'December 2026', image: images.hero },
  { title: 'November forge day', date: 'November 2026', image: images.membership },
  { title: 'October blacksmithing demonstration', date: 'October 2026', image: images.shop },
  { title: 'September community gathering', date: 'September 2026', image: images.hero },
];

function getUpcomingMeetingDates(count: number, now = new Date()) {
  const dates: Date[] = [];
  const month = new Date(now.getFullYear(), now.getMonth(), 1);
  while (dates.length < count) {
    const firstSaturday = new Date(month.getFullYear(), month.getMonth(), 1);
    firstSaturday.setDate(1 + ((6 - firstSaturday.getDay() + 7) % 7));
    const secondSaturday = new Date(firstSaturday);
    secondSaturday.setDate(firstSaturday.getDate() + 7);
    if (secondSaturday > now) dates.push(secondSaturday);
    month.setMonth(month.getMonth() + 1);
  }
  return dates;
}

function formatLocalDateValue(date: Date) {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
}

const officers = [
  { role: 'President', name: 'Tony Sexton', term: '2026–2028', email: 'President@ntxba.org' },
  { role: 'Vice President', name: 'Rick Daignault', term: '2025–2027', email: 'VicePresident@ntxba.org' },
  { role: 'Secretary', name: 'James Maddux', term: '02/2025–02/2027', email: 'Secretary@ntxba.org' },
  { role: 'Treasurer', name: 'Krista Sexton', term: '02/2025–02/2027', email: 'Treasurer@ntxba.org' },
  { role: 'Communications / News', name: 'Nick Brown', term: '2026–2028', email: 'News@ntxba.org' },
  { role: 'Board Member 1', name: 'Fred Cole', term: '2026–2028', email: 'boardmember1@ntxba.org' },
  { role: 'Board Member 2', name: 'Nonette Barnes', term: '02/2025–02/2027', email: 'boardmember2@ntxba.org' },
  { role: 'Board Member 3', name: 'Chip Pratt', term: '02/2025–02/2027', email: 'boardmember3@ntxba.org' },
  { role: 'Board Member 4', name: 'Brodie Hendrickson', term: '2025–2027', email: 'boardmember4@ntxba.org' },
];

function Arrow({ direction = 'right' }: { direction?: 'left' | 'right' | 'down' }) {
  return (
    <svg className={`arrow arrow-${direction}`} width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 12h15M13 5l7 7-7 7" stroke="currentColor" strokeWidth="1.7" />
    </svg>
  );
}

function ForgePanel({ children }: { children: ReactNode }) {
  const panel = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [tabVisible, setTabVisible] = useState(() => !document.hidden);

  useEffect(() => {
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    const onMotion = () => setReduced(media.matches);
    const onVisibility = () => setTabVisible(!document.hidden);
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    if (panel.current) observer.observe(panel.current);
    media.addEventListener('change', onMotion);
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      observer.disconnect();
      media.removeEventListener('change', onMotion);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return (
    <div className="forge-area" ref={panel}>
      {visible && tabVisible && !paused && !reduced && (
        <iframe className="forge-frame" src="/forge_background.html" title="Decorative glowing forge" aria-hidden="true" tabIndex={-1} />
      )}
      <div className="forge-shade" />
      {children}
      <section id="donate" className="forge-section" aria-labelledby="forge-title">
        <div className="container forge-content">
          <div className="donation-panel">
            <h3>Make a difference</h3>
            <ul className="benefit-list">
              <li>Support scholarships</li>
              <li>Support public education events</li>
              <li>Support the NTXBA website</li>
              <li>Support Gaby’s workshop</li>
              <li>Support group meetings and events</li>
              <li>Make a one-time or recurring donation</li>
            </ul>
            <a className="button button-ember donation-link" href={zeffy.donation} target="_blank" rel="noreferrer">Donate now <Arrow /></a>
          </div>
        </div>
        <div className="container forge-bottom">
          {reduced ? <span>Animation off · reduced motion</span> : (
            <button onClick={() => setPaused(!paused)} aria-pressed={paused}>
              {paused ? 'Play forge animation' : 'Pause forge animation'}
            </button>
          )}
        </div>
      </section>
    </div>
  );
}

function MemberCount() {
  const [count, setCount] = useState(0);
  const stat = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const target = 150;
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let started = false;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || started) return;
      started = true;
      if (media.matches) {
        setCount(target);
        return;
      }
      const start = performance.now();
      const duration = 1400;
      const animate = (now: number) => {
        const progress = Math.min((now - start) / duration, 1);
        setCount(Math.floor(target * (1 - (1 - progress) ** 3)));
        if (progress < 1) frame = requestAnimationFrame(animate);
      };
      frame = requestAnimationFrame(animate);
    }, { threshold: 0.4 });
    if (stat.current) observer.observe(stat.current);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return <div className="member-count" ref={stat} aria-label="Approximately 150 members"><strong>{count}</strong><span>members</span></div>;
}

function useCarousel() {
  const track = useRef<HTMLUListElement>(null);
  const [canScroll, setCanScroll] = useState(false);
  const updateOverflow = () => {
    const node = track.current;
    if (node) setCanScroll(node.scrollWidth > node.clientWidth + 2);
  };
  useEffect(() => {
    const node = track.current;
    if (!node) return;
    const observer = new ResizeObserver(updateOverflow);
    observer.observe(node);
    updateOverflow();
    return () => observer.disconnect();
  }, []);
  const move = (direction: -1 | 1) => {
    const node = track.current;
    if (!node || node.children.length < 2) return;
    const maxScroll = node.scrollWidth - node.clientWidth;
    const wrap = direction === 1 ? node.scrollLeft >= maxScroll - 2 : node.scrollLeft <= 2;
    if (wrap) {
      node.scrollTo({ left: direction === 1 ? 0 : maxScroll, behavior: 'instant' });
      return;
    }

    const cards = Array.from(node.children);
    const first = cards[0].getBoundingClientRect();
    const spacing = cards[1].getBoundingClientRect().left - first.left;
    const pageSize = Math.max(1, Math.round(node.clientWidth / spacing));
    const start = node.getBoundingClientRect().left + node.clientLeft + parseFloat(getComputedStyle(node).scrollPaddingLeft);
    const current = cards.reduce((nearest, card, index) =>
      Math.abs(card.getBoundingClientRect().left - start) < Math.abs(cards[nearest].getBoundingClientRect().left - start) ? index : nearest, 0);
    const target = cards[Math.max(0, Math.min(cards.length - 1, current + direction * pageSize))];
    node.scrollTo({
      left: node.scrollLeft + target.getBoundingClientRect().left - start,
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    });
  };

  return { track, canScroll, move };
}

function ContentCarousel({ children, label }: { children: ReactNode; label: string }) {
  const { track, canScroll, move } = useCarousel();
  return (
    <div className="content-carousel">
      <div className="carousel-buttons">
        <button className="icon-button" onClick={() => move(-1)} disabled={!canScroll} aria-label={`Previous ${label.toLowerCase()}`} aria-controls={`${label}-list`}><Arrow direction="left" /></button>
        <button className="icon-button" onClick={() => move(1)} disabled={!canScroll} aria-label={`Next ${label.toLowerCase()}`} aria-controls={`${label}-list`}><Arrow /></button>
      </div>
      <ul className={`content-track ${label}-track`} id={`${label}-list`} ref={track} aria-label={label}>{children}</ul>
    </div>
  );
}

function Leadership() {
  const { track, canScroll, move } = useCarousel();
  return (
    <section id="leadership" className="section leadership-section" aria-labelledby="leadership-title">
      <div className="container">
        <div className="section-heading">
          <div><p className="eyebrow">People who keep us going</p><h2 id="leadership-title">Meet the leadership.</h2></div>
          <div className="carousel-buttons">
            <button className="icon-button" onClick={() => move(-1)} disabled={!canScroll} aria-label="Previous officers" aria-controls="officer-list"><Arrow direction="left" /></button>
            <button className="icon-button" onClick={() => move(1)} disabled={!canScroll} aria-label="Next officers" aria-controls="officer-list"><Arrow /></button>
          </div>
        </div>
        <ul className="officer-track" id="officer-list" ref={track} aria-label="Association officers">
          {officers.map((officer) => (
            <li className="officer-card" key={officer.role}>
              <div className="officer-top"><span className="officer-initials" aria-hidden="true">{officer.name.split(' ').map((part) => part[0]).join('')}</span></div>
              <p className="eyebrow">{officer.role}</p>
              <h3>{officer.name}</h3><p className="officer-term">Published term: {officer.term}</p>
              <a className="text-link" href={`mailto:${officer.email}`}>Contact {officer.role.toLowerCase()} <Arrow /></a>
            </li>
          ))}
        </ul>
        <div className="leadership-bottom">
          <p>Volunteer-led. Community-built.</p>
          <a className="text-link" href={images.bylaws} target="_blank" rel="noreferrer">Read the 2026 bylaws <Arrow /></a>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const membershipDialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuButton.current?.focus();
      }
    };
    const media = matchMedia('(min-width: 1024px)');
    const closeOnDesktop = () => { if (media.matches) setMenuOpen(false); };
    document.addEventListener('keydown', closeOnEscape);
    media.addEventListener('change', closeOnDesktop);
    return () => {
      document.removeEventListener('keydown', closeOnEscape);
      media.removeEventListener('change', closeOnDesktop);
    };
  }, [menuOpen]);

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="preview-bar">Design preview <span>·</span> Events and news are sample content.</div>
      <header className="site-header">
        <div className="container header-inner">
          <a className="brand" href="#home" aria-label="NTXBA home" onClick={() => setMenuOpen(false)}>
            <img className="brand-logo" src={images.logo} alt="" /><span>North Texas Blacksmith Association</span>
          </a>
          <button className="menu-toggle" ref={menuButton} aria-expanded={menuOpen} aria-controls="main-nav" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? 'Close' : 'Menu'} <span aria-hidden="true">{menuOpen ? '×' : '☰'}</span></button>
          <nav id="main-nav" className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Main navigation">
            <a href="#events" onClick={() => setMenuOpen(false)}>Events</a>
            <a href="#get-involved" onClick={() => setMenuOpen(false)}>Get Involved</a>
            <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
            <a href="#news" onClick={() => setMenuOpen(false)}>News</a>
            <a href="#leadership" onClick={() => setMenuOpen(false)}>Leadership</a>
            <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
          </nav>
        </div>
      </header>

      <main id="main">
        <section className="hero" id="home" aria-labelledby="hero-title">
          <img className="hero-photo" src={images.hero} alt="" fetchPriority="high" />
          <div className="hero-overlay" />
          <div className="container hero-content">
            <div className="hero-copy">
              <h1 id="hero-title">Promoting the art of blacksmithing in North Texas through education, historical preservation, and community.</h1>
              <div className="hero-buttons"><a className="button button-ember" href="#events">Upcoming Events</a><a className="button button-outline-light" href="#get-involved">Get Involved</a></div>
            </div>
            <img className="hero-logo" src={images.logo} alt="North Texas Blacksmith Association logo" />
          </div>
        </section>

        <section id="events" className="section events-section" aria-labelledby="events-title">
          <div className="container">
            <div className="section-heading"><h2 id="events-title">Upcoming Events</h2></div>
            <p className="section-intro">Monthly meetings, demonstrations, forge days, and special events will be posted here.</p>
            <ContentCarousel label="Events">
              {getUpcomingMeetingDates(4).map((date, index) => (
                <li className="event-carousel-card" key={date.toISOString()}>
                  <img src={eventImages[index]} alt="" loading="lazy" />
                  <div className="event-carousel-copy">
                    <time dateTime={formatLocalDateValue(date)}>{date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</time>
                    <h3>Monthly member meeting</h3>
                    <p>Example date · Location to be confirmed</p>
                  </div>
                </li>
              ))}
            </ContentCarousel>
          </div>
        </section>

        <ForgePanel>
          <section id="get-involved" className="section membership-section" aria-labelledby="membership-title">
            <div className="container forge-intro">
              <h2 id="forge-title">Keep the fire burning.</h2>
              <p>Your support through membership, purchases, and donations helps keep blacksmithing knowledge, community, and opportunity alive in North Texas.</p>
            </div>
            <div className="container membership-panel">
              <div className="membership-image"><img src={images.membership} alt="Blacksmithing tools at work" loading="lazy" /></div>
              <div className="membership-copy">
                <h2 id="membership-title">You don’t need to be an expert, just be curious.</h2>
                <div className="membership-stats">
                  <MemberCount />
                  <div className="member-count"><strong>$40</strong><span>per year</span></div>
                </div>
                <ul className="benefit-list">
                  <li>Learn through meetings and demonstrations</li>
                  <li>Connect with the North Texas smithing community</li>
                  <li>Stay in the loop with the quarterly Bellows Blast</li>
                  <li>Receive a free T-shirt</li>
                </ul>
                <div className="membership-actions">
                  <button className="button button-ember" onClick={() => membershipDialog.current?.showModal()}>Join NTXBA <Arrow /></button>
                  <a className="button button-outline-light" href={zeffy.merchandise} target="_blank" rel="noreferrer">Shop merchandise <Arrow /></a>
                </div>
              </div>
            </div>
          </section>
        </ForgePanel>

        <section id="about" className="section about-section" aria-labelledby="about-title">
          <div className="container">
            <div className="about-layout">
              <div className="about-visual"><img src={images.shop} alt="Gaby’s Blacksmith Shop" loading="lazy" /></div>
              <div className="about-copy"><h2 id="about-title">Rooted in North Texas</h2><p>Founded in 1988, NTXBA brings people together through the art of blacksmithing. We became an ABANA affiliate in 1990 and continue to share knowledge, tools, and a love of making.</p><a className="affiliation" href="https://abana.org/" target="_blank" rel="noreferrer"><span>Proud affiliate of:</span><img src={images.abana} alt="ABANA" /><span>Artist-Blacksmith’s Association of North America</span></a><p>In 2023, Gaby’s Blacksmith Shop became our permanent home through an arrangement with the City of Frisco and its Heritage Center.</p></div>
            </div>
            <div className="location-panel" id="contact"><div><h2>Contact us</h2><p className="eyebrow">Find us in Frisco</p><h3>Gaby’s Blacksmith Shop</h3><p>8680 Railroad Avenue · Frisco, TX 75034</p><a className="button button-outline-dark contact-button" href="mailto:information@ntxba.org">information@ntxba.org</a></div><a className="map-link" href="https://www.google.com/maps/search/?api=1&query=8680+Railroad+Avenue+Frisco+TX+75034" target="_blank" rel="noreferrer" aria-label="Open Gaby’s Blacksmith Shop in Google Maps"><iframe title="Map of Gaby’s Blacksmith Shop in Frisco" src="https://maps.google.com/maps?q=8680%20Railroad%20Avenue%2C%20Frisco%2C%20TX%2075034&t=&z=15&ie=UTF8&iwloc=&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" tabIndex={-1} aria-hidden="true" /></a></div>
          </div>
        </section>

        <section id="news" className="section news-section" aria-labelledby="news-title">
          <div className="container">
            <div className="section-heading"><h2 id="news-title">News of the North Texas Blacksmith Association</h2></div>
            <ContentCarousel label="News">
              {newsStories.map((story) => (
                <li className="news-carousel-card" key={story.date}>
                  <img src={story.image} alt="" loading="lazy" />
                  <div><time>{story.date}</time><h3>{story.title}</h3></div>
                </li>
              ))}
            </ContentCarousel>
          </div>
        </section>

        <Leadership />

        <section className="closing-section" aria-labelledby="closing-title"><div className="container closing-layout"><h2 id="closing-title">Ready to help us on our mission?</h2><a className="button button-dark" href="#get-involved">Get Involved <Arrow /></a></div></section>
      </main>

      <footer className="site-footer">
        <div className="container footer-grid"><div><a className="brand footer-brand" href="#home" aria-label="NTXBA home"><img className="brand-logo" src={images.logo} alt="" /><span>North Texas Blacksmith Association</span></a></div><nav aria-label="Footer navigation"><h2>Explore</h2><a href="#about">About us</a><a href="#events">Events</a><a href="#get-involved">Get Involved</a><a href="#news">News</a><a href="#leadership">Leadership</a></nav><div><h2>Contact</h2><a href="mailto:information@ntxba.org">information@ntxba.org</a><p>Gaby’s Blacksmith Shop<br />8680 Railroad Avenue<br />Frisco, TX 75034</p><a className="facebook-link" href="https://www.facebook.com/ntxba/" target="_blank" rel="noreferrer" aria-label="NTXBA on Facebook"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.7V3.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V10H7.3v3h2.8v8h3.4Z" /></svg></a></div></div>
        <div className="container footer-bottom"><span>© {new Date().getFullYear()} North Texas Blacksmith Association</span></div>
      </footer>

      <dialog ref={membershipDialog} className="membership-dialog" aria-labelledby="membership-dialog-title" aria-describedby="membership-dialog-description">
        <h2 id="membership-dialog-title">Before you join</h2>
        <p id="membership-dialog-description">Please read both liability waivers before continuing to the membership form. You’ll be asked to acknowledge them on Zeffy.</p>
        <div className="membership-dialog-actions">
          <a className="button button-dark" href="/waiversBoth.pdf" target="_blank" rel="noreferrer" autoFocus>View waivers <Arrow /></a>
          <a className="button button-ember" href={zeffy.membership} target="_blank" rel="noreferrer" onClick={() => membershipDialog.current?.close()}>Continue to membership <Arrow /></a>
          <button className="membership-dialog-cancel" onClick={() => membershipDialog.current?.close()}>Cancel</button>
        </div>
        <p className="membership-dialog-note">The waivers and membership form open in a new tab.</p>
      </dialog>
    </>
  );
}
