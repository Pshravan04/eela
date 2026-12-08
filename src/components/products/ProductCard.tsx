"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Heart, Check, Plus } from "lucide-react";
import type { Product } from "@/types";
import { formatINR } from "@/lib/format";
import { useEelaStore } from "@/store/useStore";
import { useHydrated } from "@/hooks/useHydrated";
import { animateProductToBag } from "@/lib/animateProductToBag";
import { playAddToBagSound } from "@/lib/sound";
import { cn } from "@/lib/utils";

interface ProductCardProps {
  product: Product;
  priority?: boolean;
}

export function ProductCard({ product, priority = false }: ProductCardProps) {
  const mounted = useHydrated();
  const [justAdded, setJustAdded] = useState(false);
  const [isAdding, setIsAdding] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const imageBoxRef = useRef<HTMLDivElement>(null);
  const activeAnimationRef = useRef<(() => void) | null>(null);

  const wishlist = useEelaStore((s) => s.wishlist);
  const toggleWishlist = useEelaStore((s) => s.toggleWishlist);
  const addToCart = useEelaStore((s) => s.addToCart);
  const showBagConfirmation = useEelaStore((s) => s.showBagConfirmation);
  const soundEnabled = useEelaStore((s) => s.soundEnabled);

  useEffect(() => {
    return () => {
      activeAnimationRef.current?.();
      activeAnimationRef.current = null;
    };
  }, []);

  const isWishlisted = mounted && wishlist.includes(product.id);
  const primaryImage = product.images[0];
  const secondaryImage = product.images[1] || product.images[0];

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (isAdding) return;

    if (!product.inStock) {
      setErrorMsg("Out of stock");
      setTimeout(() => setErrorMsg(null), 2000);
      return;
    }

    setIsAdding(true);
    setErrorMsg(null);

    const added = addToCart(
      {
        productId: product.id,
        slug: product.slug,
        name: product.name,
        price: product.price,
        image: primaryImage,
        variantName: product.variants[0]?.name ?? "Standard",
      },
      1,
      { openDrawer: false, silent: true }
    );

    if (!added) {
      setErrorMsg("Unable to add");
      setTimeout(() => setErrorMsg(null), 2000);
      setIsAdding(false);
      return;
    }

    const sourceEl = imageBoxRef.current;
    const targetEl = document.getElementById("eela-bag-button");

    if (!sourceEl) {
      if (soundEnabled) playAddToBagSound();
      showBagConfirmation(product.name);
      setIsAdding(false);
      setJustAdded(true);
      setTimeout(() => setJustAdded(false), 1600);
      return;
    }

    activeAnimationRef.current?.();
    activeAnimationRef.current = animateProductToBag({
      sourceElement: sourceEl,
      targetElement: targetEl,
      productImage: primaryImage,
      productName: product.name,
      category: product.category,
      onComplete: () => {
        activeAnimationRef.current = null;
        if (soundEnabled) playAddToBagSound();
        showBagConfirmation(product.name);
        setIsAdding(false);
        setJustAdded(true);
        setTimeout(() => setJustAdded(false), 1600);
      },
      onError: () => {
        activeAnimationRef.current = null;
        setIsAdding(false);
      },
    });
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product.id);
  };

  return (
    <article className="group flex flex-col">
      <div
        ref={imageBoxRef}
        className="relative aspect-[4/5] w-full overflow-hidden bg-cream"
      >
        <Link
          href={`/product/${product.slug}`}
          className="block w-full h-full relative"
          aria-label={`View ${product.name}`}
        >
          <Image
            src={primaryImage}
            alt={product.name}
            fill
            priority={priority}
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover transition-all duration-700 ease-out group-hover:scale-[1.03]"
          />
          {secondaryImage !== primaryImage && (
            <Image
              src={secondaryImage}
              alt={`${product.name} editorial view`}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="object-cover opacity-0 transition-opacity duration-700 ease-out group-hover:opacity-100 group-hover:scale-[1.03]"
            />
          )}
          {/* Subtle diagonal light sheen on hover */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out bg-gradient-to-r from-transparent via-ivory/25 to-transparent -skew-x-12"
          />
        </Link>

        {/* Subtle Badge */}
        {(product.isNewArrival || product.isBestseller) && (
          <span className="pointer-events-none absolute top-3 left-3 bg-ivory/90 backdrop-blur-sm px-2.5 py-1 text-[9px] tracking-[0.2em] uppercase text-espresso">
            {product.isNewArrival ? "New" : "Bestseller"}
          </span>
        )}

        {/* Wishlist Button */}
        <button
          type="button"
          onClick={handleWishlist}
          aria-label={
            isWishlisted
              ? `Remove ${product.name} from wishlist`
              : `Add ${product.name} to wishlist`
          }
          className={cn(
            "absolute top-3 right-3 w-8 h-8 flex items-center justify-center rounded-full transition-all duration-300 cursor-pointer",
            isWishlisted
              ? "bg-espresso text-ivory"
              : "bg-ivory/85 text-soft-black/75 hover:bg-ivory hover:text-soft-black"
          )}
        >
          <Heart
            className={cn(
              "w-3.5 h-3.5 stroke-[1.6]",
              isWishlisted && "fill-current"
            )}
          />
        </button>

        {/* Quick Add Bar */}
        <div className="absolute inset-x-3 bottom-3 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 ease-out hidden sm:block">
          <button
            type="button"
            onClick={handleQuickAdd}
            disabled={isAdding || !product.inStock}
            className={cn(
              "w-full py-2.5 bg-ivory/95 backdrop-blur-md text-soft-black hover:bg-espresso hover:text-ivory text-[10px] tracking-[0.2em] uppercase transition-colors flex items-center justify-center gap-1.5 shadow-sm",
              isAdding || !product.inStock
                ? "opacity-75 cursor-not-allowed"
                : "cursor-pointer"
            )}
          >
            {errorMsg ? (
              <span>{errorMsg}</span>
            ) : isAdding ? (
              <span>Adding...</span>
            ) : justAdded ? (
              <>
                <Check className="w-3 h-3" /> Added to Bag
              </>
            ) : !product.inStock ? (
              <span>Out of Stock</span>
            ) : (
              <>
                <Plus className="w-3 h-3" /> Quick Add
              </>
            )}
          </button>
        </div>
      </div>

      {/* Details */}
      <div className="pt-3.5 space-y-1">
        <div className="flex items-baseline justify-between gap-2">
          <Link
            href={`/product/${product.slug}`}
            className="font-serif text-[18px] leading-snug text-soft-black hover:text-gold transition-colors truncate"
          >
            {product.name}
          </Link>
          <div className="flex items-baseline gap-1.5 shrink-0">
            <span className="text-[13px] text-soft-black">
              {formatINR(product.price)}
            </span>
            {product.originalPrice && (
              <span className="text-[11px] text-muted-foreground line-through">
                {formatINR(product.originalPrice)}
              </span>
            )}
          </div>
        </div>
        <div className="flex items-center justify-between gap-2">
          <p className="text-[11px] text-muted-foreground tracking-wide truncate">
            {product.material}
          </p>
          <button
            type="button"
            onClick={handleQuickAdd}
            disabled={isAdding || !product.inStock}
            className="sm:hidden text-[10px] tracking-[0.16em] uppercase text-espresso underline underline-offset-4 cursor-pointer disabled:opacity-60"
          >
            {errorMsg ? errorMsg : isAdding ? "Adding..." : justAdded ? "Added" : "+ Bag"}
          </button>
        </div>
      </div>
    </article>
  );
}
