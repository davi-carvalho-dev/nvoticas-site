"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { MouseEvent, TransitionEvent } from "react";
import type {
  ProductCollection,
  ProductCollectionId,
  ProductVariant,
} from "../data/product-catalog";

type ProductCollectionProps = {
  collection: ProductCollection;
  activeCollection: ProductCollectionId;
  requestedProductId?: string;
};

const collectionPaths: Record<ProductCollectionId, string> = {
  tokai: "/pages/tokai.html",
  infantil: "/pages/infantil.html",
  panther: "/pages/panther.html",
};

const collectionOrder: ProductCollectionId[] = ["tokai", "infantil", "panther"];
const collectionLabels: Record<ProductCollectionId, string> = {
  tokai: "Tokai",
  infantil: "Infantil",
  panther: "Panther",
};

function formatPrice(value: number) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value);
}

export default function ProductCollectionView({
  collection,
  activeCollection,
  requestedProductId,
}: ProductCollectionProps) {
  const router = useRouter();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [isEntering, setIsEntering] = useState(true);
  const [isLeaving, setIsLeaving] = useState(false);
  const [pendingPath, setPendingPath] = useState<string | null>(null);
  const [activeGroupId, setActiveGroupId] = useState<string | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<ProductVariant | null>(null);
  const availableGroups = collection.groups.filter((group) => group.variants.length > 0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setIsEntering(false);
      return;
    }

    let secondFrame = 0;
    const firstFrame = window.requestAnimationFrame(() => {
      secondFrame = window.requestAnimationFrame(() => setIsEntering(false));
    });

    return () => {
      window.cancelAnimationFrame(firstFrame);
      window.cancelAnimationFrame(secondFrame);
    };
  }, []);

  useEffect(() => {
    setActiveGroupId(null);
  }, [collection.id]);

  useEffect(() => {
    if (!pendingPath) return;

    const fallback = window.setTimeout(() => router.push(pendingPath), 520);
    return () => window.clearTimeout(fallback);
  }, [pendingPath, router]);

  useEffect(() => {
    if (!requestedProductId) return;

    const variant = collection.groups
      .flatMap((group) => group.variants)
      .find((item) => item.id === requestedProductId);

    if (variant) setSelectedProduct(variant);
  }, [collection, requestedProductId]);

  useEffect(() => {
    if (selectedProduct && !dialogRef.current?.open) {
      dialogRef.current?.showModal();
    }
  }, [selectedProduct]);

  function handleCollectionNavigation(event: MouseEvent<HTMLAnchorElement>) {
    const link = event.currentTarget;
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      link.target === "_blank" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const destination = new URL(link.href, window.location.href);
    if (destination.pathname === window.location.pathname || isLeaving) return;

    event.preventDefault();
    setIsLeaving(true);
    setPendingPath(`${destination.pathname}${destination.search}${destination.hash}`);
  }

  function handleCollectionTransitionEnd(event: TransitionEvent<HTMLElement>) {
    if (
      event.target === event.currentTarget &&
      event.propertyName === "opacity" &&
      pendingPath
    ) {
      router.push(pendingPath);
      setPendingPath(null);
    }
  }

  function openProduct(variant: ProductVariant) {
    setSelectedProduct(variant);
  }

  function closeProductDialog() {
    dialogRef.current?.close();
  }

  const collectionNavClasses = [
    "collection-island",
    isEntering ? "is-entering" : "",
    isLeaving ? "is-leaving" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <section className="product-container" aria-labelledby={`${collection.id}-title`}>
      <div className="section-heading">
        <div>
          <p className="eyebrow">Coleção Nv Óticas</p>
          <h1 id={`${collection.id}-title`}>{collection.title}</h1>
        </div>
        <p>
          {collection.id === "tokai" &&
            "Explore diferentes estilos, cores e modelos da coleção Tokai."}
          {collection.id === "infantil" &&
            "Armações infantis em diferentes formatos, cores e estilos."}
          {collection.id === "panther" &&
            "Explore a coleção Panther e suas opções de cores e lentes polarizadas."}
        </p>
      </div>

      <nav
        className={collectionNavClasses}
        aria-label="Navegação entre coleções"
        onTransitionEnd={handleCollectionTransitionEnd}
      >
        {collectionOrder.map((collectionId) => (
          <Link
            key={collectionId}
            href={collectionPaths[collectionId]}
            aria-current={activeCollection === collectionId ? "page" : undefined}
            onClick={handleCollectionNavigation}
          >
            {collectionLabels[collectionId]}
          </Link>
        ))}
      </nav>

      <nav className="product-group-filters" aria-label={`Filtros de ${collection.title}`}>
        <button
          type="button"
          aria-pressed={activeGroupId === null}
          onClick={() => setActiveGroupId(null)}
        >
          Todos
        </button>
        {availableGroups.map((group) => (
          <button
            key={group.id}
            type="button"
            aria-pressed={activeGroupId === group.id}
            onClick={() => setActiveGroupId(group.id)}
          >
            {group.shortcut}
          </button>
        ))}
      </nav>

      <div className="products-grid">
        {availableGroups
          .filter((group) => activeGroupId === null || group.id === activeGroupId)
          .map((group) => (
            <section
              className="product-group"
              id={`${collection.id}-${group.id}`}
              key={group.id}
              aria-labelledby={`${collection.id}-${group.id}-title`}
            >
              <div className="product-group-heading">
                <h2 id={`${collection.id}-${group.id}-title`}>{group.title}</h2>
                <p>
                  {group.variants.length} {group.variants.length === 1 ? "cor" : "cores"}
                </p>
              </div>
              <div className="products-grid">
                {group.variants.map((variant) => (
                  <article className="products-cards" key={variant.id} data-product-id={variant.id}>
                    <div className="products-cards-image" style={{ position: "relative" }}>
                      <Image
                        src={`/img/oculos/${variant.images.front}`}
                        alt={variant.alt}
                        fill
                        sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 33vw"
                        loading="lazy"
                      />
                    </div>
                    <div className="products-cards-copy">
                      <h3>{variant.title}</h3>
                      <p>{variant.description}</p>
                      <div className="products-cards-actions">
                        <span className="products-cards-price">{formatPrice(variant.price)}</span>
                        <button
                          className="products-cards-details"
                          type="button"
                          aria-label={`Ver detalhes de ${variant.title}`}
                          onClick={() => openProduct(variant)}
                        >
                          Ver detalhes
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          ))}
      </div>

      <dialog
        ref={dialogRef}
        className="product-dialog"
        aria-labelledby="product-dialog-title"
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            event.preventDefault();
            closeProductDialog();
          }
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeProductDialog();
        }}
        onClose={() => setSelectedProduct(null)}
      >
        {selectedProduct && (
          <div className="product-dialog-content">
            <button
              className="product-dialog-close"
              type="button"
              aria-label="Fechar detalhes"
              onClick={closeProductDialog}
            >
              ×
            </button>
            <img
              className="product-dialog-image"
              src={`/img/oculos/${selectedProduct.images.front}`}
              alt={selectedProduct.alt}
            />
            <div className="product-dialog-copy">
              <p className="eyebrow">Detalhes do produto</p>
              <h2 id="product-dialog-title">{selectedProduct.title}</h2>
              <p className="product-dialog-description">{selectedProduct.description}</p>
              <p className="product-dialog-note">
                Consulte disponibilidade, opções de lentes e condições com nossa equipe.
              </p>
              <p className="product-dialog-price">{formatPrice(selectedProduct.price)}</p>
              <a
                className="product-dialog-whatsapp"
                href={`https://wa.me/5521999340647?text=${encodeURIComponent(
                  `Olá! Gostaria de saber mais sobre ${selectedProduct.title}, na cor ${selectedProduct.colorName}, anunciado por ${formatPrice(selectedProduct.price)}.`,
                )}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Consultar pelo WhatsApp
              </a>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
