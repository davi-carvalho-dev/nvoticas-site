import type { ReactNode } from "react";
import SiteFooter from "./site-footer";
import SiteHeader from "./site-header";

type SiteLayoutProps = {
  children: ReactNode;
  showHomeLink: boolean;
  currentPage?: "informacoes" | "contato";
  showFooter?: boolean;
};

export default function SiteLayout({
  children,
  showHomeLink,
  currentPage,
  showFooter = true,
}: SiteLayoutProps) {
  return (
    <>
      <SiteHeader showHomeLink={showHomeLink} currentPage={currentPage} />
      {children}
      {showFooter && <SiteFooter />}
    </>
  );
}
