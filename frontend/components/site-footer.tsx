import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="footer">
      <div className="footer-brand">
        <img src="/img/logo-nvoticas-dourada.avif" alt="Nv Óticas" />
        <p>Ótica especializada em estilo e bem-estar visual.</p>
      </div>
      <div className="footer-meta">
        <span>© 2026 Nv Óticas</span>
        <Link href="/pages/contato.html">Fale conosco</Link>
      </div>
    </footer>
  );
}
