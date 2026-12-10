import Link from "next/link";

type SiteHeaderProps = {
  showHomeLink: boolean;
  currentPage?: "informacoes" | "contato";
};

export default function SiteHeader({ showHomeLink, currentPage }: SiteHeaderProps) {
  return (
    <header className="site-header">
      <div className="header-shell">
        <div className="header-img">
          <Link href="/index.html" aria-label="Nv Óticas - Página inicial">
            <img src="/img/logo-nvoticas-dourada.avif" alt="Nv Óticas" />
          </Link>
        </div>
        <nav aria-label="Navegação principal">
          <ul className="menu">
            {showHomeLink && (
              <li>
                <Link href="/index.html">Home</Link>
              </li>
            )}
            <li>
              <Link
                href="/pages/informacoes.html"
                aria-current={currentPage === "informacoes" ? "page" : undefined}
              >
                Informações
              </Link>
            </li>
            <li>
              <Link
                className="nav-contact"
                href="/pages/contato.html"
                aria-current={currentPage === "contato" ? "page" : undefined}
              >
                Contato
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
