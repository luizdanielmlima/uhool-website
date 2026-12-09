import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { CREATE_ACCOUNT_URL } from "@/lib/site";

const iconProps = {
  className: "features__icon",
  width: 44,
  height: 44,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2.2,
  strokeLinecap: "square",
  "aria-hidden": true,
} as const;

const features = [
  {
    title: "Ingressos online",
    text: "Lotes, cupons e vários tipos de ingresso. Venda 24 horas por dia.",
    icon: (
      <svg {...iconProps}>
        <path d="M4 6h16v4a2 2 0 0 0 0 4v4H4v-4a2 2 0 0 0 0-4z" />
        <path d="M14 6v12" strokeDasharray="2 2" />
      </svg>
    ),
  },
  {
    title: "Check-in rápido",
    text: "QR Code lido pela câmera do celular. A fila anda e a equipe agradece.",
    icon: (
      <svg {...iconProps}>
        <rect x="3" y="3" width="7" height="7" />
        <rect x="14" y="3" width="7" height="7" />
        <rect x="3" y="14" width="7" height="7" />
        <path d="M14 14h3v3h-3zM20 14v.01M14 20h3M20 17v4" />
      </svg>
    ),
  },
  {
    title: "Painel ao vivo",
    text: "Vendas e público em tempo real, no celular ou no computador.",
    icon: (
      <svg {...iconProps}>
        <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
      </svg>
    ),
  },
];

const steps = [
  {
    title: "Crie",
    text: "Cadastre data, local e atrações. A página do evento já nasce pronta.",
  },
  {
    title: "Venda",
    text: "Divulgue o link e deixe o público comprar em poucos toques.",
  },
  {
    title: "Receba",
    text: "Valide a entrada na porta e veja a pista enchendo em tempo real.",
  },
];

export default function LandingPage() {
  return (
    <>
      <SiteHeader logoHref="#top" showSectionLinks />

      <main>
        <section className="hero" id="top">
          <div className="hero__content">
            <div className="hero__inner">
              <p className="hero__eyebrow">Festas / Shows / Festivais</p>
              <h1 className="hero__title">SOLTA O UHOOL!</h1>
              <p className="hero__text">
                Crie seu evento, venda ingressos online e controle a entrada
                pelo celular. Sem enrolação.
              </p>
              <a className="btn btn--accent" id="criar" href={CREATE_ACCOUNT_URL}>
                CRIAR MINHA CONTA
              </a>
            </div>
          </div>
          <div className="hero__media">
            <img
              className="hero__image"
              src="/images/hero-stage.svg"
              alt="Palco com holofotes iluminando uma plateia de braços erguidos"
            />
          </div>
        </section>

        <div className="marquee">
          FESTAS / SHOWS / FESTIVAIS / BALADAS / RAVES ... E MUITO MAIS!
        </div>

        <section className="features container" id="recursos">
          <h2 className="section-title features__title">
            TUDO PARA O SEU EVENTO DAR CERTO
          </h2>
          <p className="features__subtitle">
            Menos planilha, menos fila, mais tempo para cuidar da festa.
          </p>
          <div className="features__grid">
            {features.map((feature) => (
              <article className="features__card" key={feature.title}>
                {feature.icon}
                <h3 className="features__card-title">{feature.title}</h3>
                <p className="features__card-text">{feature.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="how-it-works" id="como">
          <div className="container">
            <h2 className="section-title how-it-works__title">Como funciona</h2>
            <ol className="how-it-works__steps">
              {steps.map((step, index) => (
                <li className="how-it-works__step" key={step.title}>
                  <span className="how-it-works__number" aria-hidden="true">
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="how-it-works__step-title">{step.title}</h3>
                    <p className="how-it-works__step-text">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="create-account-banner container">
          <div className="create-account-banner__box">
            <h2 className="section-title create-account-banner__title">
              Bora criar o seu primeiro evento?
            </h2>
            <p className="create-account-banner__text">
              Crie sua conta no Uhool e coloque o evento no ar.
            </p>
            <a className="btn btn--pink" href={CREATE_ACCOUNT_URL}>
              CRIAR MINHA CONTA
            </a>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
