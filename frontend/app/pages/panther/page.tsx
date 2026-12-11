import type { Metadata } from "next";
import ProductCollectionView from "../../../components/product-collection";
import SiteLayout from "../../../components/site-layout";
import { getProductCollection } from "../../../data/product-catalog";

export const metadata: Metadata = {
  title: "Óculos Panther | Nv Óticas",
  description:
    "Conheça os óculos Panther da Nv Óticas, com diferentes cores e opções de lentes polarizadas.",
};

type PantherPageProps = {
  searchParams: Promise<{ produto?: string | string[] }>;
};

export default async function PantherPage({ searchParams }: PantherPageProps) {
  const { produto } = await searchParams;

  return (
    <SiteLayout showHomeLink>
      <main>
        <ProductCollectionView
          collection={getProductCollection("panther")}
          activeCollection="panther"
          requestedProductId={Array.isArray(produto) ? produto[0] : produto}
        />
      </main>
    </SiteLayout>
  );
}
