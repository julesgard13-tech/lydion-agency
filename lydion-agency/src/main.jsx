import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const Icon = ({ name, size = 20 }) => {
  const common = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true };
  const paths = {
    arrow: <><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></>,
    arrowUp: <><path d="M7 17 17 7"/><path d="M7 7h10v10"/></>,
    check: <path d="m5 12 4 4L19 6"/>,
    spark: <><path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3Z"/><path d="m19 15 .9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15Z"/></>,
    monitor: <><rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4"/></>,
    layers: <><path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/></>,
    message: <><path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5Z"/></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16"/></>,
    close: <><path d="m18 6-12 12M6 6l12 12"/></>,
    globe: <><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"/></>,
    bolt: <path d="m13 2-3 9h7L9 22l3-9H5l8-11Z"/>,
    quote: <><path d="M3 21c3-2 5-5 5-9H3V5h7v7c0 4-2 7-7 9ZM14 21c3-2 5-5 5-9h-5V5h7v7c0 4-2 7-7 9Z"/></>,
  };
  return <svg {...common}>{paths[name] || paths.spark}</svg>;
};

const services = [
  { n: '01', icon: 'monitor', title: 'Création de sites web', text: 'Des sites vitrines élégants, rapides et adaptés à tous les écrans. Une présence en ligne claire, qui inspire confiance dès les premières secondes.', tags: ['Design sur mesure', 'Mobile-first', 'SEO technique'] },
  { n: '02', icon: 'message', title: 'Parcours & formulaires', text: 'Transformez les visites en prises de contact. Des formulaires simples ou avancés, pensés pour faciliter les demandes de vos futurs clients.', tags: ['Demandes de devis', 'Formulaires avancés', 'Notifications'] },
  { n: '03', icon: 'layers', title: 'Accompagnement digital', text: 'Un interlocuteur pour faire évoluer votre présence en ligne : conseils, ajustements et suivi technique au fil de votre activité.', tags: ['Conseil', 'Maintenance', 'Évolutions'] },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', company: '', need: 'Création de site web', message: '' });
  const [status, setStatus] = useState('idle');
  const [statusMessage, setStatusMessage] = useState('');
  const [year] = useState(new Date().getFullYear());

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
    }), { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = async (e) => {
    e.preventDefault();
    setStatus('loading'); setStatusMessage('');
    const key = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;
    if (!key) {
      setStatus('error');
      setStatusMessage('Le formulaire est prêt, mais il doit encore être relié à l’adresse de réception de Lydion avant publication.');
      return;
    }
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ access_key: key, subject: `Nouvelle demande Lydion — ${form.name}`, from_name: 'Site Lydion', ...form, botcheck: '' })
      });
      const result = await response.json();
      if (result.success) { setStatus('success'); setStatusMessage('Merci ! Votre demande a bien été envoyée. Nous reviendrons vers vous rapidement.'); setForm({ name: '', email: '', company: '', need: 'Création de site web', message: '' }); }
      else throw new Error(result.message || 'Envoi impossible.');
    } catch (err) { setStatus('error'); setStatusMessage('Une erreur est survenue. Vous pouvez réessayer ou nous contacter directement par email.'); }
  };

  const closeMenu = () => setMenuOpen(false);
  return <>
    <div className="ambient ambient-one"/><div className="ambient ambient-two"/>
    <header className="header">
      <a className="brand" href="#accueil" aria-label="Lydion, accueil" onClick={closeMenu}><span className="brand-mark"><i/><i/><i/></span><span>LYDION<span className="brand-dot">.</span></span></a>
      <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
        <a href="#services" onClick={closeMenu}>Expertises</a><a href="#methode" onClick={closeMenu}>Notre approche</a><a href="#realisations" onClick={closeMenu}>Réalisations</a><a href="#contact" className="nav-cta" onClick={closeMenu}>Parler de mon projet <Icon name="arrowUp" size={15}/></a>
      </nav>
      <button className="menu-toggle" aria-label="Ouvrir le menu" onClick={() => setMenuOpen(!menuOpen)}><Icon name={menuOpen ? 'close' : 'menu'} size={22}/></button>
    </header>

    <main id="accueil">
      <section className="hero section-wrap">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line"/> STUDIO DIGITAL INDÉPENDANT <span className="eyebrow-status"><i/> DISPONIBLE POUR DE NOUVEAUX PROJETS</span></div>
          <h1>Votre activité mérite<br/>une présence <span className="gradient-text">à sa hauteur.</span></h1>
          <p className="hero-lead">Nous créons des expériences web soignées qui donnent confiance, valorisent votre savoir-faire et facilitent la prise de contact.</p>
          <div className="hero-actions"><a className="button button-primary" href="#contact">Construisons votre site <Icon name="arrow"/></a><a className="text-link" href="#services">Découvrir nos expertises <span>↘</span></a></div>
          <div className="hero-proof"><div className="proof-icon"><Icon name="spark" size={17}/></div><p><strong>Du premier échange à la mise en ligne.</strong><br/><span>Un accompagnement clair, sans complexité inutile.</span></p></div>
        </div>
        <div className="hero-visual" aria-label="Aperçu abstrait d'une interface web">
          <div className="visual-glow"/>
          <div className="orbit orbit-a"/><div className="orbit orbit-b"/>
          <div className="dashboard-card">
            <div className="dash-top"><div className="dash-brand"><span className="mini-mark">L</span> studio<span className="muted">/preview</span></div><div className="dash-dots"><i/><i/><i/></div></div>
            <div className="dash-content"><div className="dash-label">VOTRE PROCHAINE ÉTAPE</div><div className="dash-heading">Une image forte.<br/><em>Un site qui vous ressemble.</em></div><div className="dash-line"/><div className="dash-bottom"><div><span className="dash-small">EXPÉRIENCE</span><strong>Sur mesure</strong></div><div><span className="dash-small">OBJECTIF</span><strong>Vous développer</strong></div></div><div className="dash-button">Découvrir <Icon name="arrowUp" size={13}/></div></div>
          </div>
          <div className="floating-chip chip-top"><span className="chip-icon"><Icon name="bolt" size={16}/></span><span><b>Rapide & fluide</b><small>Une expérience soignée</small></span></div>
          <div className="floating-chip chip-bottom"><span className="chip-icon chip-icon-green"><Icon name="check" size={16}/></span><span><b>Pensé pour convertir</b><small>Chaque détail a son rôle</small></span></div>
          <div className="visual-index">01 <span>—</span> DIGITAL MADE CLEAR</div>
        </div>
        <div className="hero-bottom"><span>CRÉATION WEB <i/> STRATÉGIE DIGITALE <i/> ACCOMPAGNEMENT</span><a href="#services">DÉFILER POUR EXPLORER <span>↓</span></a></div>
      </section>

      <section className="intro-band"><div className="section-wrap intro-inner"><p className="intro-kicker">LE DIGITAL, PLUS SIMPLE.</p><p className="intro-statement">Une bonne présence en ligne ne se contente pas d'être belle. Elle <span>raconte votre valeur</span>, rassure vos visiteurs et leur donne envie de passer à l'action.</p><div className="intro-side">Lydion accompagne les entreprises qui veulent franchir un cap dans leur développement digital.</div></div></section>

      <section className="section-wrap services-section" id="services">
        <div className="section-heading reveal"><div><div className="eyebrow"><span className="eyebrow-line"/> CE QUE NOUS FAISONS</div><h2>Les bons outils.<br/><span className="muted-heading">Pour les bonnes raisons.</span></h2></div><p>Une approche pragmatique du web : chaque élément est pensé pour servir votre activité, votre image et vos objectifs.</p></div>
        <div className="service-grid">{services.map((s, i) => <article className="service-card reveal" style={{ transitionDelay: `${i * 100}ms` }} key={s.n}><div className="service-top"><span>{s.n} / EXPERTISE</span><span className="service-icon"><Icon name={s.icon} size={21}/></span></div><h3>{s.title}</h3><p>{s.text}</p><div className="tag-list">{s.tags.map(t => <span key={t}>{t}</span>)}</div><a href="#contact" className="card-link" aria-label={`Parler de ${s.title}`}>Parlons de votre projet <Icon name="arrowUp" size={16}/></a></article>)}</div>
      </section>

      <section className="approach-section" id="methode"><div className="section-wrap approach-inner"><div className="approach-copy reveal"><div className="eyebrow"><span className="eyebrow-line"/> NOTRE APPROCHE</div><h2>Du concret.<br/><span className="gradient-text">À chaque étape.</span></h2><p>Pas de jargon, pas de processus interminable. Nous avançons avec méthode, en gardant toujours votre activité au centre du projet.</p><a className="button button-outline" href="#contact">Échanger sur mon projet <Icon name="arrow"/></a></div><div className="steps reveal"><div className="step"><span className="step-no">01</span><div><h3>Comprendre</h3><p>Vos besoins, votre métier, vos clients et ce qui vous rend unique. On pose les bonnes bases ensemble.</p></div><span className="step-mark">↗</span></div><div className="step"><span className="step-no">02</span><div><h3>Concevoir</h3><p>Une structure claire, une identité visuelle cohérente et des contenus qui vont à l'essentiel.</p></div><span className="step-mark">↗</span></div><div className="step"><span className="step-no">03</span><div><h3>Déployer</h3><p>Un site testé sur mobile et ordinateur, mis en ligne et prêt à accueillir vos visiteurs.</p></div><span className="step-mark">↗</span></div><div className="step"><span className="step-no">04</span><div><h3>Faire évoluer</h3><p>Un suivi technique et des ajustements pour que votre présence digitale reste utile dans le temps.</p></div><span className="step-mark">↗</span></div></div></div></section>

      <section className="section-wrap work-section" id="realisations"><div className="section-heading reveal"><div><div className="eyebrow"><span className="eyebrow-line"/> NOTRE UNIVERS</div><h2>Le souci du détail.<br/><span className="muted-heading">Du début à la fin.</span></h2></div><p>Chaque entreprise a son histoire. Notre rôle est de la traduire en une expérience digitale claire, singulière et cohérente.</p></div><div className="work-showcase reveal"><div className="work-art"><div className="work-art-glow"/><div className="work-window"><div className="window-bar"><span/><span/><span/><b>APERÇU CRÉATIF — LYDION</b></div><div className="window-content"><div className="window-nav">STUDIO <span>MENU&nbsp;&nbsp; +</span></div><div className="window-big">Make your<br/><i>next move.</i></div><div className="window-foot"><span>DESIGN WITH INTENTION</span><span>01 — 04</span></div><div className="window-shape"/></div></div></div><div className="work-caption"><div><span className="caption-label">LA CONVICTION LYDION</span><h3>Un site doit être<br/>aussi sérieux que votre métier.</h3></div><p>Une présence en ligne professionnelle est un investissement dans la confiance que vous inspirez.</p></div></div><p className="portfolio-note">Les visuels présentés ici illustrent notre direction créative. Les projets clients seront ajoutés avec leur accord.</p></section>

      <section className="cta-section"><div className="cta-orb"/><div className="section-wrap cta-inner reveal"><div className="eyebrow"><span className="eyebrow-line"/> ET SI ON EN PARLAIT ?</div><h2>Votre prochain projet<br/>commence <span className="gradient-text">ici.</span></h2><p>Parlez-nous de votre activité et de vos idées. Nous vous aiderons à identifier la meilleure façon de les concrétiser.</p><a href="#contact" className="button button-primary">Démarrer la conversation <Icon name="arrow"/></a></div></section>

      <section className="section-wrap contact-section" id="contact"><div className="contact-copy reveal"><div className="eyebrow"><span className="eyebrow-line"/> CONTACT</div><h2>Parlons de<br/><span className="gradient-text">votre ambition.</span></h2><p>Un projet de site web, une question ou simplement envie d'échanger ? Décrivez-nous votre besoin, nous vous répondrons avec une première orientation.</p><div className="contact-note"><span className="note-icon"><Icon name="message" size={18}/></span><span><b>Un échange sans engagement</b><small>Chaque projet commence par une conversation.</small></span></div></div><form className="contact-form reveal" onSubmit={submit}><div className="form-heading"><h3>Parlez-nous de votre projet</h3><span>CHAMPS OBLIGATOIRES *</span></div><div className="form-row"><label>Votre nom *<input name="name" value={form.name} onChange={update} placeholder="Jean Dupont" required autoComplete="name"/></label><label>Votre email *<input name="email" type="email" value={form.email} onChange={update} placeholder="jean@entreprise.fr" required autoComplete="email"/></label></div><label>Entreprise<input name="company" value={form.company} onChange={update} placeholder="Nom de votre entreprise" autoComplete="organization"/></label><label>Votre besoin<select name="need" value={form.need} onChange={update}><option>Création de site web</option><option>Refonte de site existant</option><option>Formulaire ou parcours de contact</option><option>Accompagnement digital</option><option>Autre demande</option></select></label><label>Quelques mots sur votre projet *<textarea name="message" value={form.message} onChange={update} placeholder="Présentez-nous votre activité et ce que vous aimeriez mettre en place..." rows="4" required/></label><button className="button button-primary form-submit" type="submit" disabled={status === 'loading'}>{status === 'loading' ? 'Envoi en cours…' : 'Envoyer ma demande'} <Icon name="arrow"/></button>{statusMessage && <p className={`form-status ${status}`}>{statusMessage}</p>}<p className="form-legal">En envoyant ce formulaire, vous acceptez que Lydion utilise ces informations pour répondre à votre demande. Elles ne sont pas destinées à être revendues.</p></form></section>
    </main>

    <footer className="footer"><div className="section-wrap footer-main"><a className="brand footer-brand" href="#accueil"><span className="brand-mark"><i/><i/><i/></span><span>LYDION<span className="brand-dot">.</span></span></a><p>Le digital, au service<br/>de votre développement.</p><div className="footer-links"><a href="#services">Expertises</a><a href="#methode">Notre approche</a><a href="#contact">Contact</a></div><a className="back-top" href="#accueil">Retour en haut <Icon name="arrowUp" size={15}/></a></div><div className="section-wrap footer-bottom"><span>© {year} LYDION AGENCY. TOUS DROITS RÉSERVÉS.</span><span>FAIT AVEC INTENTION<span className="footer-star"> ✳</span></span><span className="footer-legal"><a href="/mentions-legales.html">Mentions légales</a><a href="/confidentialite.html">Confidentialité</a></span></div></footer>
  </>;
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>);
