import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default function EventNotFound() {
  return (
    <>
      <SiteHeader />
      <main className="event-not-found container">
        <h1 className="section-title">Evento não encontrado</h1>
        <p className="event-section__text">
          Confira o link. O evento pode ter sido removido ou ainda não ter sido
          publicado.
        </p>
        <a className="btn btn--accent" href="/start">
          IR PARA O INÍCIO
        </a>
      </main>
      <SiteFooter />
    </>
  );
}
