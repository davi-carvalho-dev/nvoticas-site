import type { Metadata } from "next";
import ProductCollectionView from "../../../components/product-collection";
import SiteLayout from "../../../components/site-layout";
import { getProductCollection } from "../../../data/product-catalog";

export const metadata: Metadata = {
  title: "Óculos Infantis | Nv Óticas",
  description:
    "Confira a coleção infantil da Nv Óticas, com armações flexíveis e coloridas para diferentes estilos.",
};

type InfantilPageProps = {
  searchParams: Promise<{ produto?: string | string[] }>;
};

export default async function InfantilPage({ searchParams }: InfantilPageProps) {
  const { produto } = await searchParams;

  return (
    <SiteLayout showHomeLink>
      <main>
        <ProductCollectionView
          collection={getProductCollection("infantil")}
          activeCollection="infantil"
          requestedProductId={Array.isArray(produto) ? produto[0] : produto}
        />
      </main>
    </SiteLayout>
  );
}
