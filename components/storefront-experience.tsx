"use client";

import Link from "next/link";
import type { CSSProperties } from "react";
import {
  ArrowLeft,
  ExternalLink,
  Heart,
  Play,
  Plus,
  ShoppingBag,
  Sparkles,
  Star,
  X,
} from "lucide-react";
import { useMemo, useState } from "react";
import {
  StorefrontCreator,
  StorefrontProduct,
  UGCAsset,
  storefrontCreators,
  storefrontProducts,
  ugcAssets,
} from "../app/storefront/storefront-data";
import styles from "./storefront-experience.module.css";

type ViewMode = "home" | "creator" | "product";

type StorefrontExperienceProps = {
  mode?: ViewMode;
  creator?: StorefrontCreator;
  product?: StorefrontProduct;
  assets?: UGCAsset[];
};

type CartLine = StorefrontProduct & { quantity: number };

function money(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(value);
}

function findCreator(id: string) {
  return storefrontCreators.find((creator) => creator.id === id) ?? storefrontCreators[0];
}

function findProduct(sku: string) {
  return storefrontProducts.find((product) => product.sku === sku);
}

export function StorefrontExperience({
  mode = "home",
  creator,
  product,
  assets,
}: StorefrontExperienceProps) {
  const [cartOpen, setCartOpen] = useState(false);
  const [listing, setListing] = useState<StorefrontProduct | null>(null);
  const [cartLines, setCartLines] = useState<CartLine[]>([]);

  const activeAssets = assets ?? ugcAssets;
  const heroAsset = activeAssets[0] ?? ugcAssets[0];
  const heroCreator = findCreator(heroAsset.creatorId);

  const cartTotal = useMemo(
    () => cartLines.reduce((total, line) => total + line.price * line.quantity, 0),
    [cartLines],
  );

  function addToCart(nextProduct: StorefrontProduct) {
    setCartLines((lines) => {
      const existing = lines.find((line) => line.sku === nextProduct.sku);
      if (existing) {
        return lines.map((line) =>
          line.sku === nextProduct.sku ? { ...line, quantity: line.quantity + 1 } : line,
        );
      }

      return [...lines, { ...nextProduct, quantity: 1 }];
    });
    setCartOpen(true);
  }

  function addLook(asset: UGCAsset) {
    asset.linkedSkus.map(findProduct).filter(Boolean).forEach((linkedProduct) => {
      addToCart(linkedProduct as StorefrontProduct);
    });
  }

  return (
    <main className={styles.pageShell}>
      <header className={styles.topBar}>
        <Link href="/storefront" className={styles.logoLockup} aria-label="Five Below storefront home">
          <span className={styles.logoMark}>5</span>
          <span>
            <strong>Five Below</strong>
            <small>TikTok UGC Storefront</small>
          </span>
        </Link>
        <nav className={styles.navLinks} aria-label="Storefront demo navigation">
          <Link href="/storefront">Trending</Link>
          <Link href="/storefront/creators/mika">Creators</Link>
          <Link href="/storefront/products/FB-TECH-1001">Products</Link>
        </nav>
        <button className={styles.iconButton} type="button" onClick={() => setCartOpen(true)}>
          <ShoppingBag size={18} />
          <span>{cartLines.reduce((total, line) => total + line.quantity, 0)}</span>
        </button>
      </header>

      {mode === "home" && (
        <>
          <section className={styles.hero}>
            <div className={styles.heroCopy}>
              <span className={styles.kicker}>
                <Sparkles size={16} /> Trending now on TikTok
              </span>
              <h1>Shop creator videos the way customers discover Five Below.</h1>
              <p>
                UGC clips are mapped to eligible products, TikTok Shop listings, and
                shop-the-look bundles for a native marketplace demo.
              </p>
              <div className={styles.heroActions}>
                <button className={styles.primaryButton} type="button" onClick={() => addLook(heroAsset)}>
                  <ShoppingBag size={17} /> Shop this look
                </button>
                <button
                  className={styles.secondaryButton}
                  type="button"
                  onClick={() => setListing(findProduct(heroAsset.linkedSkus[0]) ?? null)}
                >
                  <ExternalLink size={17} /> TikTok listing
                </button>
              </div>
            </div>
            <VideoFeature asset={heroAsset} creator={heroCreator} products={heroAsset.linkedSkus.map(findProduct).filter(Boolean) as StorefrontProduct[]} />
          </section>

          <section className={styles.sectionBand}>
            <SectionHeader eyebrow="Live content" title="Trending TikTok feed" />
            <VideoGrid assets={ugcAssets} onAddLook={addLook} onOpenListing={setListing} />
          </section>

          <section className={styles.creatorStrip}>
            <SectionHeader eyebrow="Creator storefronts" title="Top shoppable creators" />
            <div className={styles.creatorGrid}>
              {storefrontCreators.map((item) => (
                <CreatorCard key={item.id} creator={item} />
              ))}
            </div>
          </section>

          <section className={styles.sectionBand}>
            <SectionHeader eyebrow="Fresh finds" title="Daily drops linked to UGC" />
            <ProductGrid products={storefrontProducts.slice(0, 4)} onAdd={addToCart} onOpenListing={setListing} />
          </section>
        </>
      )}

      {mode === "creator" && creator && (
        <>
          <section className={styles.creatorHero}>
            <Link className={styles.backLink} href="/storefront">
              <ArrowLeft size={16} /> Back to trending
            </Link>
            <div className={styles.creatorHeroInner}>
              <Avatar tone={creator.avatarTone} src={creator.avatarSrc} label={creator.name} size="large" />
              <div>
                <span className={styles.kicker}>Creator storefront</span>
                <h1>{creator.handle}</h1>
                <p>{creator.bio}</p>
                <div className={styles.metricRow}>
                  <Metric label="Followers" value={creator.followers} />
                  <Metric label="Conversion" value={creator.conversion} />
                  <Metric label="Niche" value={creator.niche} />
                </div>
              </div>
            </div>
          </section>
          <section className={styles.sectionBand}>
            <SectionHeader eyebrow="Creator videos" title="Mapped UGC and products" />
            <VideoGrid assets={activeAssets} onAddLook={addLook} onOpenListing={setListing} />
          </section>
          <section className={styles.creatorStrip}>
            <SectionHeader eyebrow="Shop the creator look" title={`More from ${creator.name.split(" ")[0]}`} />
            <ProductGrid
              products={Array.from(new Set(activeAssets.flatMap((asset) => asset.linkedSkus)))
                .map(findProduct)
                .filter(Boolean) as StorefrontProduct[]}
              onAdd={addToCart}
              onOpenListing={setListing}
            />
          </section>
        </>
      )}

      {mode === "product" && product && (
        <>
          <section className={styles.productHero}>
            <Link className={styles.backLink} href="/storefront">
              <ArrowLeft size={16} /> Back to storefront
            </Link>
            <ProductVisual product={product} size="large" />
            <div className={styles.productInfo}>
              <span className={styles.kicker}>{product.category} TikTok Shop mapped</span>
              <h1>{product.title}</h1>
              <p>
                Related creator videos, a mocked TikTok Shop listing, and a Five Below cart
                path share the same UGC-to-product mapping.
              </p>
              <div className={styles.productMeta}>
                <span>{money(product.price)}</span>
                <span><Star size={15} /> {product.rating}</span>
                <span>{product.inventoryStatus}</span>
              </div>
              <div className={styles.tagRow}>
                {product.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
              <div className={styles.heroActions}>
                <button className={styles.primaryButton} type="button" onClick={() => addToCart(product)}>
                  <ShoppingBag size={17} /> Add to Five Below cart
                </button>
                <button className={styles.secondaryButton} type="button" onClick={() => setListing(product)}>
                  <ExternalLink size={17} /> View TikTok listing
                </button>
              </div>
            </div>
          </section>
          <section className={styles.sectionBand}>
            <SectionHeader eyebrow="Related videos" title="TikTok clips selling this item" />
            <VideoGrid assets={activeAssets} onAddLook={addLook} onOpenListing={setListing} />
          </section>
        </>
      )}

      <CartDrawer
        open={cartOpen}
        lines={cartLines}
        total={cartTotal}
        onClose={() => setCartOpen(false)}
        onOpenListing={setListing}
      />
      <ListingModal product={listing} onClose={() => setListing(null)} />
    </main>
  );
}

function SectionHeader({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className={styles.sectionHeader}>
      <span>{eyebrow}</span>
      <h2>{title}</h2>
    </div>
  );
}

function VideoGrid({
  assets,
  onAddLook,
  onOpenListing,
}: {
  assets: UGCAsset[];
  onAddLook: (asset: UGCAsset) => void;
  onOpenListing: (product: StorefrontProduct | null) => void;
}) {
  return (
    <div className={styles.videoGrid}>
      {assets.map((asset) => {
        const creator = findCreator(asset.creatorId);
        const products = asset.linkedSkus.map(findProduct).filter(Boolean) as StorefrontProduct[];

        return (
          <article className={styles.videoCard} key={asset.id}>
            <div className={styles.videoThumb} style={{ "--thumb": asset.thumbnailTone } as CSSProperties}>
              {asset.thumbnailSrc ? <img src={asset.thumbnailSrc} alt="" className={styles.visualImage} /> : null}
              <Play size={34} fill="currentColor" />
              <span>{asset.views}</span>
            </div>
            <div className={styles.cardBody}>
              <div className={styles.creatorLine}>
                <Avatar tone={creator.avatarTone} src={creator.avatarSrc} label={creator.name} />
                <Link href={`/storefront/creators/${creator.id}`}>{creator.handle}</Link>
              </div>
              <h3>{asset.caption}</h3>
              <div className={styles.statusLine}>
                <span>Trend {asset.trendScore}</span>
                <span>{asset.moderationStatus}</span>
              </div>
              <div className={styles.linkedProducts}>
                {products.map((product) => (
                  <Link href={`/storefront/products/${product.sku}`} key={product.sku}>
                    <ProductVisual product={product} />
                    <span>{product.title}</span>
                  </Link>
                ))}
              </div>
              <div className={styles.cardActions}>
                <button type="button" onClick={() => onAddLook(asset)}>
                  <Plus size={16} /> Look
                </button>
                <button type="button" onClick={() => onOpenListing(products[0] ?? null)}>
                  <ExternalLink size={16} /> TikTok
                </button>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}

function ProductGrid({
  products,
  onAdd,
  onOpenListing,
}: {
  products: StorefrontProduct[];
  onAdd: (product: StorefrontProduct) => void;
  onOpenListing: (product: StorefrontProduct) => void;
}) {
  return (
    <div className={styles.productGrid}>
      {products.map((product) => (
        <article className={styles.productCard} key={product.sku}>
          <div className={styles.productPoster}>
            <ProductVisual product={product} size="large" />
            <span className={styles.pricePill}>{money(product.price)}</span>
            <button type="button" onClick={() => onOpenListing(product)}>
              Watch UGC
            </button>
          </div>
          <div className={styles.productCardBody}>
            <Link href={`/storefront/products/${product.sku}`}>{product.title}</Link>
            <span>{product.rating} views of UGC videos</span>
            <button type="button" onClick={() => onAdd(product)}>
              Add to Cart
            </button>
          </div>
        </article>
      ))}
    </div>
  );
}

function VideoFeature({
  asset,
  creator,
  products,
}: {
  asset: UGCAsset;
  creator: StorefrontCreator;
  products: StorefrontProduct[];
}) {
  return (
    <div className={styles.featureCard}>
      <div className={styles.featureVideo} style={{ "--thumb": asset.thumbnailTone } as CSSProperties}>
        {asset.heroSrc ?? asset.thumbnailSrc ? <img src={asset.heroSrc ?? asset.thumbnailSrc} alt="" className={styles.visualImage} /> : null}
        <Play size={48} fill="currentColor" />
        <span>Video ID {asset.tiktokVideoId}</span>
      </div>
      <div className={styles.featureMeta}>
        <div className={styles.creatorLine}>
          <Avatar tone={creator.avatarTone} src={creator.avatarSrc} label={creator.name} />
          <Link href={`/storefront/creators/${creator.id}`}>{creator.handle}</Link>
        </div>
        <strong>{asset.caption}</strong>
        <div className={styles.featureProducts}>
          {products.map((product) => (
            <Link href={`/storefront/products/${product.sku}`} key={product.sku}>
              <ProductVisual product={product} />
              <span>{product.title}</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

function CreatorCard({ creator }: { creator: StorefrontCreator }) {
  return (
    <Link className={styles.creatorCard} href={`/storefront/creators/${creator.id}`}>
      <Avatar tone={creator.avatarTone} src={creator.avatarSrc} label={creator.name} size="large" />
      <div>
        <strong>{creator.handle}</strong>
        <span>{creator.niche}</span>
      </div>
      <div className={styles.creatorStats}>
        <span>{creator.followers} followers</span>
        <span>{creator.conversion} conversion</span>
      </div>
    </Link>
  );
}

function ProductVisual({ product, size = "small" }: { product: StorefrontProduct; size?: "small" | "large" }) {
  return (
    <span
      className={size === "large" ? styles.productVisualLarge : styles.productVisual}
      style={{ "--product": product.swatch } as CSSProperties}
      aria-hidden="true"
    >
      {product.imageSrc ? <img src={product.imageSrc} alt="" className={styles.visualImage} /> : <ShoppingBag size={size === "large" ? 54 : 18} />}
    </span>
  );
}

function Avatar({
  tone,
  src,
  label,
  size = "small",
}: {
  tone: string;
  src?: string;
  label: string;
  size?: "small" | "large";
}) {
  return (
    <span
      className={size === "large" ? styles.avatarLarge : styles.avatar}
      style={{ "--avatar": tone } as CSSProperties}
      aria-hidden="true"
    >
      {src ? <img src={src} alt="" className={styles.visualImage} /> : label.slice(0, 1)}
    </span>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <span className={styles.metric}>
      <strong>{value}</strong>
      <small>{label}</small>
    </span>
  );
}

function CartDrawer({
  open,
  lines,
  total,
  onClose,
  onOpenListing,
}: {
  open: boolean;
  lines: CartLine[];
  total: number;
  onClose: () => void;
  onOpenListing: (product: StorefrontProduct) => void;
}) {
  return (
    <aside className={`${styles.cartDrawer} ${open ? styles.cartDrawerOpen : ""}`} aria-hidden={!open}>
      <div className={styles.drawerHeader}>
        <div>
          <strong>Shop-the-look cart</strong>
          <span>Five Below cart path demo</span>
        </div>
        <button className={styles.iconButton} type="button" onClick={onClose} aria-label="Close cart">
          <X size={18} />
        </button>
      </div>
      {lines.length === 0 ? (
        <div className={styles.emptyState}>
          <ShoppingBag size={34} />
          <p>Add a look from any TikTok video to build a demo cart.</p>
        </div>
      ) : (
        <div className={styles.cartLines}>
          {lines.map((line) => (
            <div className={styles.cartLine} key={line.sku}>
              <ProductVisual product={line} />
              <div>
                <strong>{line.title}</strong>
                <span>{line.quantity} x {money(line.price)}</span>
              </div>
              <button type="button" onClick={() => onOpenListing(line)}>
                TikTok
              </button>
            </div>
          ))}
        </div>
      )}
      <div className={styles.drawerFooter}>
        <span>Total</span>
        <strong>{money(total)}</strong>
      </div>
    </aside>
  );
}

function ListingModal({
  product,
  onClose,
}: {
  product: StorefrontProduct | null;
  onClose: () => void;
}) {
  if (!product) {
    return null;
  }

  return (
    <div className={styles.modalBackdrop} role="dialog" aria-modal="true" aria-label="Mock TikTok listing">
      <div className={styles.listingModal}>
        <button className={styles.closeButton} type="button" onClick={onClose} aria-label="Close listing">
          <X size={18} />
        </button>
        <span className={styles.kicker}>Mocked TikTok Shop listing</span>
        <ProductVisual product={product} size="large" />
        <h2>{product.title}</h2>
        <p>
          Listing {product.tiktokListingId} represents TikTok-native checkout, payment,
          fraud review, and settlement. Five Below receives the order for fulfillment.
        </p>
        <div className={styles.modalFacts}>
          <span>{money(product.price)}</span>
          <span>{product.inventoryStatus}</span>
          <span>{product.category}</span>
        </div>
        <button className={styles.primaryButton} type="button" onClick={onClose}>
          <Heart size={17} /> Save listing
        </button>
      </div>
    </div>
  );
}
