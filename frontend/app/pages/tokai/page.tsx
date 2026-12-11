import type { Metadata } from "next";
import ProductCollectionView from "../../../components/product-collection";
import SiteLayout from "../../../components/site-layout";
import { getProductCollection } from "../../../data/product-catalog";

export const metadata: Metadata = {
  title: "Armações Tokai | Nv Óticas",
  description: "Conheça os modelos de armações Tokai da Nv Óticas, em diferentes estilos e cores.",
};

type TokaiPageProps = {
  searchParams: Promise<{ produto?: string | string[] }>;
};

export default async function TokaiPage({ searchParams }: TokaiPageProps) {
  const { produto } = await searchParams;

  return (
    <SiteLayout showHomeLink>
      <main>
        <ProductCollectionView
          collection={getProductCollection("tokai")}
          activeCollection="tokai"
          requestedProductId={Array.isArray(produto) ? produto[0] : produto}
        />
      </main>
    </SiteLayout>
  );
}
