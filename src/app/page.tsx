import Image from "next/image";
import type { CSSProperties } from "react";
import { AnimatedShaderBackground } from "@/components/ui/animated-shader-background";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

// ─── Service icons ────────────────────────────────────────────────────────────

function IconTrafego() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
      <polyline points="16 7 22 7 22 13" />
    </svg>
  );
}

function IconLP() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M3 9h18" />
      <path d="M9 21V9" />
    </svg>
  );
}

function IconWeb() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 3c-2.5 3-4 5.8-4 9s1.5 6 4 9" />
      <path d="M12 3c2.5 3 4 5.8 4 9s-1.5 6-4 9" />
      <path d="M3 12h18" />
    </svg>
  );
}

function IconConsultoria() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}

function IconSocial() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="18" cy="5" r="3" />
      <circle cx="6" cy="12" r="3" />
      <circle cx="18" cy="19" r="3" />
      <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
      <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
    </svg>
  );
}

function IconCRM() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx="12" cy="6" rx="8" ry="3" />
      <path d="M4 6v4c0 1.66 3.58 3 8 3s8-1.34 8-3V6" />
      <path d="M4 10v4c0 1.66 3.58 3 8 3s8-1.34 8-3v-4" />
    </svg>
  );
}

// ─── General icons ────────────────────────────────────────────────────────────

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M19.05 4.91A9.82 9.82 0 0 0 12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.33 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.91-7.01Zm-7 15.24h-.01a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.23 8.23 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24a8.2 8.2 0 0 1 5.83 2.42 8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.25 8.23Zm4.52-6.16c-.25-.12-1.47-.73-1.7-.81-.23-.08-.39-.12-.56.12-.16.25-.64.81-.78.98-.14.16-.29.18-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.14.16-.25.25-.41.08-.16.04-.31-.02-.43-.06-.12-.56-1.35-.77-1.85-.2-.48-.41-.42-.56-.43h-.48c-.16 0-.43.06-.66.31-.23.25-.87.85-.87 2.08 0 1.22.89 2.41 1.02 2.57.12.16 1.76 2.68 4.26 3.76.6.26 1.06.41 1.43.53.6.19 1.14.16 1.57.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.08.14-1.18-.06-.1-.23-.16-.48-.29Z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="17.5" cy="6.5" r="1.2" style={{ fill: "currentColor", stroke: "none" }} />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

// ─── Earth globe ───────────────────────────────────────────────────────────────

function EarthGlobe() {
  return (
    <svg
      className="earth"
      viewBox="0 0 320 320"
      role="img"
      aria-label="Planeta Terra estilizado"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        {/* Ocean sphere shading */}
        <radialGradient id="ocean" cx="38%" cy="32%" r="78%">
          <stop offset="0%" stopColor="#7fdcff" />
          <stop offset="34%" stopColor="#2f9bff" />
          <stop offset="70%" stopColor="#1d3fc4" />
          <stop offset="100%" stopColor="#0a1246" />
        </radialGradient>
        {/* Land shading */}
        <linearGradient id="land" x1="0" y1="0" x2="0.9" y2="1">
          <stop offset="0%" stopColor="#7ff0c4" />
          <stop offset="55%" stopColor="#33c483" />
          <stop offset="100%" stopColor="#1f8f6a" />
        </linearGradient>
        {/* Terminator / night-side shadow */}
        <radialGradient id="terminator" cx="34%" cy="30%" r="82%">
          <stop offset="0%" stopColor="#000000" stopOpacity="0" />
          <stop offset="58%" stopColor="#04021a" stopOpacity="0" />
          <stop offset="100%" stopColor="#04021a" stopOpacity="0.72" />
        </radialGradient>
        {/* Specular highlight */}
        <radialGradient id="specular" cx="32%" cy="26%" r="30%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
        {/* Atmosphere rim */}
        <radialGradient id="atmosphere" cx="50%" cy="50%" r="50%">
          <stop offset="82%" stopColor="#8cd9ff" stopOpacity="0" />
          <stop offset="94%" stopColor="#8cd9ff" stopOpacity="0.42" />
          <stop offset="100%" stopColor="#b66cff" stopOpacity="0" />
        </radialGradient>
        <clipPath id="globe-clip">
          <circle cx="160" cy="160" r="132" />
        </clipPath>
      </defs>

      {/* Atmospheric glow ring */}
      <circle cx="160" cy="160" r="150" fill="url(#atmosphere)" />

      {/* Ocean base */}
      <circle cx="160" cy="160" r="132" fill="url(#ocean)" />

      <g clipPath="url(#globe-clip)">
        {/* Continents — rotates slowly */}
        <g className="earth-land" fill="url(#land)">
          {/* Americas */}
          <path d="M96 58c14-6 22 4 20 16-3 14 8 20 4 32-5 15-20 18-24 33-3 12-14 16-13 30 1 10 10 14 9 26-1 9-11 11-15 5-8-13-5-30-9-45-4-16-16-27-16-45 0-16 5-33 18-42 10-7 24-5 34-10z" />
          {/* Africa + Europe */}
          <path d="M182 66c16-4 30 6 30 22 0 12-8 20-6 32 2 14-4 26-14 35-8 7-8 20-18 24-9 4-18-3-19-13-2-16 6-31 6-47 0-14-4-29 3-41 5-9 11-11 18-13z" />
          {/* Asia / Australia cluster */}
          <path d="M232 120c12-3 22 5 22 16 0 12-10 17-19 22-9 5-13 16-24 15-8-1-11-10-8-18 4-13 16-20 22-33 2-6 3-1 7-2z" />
          <path d="M214 208c10-2 17 6 15 15-2 8-11 11-18 8-8-3-11-13-6-19 3-4 5-3 9-4z" />
        </g>

        {/* Polar ice caps */}
        <ellipse cx="160" cy="40" rx="70" ry="20" fill="#eaf6ff" opacity="0.82" />
        <ellipse cx="160" cy="280" rx="82" ry="22" fill="#eaf6ff" opacity="0.7" />

        {/* Latitude / longitude grid */}
        <g stroke="#dff2ff" strokeWidth="0.8" fill="none" opacity="0.16">
          <line x1="28" y1="160" x2="292" y2="160" />
          <path d="M28 118 Q160 108 292 118" />
          <path d="M28 202 Q160 212 292 202" />
          <ellipse cx="160" cy="160" rx="44" ry="132" />
          <ellipse cx="160" cy="160" rx="90" ry="132" />
          <line x1="160" y1="28" x2="160" y2="292" />
        </g>

        {/* Terminator shadow */}
        <circle cx="160" cy="160" r="132" fill="url(#terminator)" />

        {/* Specular highlight */}
        <circle cx="160" cy="160" r="132" fill="url(#specular)" />
      </g>

      {/* Crisp rim light */}
      <circle
        cx="160"
        cy="160"
        r="132"
        fill="none"
        stroke="#bfe9ff"
        strokeWidth="1"
        opacity="0.3"
      />
    </svg>
  );
}

// ─── Data ────────────────────────────────────────────────────────────────────

const services = [
  {
    Icon: IconTrafego,
    title: "Gestão de Tráfego Pago",
    text: "Campanhas orientadas por funil, CAC e oportunidade real.",
  },
  {
    Icon: IconLP,
    title: "Landing Pages de Alta Conversão",
    text: "Páginas rápidas, claras e desenhadas para captar leads.",
  },
  {
    Icon: IconWeb,
    title: "Desenvolvimento de Sites",
    text: "Presença digital premium com estrutura para performance.",
  },
  {
    Icon: IconConsultoria,
    title: "Consultoria Comercial",
    text: "Processo, abordagem e rotina para vender com previsibilidade.",
  },
  {
    Icon: IconSocial,
    title: "Gestão de Social Media",
    text: "Conteúdo, posicionamento e consistência para gerar demanda.",
  },
  {
    Icon: IconCRM,
    title: "Implementação de CRM",
    text: "Pipeline organizado para follow-up rápido e controle comercial.",
  },
];

const process = [
  {
    title: "Diagnóstico comercial",
    text: "Mapeamos oferta, canais, funil e gargalos para encontrar onde a receita está escapando.",
  },
  {
    title: "Arquitetura de conversão",
    text: "Criamos a jornada de anúncios, página, CRM e abordagem comercial para reduzir desperdício.",
  },
  {
    title: "Execução e otimização",
    text: "Rodamos campanhas, acompanhamos indicadores e refinamos criativos, copy e funil toda semana.",
  },
];

const proof = [
  "Campanhas com leitura de funil, não apenas cliques",
  "Páginas pensadas para captar, qualificar e vender",
  "CRM configurado para follow-up rápido e previsível",
  "Rotina comercial conectada ao marketing",
];

const testimonials = [
  {
    quote:
      "O custo por lead nas nossas campanhas caiu pela metade depois que a Ascend estruturou o funil e criou uma landing page dedicada. Os resultados apareceram rápido.",
    name: "João Paulo Costa",
    role: "Diretor Comercial",
    company: "Construtora Vitta",
    result: "CAC reduzido em 50%",
    initial: "J",
  },
  {
    quote:
      "A automação de CRM que implementaram transformou nosso follow-up. Alunos que antes sumiam após o período de teste agora estão convertendo de forma consistente.",
    name: "Amanda Silveira",
    role: "Sócia-Fundadora",
    company: "Studio Corpo e Mente",
    result: "+40% conversão de trials",
    initial: "A",
  },
  {
    quote:
      "Com a estrutura de tráfego e landing page montada pela Ascend, nosso último lançamento superou todas as metas antes de completar uma semana de campanha.",
    name: "Rafael Borba",
    role: "Fundador",
    company: "BootCamp Dev Pro",
    result: "Meta batida em 7 dias",
    initial: "R",
  },
];

const whatsappUrl =
  "https://wa.me/5548999707376?text=Quero%20crescer%20com%20a%20Ascend%20Elite";

// ─── Page ────────────────────────────────────────────────────────────────────

export default function Home() {
  return (
    <main className="site-shell">

      {/* Nav */}
      <header className="nav" aria-label="Navegação principal">
        <a className="brand-mark" href="#top" aria-label="Ascend Elite">
          <Image
            src="/brand/ascend-icon.svg"
            alt="Ascend Elite"
            width={762}
            height={524}
            priority
          />
        </a>
        <nav className="nav-links" aria-label="Seções">
          <a href="#servicos">Serviços</a>
          <a href="#metodo">Método</a>
          <a href="#depoimentos">Depoimentos</a>
          <a href="#contato">Contato</a>
        </nav>
        <a className="nav-cta whatsapp-button" href={whatsappUrl} target="_blank" rel="noreferrer">
          <WhatsAppIcon />
          <span>WhatsApp</span>
        </a>
      </header>

      {/* Hero */}
      <section id="top" className="hero">
        <AnimatedShaderBackground />
        <div className="hero-copy">
          <p className="eyebrow">Agência de marketing digital</p>
          <h1>Mais leads qualificados. Mais previsibilidade comercial.</h1>
          <p className="hero-text">
            A Ascend Elite une tráfego pago, landing pages, CRM e consultoria
            comercial para transformar campanhas em oportunidades reais de venda.
          </p>
          <div className="hero-actions">
            <a className="primary-button" href={whatsappUrl} target="_blank" rel="noreferrer">
              Quero acelerar minhas vendas
            </a>
            <a className="secondary-button" href="#servicos">
              Ver serviços
            </a>
          </div>
        </div>

        <div className="hero-visual" aria-label="Foguete Ascend Elite">
          <div className="rocket-stage" aria-hidden="true">
            <div className="rs-glow" />
            <div className="rs-ring rs-ring-a" />
            <div className="rs-ring rs-ring-b" />

            <div className="rs-rocket">
              <div className="rs-trail" />
              <div className="rocket">
                <span className="rocket-window" />
                <span className="rocket-fin rocket-fin-left" />
                <span className="rocket-fin rocket-fin-right" />
                <span className="rocket-flame" />
              </div>
            </div>

            <div className="rs-metric rs-metric-a">
              <span>Leads qualificados</span>
              <strong>+210%</strong>
            </div>
            <div className="rs-metric rs-metric-b">
              <span>Custo por lead</span>
              <strong>−50%</strong>
            </div>
          </div>
        </div>
      </section>

      {/* Conversion strip */}
      <section className="conversion-strip" aria-label="Indicadores de atuação">
        <div>
          <strong>6</strong>
          <span>frentes de crescimento integradas</span>
        </div>
        <div>
          <strong>1</strong>
          <span>rota clara da campanha até a venda</span>
        </div>
        <div>
          <strong>24h</strong>
          <span>para iniciar seu diagnóstico comercial</span>
        </div>
      </section>

      {/* Services */}
      <section id="servicos" className="section">
        <ScrollReveal>
          <div className="section-heading services-heading">
            <p className="eyebrow">O que fazemos</p>
            <h2 className="services-title">Marketing conectado ao comercial.</h2>
            <p>
              Cada serviço foi pensado para eliminar uma quebra comum entre
              atração, conversão e fechamento.
            </p>
          </div>
        </ScrollReveal>
        <div className="services-grid">
          {services.map((service, index) => (
            <article
              className="service-card"
              key={service.title}
              style={{ "--service-index": index } as CSSProperties}
            >
              <span className="service-icon" aria-hidden="true">
                <service.Icon />
              </span>
              <div>
                <h3>{service.title}</h3>
                <p>{service.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Method */}
      <section id="metodo" className="section method-section">
        <ScrollReveal>
          <div className="section-heading method-heading">
            <p className="eyebrow">Método Ascend</p>
            <h2 className="method-title">Menos tentativa. Mais processo.</h2>
          </div>
        </ScrollReveal>
        <div className="method-grid">
          {process.map((step, index) => (
            <article className="method-card" key={step.title}>
              <span className="method-num">{String(index + 1).padStart(2, "0")}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Proof */}
      <ScrollReveal>
        <section className="proof-section">
          <div>
            <p className="eyebrow">Por que converte</p>
            <h2>A página não trabalha sozinha. O funil inteiro precisa responder.</h2>
          </div>
          <ul>
            {proof.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      </ScrollReveal>

      {/* Testimonials */}
      <section id="depoimentos" className="testimonials-section">
        <ScrollReveal>
          <div className="testimonials-heading">
            <p className="eyebrow">Depoimentos</p>
            <h2>Resultados que falam por si.</h2>
            <p>Empresas que transformaram sua operação comercial com a Ascend Elite.</p>
          </div>
        </ScrollReveal>
        <div className="testimonials-grid">
          {testimonials.map((t, index) => (
            <article
              className="testimonial-card"
              key={t.name}
              style={{ "--t-index": index } as CSSProperties}
            >
              <div className="testimonial-quote-mark" aria-hidden="true">&ldquo;</div>
              <p className="testimonial-quote">{t.quote}</p>
              <footer className="testimonial-footer">
                <div className="testimonial-author">
                  <div className="testimonial-avatar" aria-hidden="true">{t.initial}</div>
                  <div className="testimonial-meta">
                    <strong>{t.name}</strong>
                    <span>{t.role} · {t.company}</span>
                  </div>
                </div>
                <div className="testimonial-result">{t.result}</div>
              </footer>
            </article>
          ))}
        </div>
      </section>

      {/* Scale */}
      <ScrollReveal>
        <section className="scale-section" aria-label="Escala comercial conectada">
          <div className="scale-copy">
            <p className="eyebrow">Escala conectada</p>
            <h2>Da primeira campanha a uma operação pronta para crescer.</h2>
            <p>
              A Ascend Elite conecta tráfego, página, CRM e comercial para sua
              marca sair do alcance local e operar com uma visão de crescimento.
            </p>
          </div>
          <div className="earth-system" aria-hidden="true">
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <EarthGlobe />
            <span className="network-node node-ads">ADS</span>
            <span className="network-node node-site">SITE</span>
            <span className="network-node node-crm">CRM</span>
            <span className="network-node node-sales">VENDAS</span>
          </div>
        </section>
      </ScrollReveal>

      {/* Contact */}
      <ScrollReveal>
        <section id="contato" className="contact-section">
          <div className="contact-copy">
            <p className="eyebrow">Próximo passo</p>
            <h2>Vamos desenhar sua rota de crescimento?</h2>
            <p>
              Fale com a Ascend Elite e receba uma avaliação inicial sobre tráfego,
              página, CRM e processo comercial.
            </p>
          </div>
          <div className="contact-card">
            <a className="primary-button whatsapp-button" href={whatsappUrl} target="_blank" rel="noreferrer">
              <WhatsAppIcon />
              Chamar no WhatsApp
            </a>
            <a className="contact-link" href="mailto:assessoriaascendelite@gmail.com">
              assessoriaascendelite@gmail.com
            </a>
            <a className="contact-link" href="tel:+5548999707376">
              +55 48 99970-7376
            </a>
          </div>
        </section>
      </ScrollReveal>

      {/* Footer */}
      <footer className="site-footer">
        <div className="footer-main">
          <div className="footer-brand">
            <a className="footer-logo" href="#top" aria-label="Ascend Elite">
              <Image
                src="/brand/ascend-icon.svg"
                alt="Ascend Elite"
                width={762}
                height={524}
              />
            </a>
            <p>
              Marketing digital orientado por dados, focado em crescimento real
              e previsível para negócios que querem vender mais.
            </p>
            <div className="footer-social">
              <a href="https://www.instagram.com/ascendelitemkt/" target="_blank" rel="noreferrer" aria-label="Instagram da Ascend Elite">
                <InstagramIcon />
              </a>
              <a href="https://www.linkedin.com/company/ascend-elite/" target="_blank" rel="noreferrer" aria-label="LinkedIn da Ascend Elite">
                <LinkedInIcon />
              </a>
              <a href={whatsappUrl} target="_blank" rel="noreferrer" aria-label="WhatsApp da Ascend Elite" className="footer-social-wa">
                <WhatsAppIcon />
              </a>
            </div>
          </div>

          <nav className="footer-nav" aria-label="Navegação do rodapé">
            <div className="footer-nav-col">
              <h4>Navegação</h4>
              <a href="#servicos">Serviços</a>
              <a href="#metodo">Método</a>
              <a href="#depoimentos">Depoimentos</a>
              <a href="#contato">Contato</a>
            </div>
            <div className="footer-nav-col">
              <h4>Serviços</h4>
              <a href="#servicos">Tráfego Pago</a>
              <a href="#servicos">Landing Pages</a>
              <a href="#servicos">Desenvolvimento Web</a>
              <a href="#servicos">Implementação de CRM</a>
            </div>
            <div className="footer-nav-col">
              <h4>Contato</h4>
              <a href="tel:+5548999707376">+55 48 99970-7376</a>
              <a href="mailto:assessoriaascendelite@gmail.com">
                assessoriaascendelite<wbr />@gmail.com
              </a>
              <span>Criciúma, SC — Brasil</span>
            </div>
          </nav>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Ascend Elite. Todos os direitos reservados.</span>
          <span>Agência de Marketing Digital · Criciúma, SC</span>
        </div>
      </footer>

    </main>
  );
}
