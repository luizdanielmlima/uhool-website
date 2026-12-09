import { CREATE_ACCOUNT_URL, SIGN_IN_URL } from "@/lib/site";

type Props = {
  /** Where the logo links to: "#top" on the landing page, "/start" elsewhere. */
  logoHref?: string;
  /** Show the in-page anchors of the landing page. */
  showSectionLinks?: boolean;
};

export function SiteHeader({
  logoHref = "/start",
  showSectionLinks = false,
}: Props) {
  return (
    <header className="header">
      <div className="container header__inner">
        <a className="logo" href={logoHref}>
          <img src="/images/logo.svg" alt="Uhool" width={86} height={34} />
        </a>
        <nav className="header__nav" aria-label="Principal">
          {showSectionLinks && (
            <>
              <a href="#recursos">Recursos</a>
              <a href="#como">Como funciona</a>
            </>
          )}
          <a href={SIGN_IN_URL}>Entrar</a>
          <a className="btn btn--accent btn--small" href={CREATE_ACCOUNT_URL}>
            CRIAR CONTA
          </a>
        </nav>
      </div>
    </header>
  );
}
