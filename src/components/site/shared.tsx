import { Link } from "@tanstack/react-router";
import {
  ArrowUpRight,
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { brands, faqs, products, workGallery, type Product } from "@/data/catalogue";
import { AnimatedEyebrow, MotionReveal, MotionStagger, MotionStaggerItem } from "./motion";
import { SplitTextHeading } from "./SplitTextHeading";
import { useEffect, useRef, useState, type ReactNode } from "react";

export function QuoteLink({
  children = "Request a quote",
  variant = "default",
}: {
  children?: ReactNode;
  variant?: "default" | "outline" | "inverse";
}) {
  return (
    <Button asChild variant={variant} className="site-button">
      <Link to="/contact">
        {children}
        <ArrowUpRight />
      </Link>
    </Button>
  );
}
export function SectionHeading({
  label,
  title,
  children,
}: {
  label: string;
  title: ReactNode;
  children?: ReactNode;
}) {
  return (
    <div className="section-heading">
      <div>
        <AnimatedEyebrow>{label}</AnimatedEyebrow>
        <SplitTextHeading>
          {typeof title === "string" ? title.replace(/\\n/g, "\n") : title}
        </SplitTextHeading>
      </div>
      {children && <MotionReveal delay={0.12}>{children}</MotionReveal>}
    </div>
  );
}
export function PageHero({
  label,
  title,
  description,
  image,
}: {
  label: string;
  title: string;
  description: string;
  image?: string;
}) {
  return (
    <section className={`page-hero ${image ? "page-hero-image" : ""}`}>
      {image && <img className="cover-image" src={image} alt={label} />}
      <div className="container page-hero-content">
        <div className="breadcrumb">
          <Link to="/">Home</Link>
          <ChevronRight size={12} />
          <span>{label}</span>
        </div>
        <span className="eyebrow">MAHAVEER CONSTRUCTION SUPPLIERS</span>
        <SplitTextHeading as="h1">{title.replace(/\\n/g, "\n")}</SplitTextHeading>
        <p>{description}</p>
      </div>
    </section>
  );
}
export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="product-card">
      <Link to="/products/$slug" params={{ slug: product.slug }} className="product-photo">
        <img src={product.image} alt={product.name} loading="lazy" />
        <span className="photo-arrow">
          <ArrowUpRight size={20} />
        </span>
      </Link>
      <div className="product-info">
        <span className="eyebrow">{product.category}</span>
        <h3>
          <Link to="/products/$slug" params={{ slug: product.slug }}>
            {product.name}
          </Link>
        </h3>
        <p>{product.description}</p>
        <div className="product-actions">
          <Link to="/products/$slug" params={{ slug: product.slug }}>
            View details <ArrowRight size={14} />
          </Link>
          <Link to="/contact" search={{ product: product.name }}>
            Enquire <ArrowUpRight size={14} />
          </Link>
        </div>
      </div>
    </article>
  );
}
export function RelatedProducts({
  categories,
  exclude,
}: {
  categories: string[];
  exclude?: string;
}) {
  const items = products
    .filter((p) => categories.includes(p.category) && p.slug !== exclude)
    .slice(0, 3);
  return (
    <section className="section container">
      <SectionHeading label="MATERIALS FOR YOUR PROJECT" title="Related products" />
      <div className="product-grid">
        {items.map((p) => (
          <ProductCard key={p.slug} product={p} />
        ))}
      </div>
    </section>
  );
}
export function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="check-list">
      {items.map((item) => (
        <li key={item}>
          <Check size={17} />
          {item}
        </li>
      ))}
    </ul>
  );
}
export function BrandMarquee({ compact = false }: { compact?: boolean }) {
  const items = [...brands, ...brands];

  return (
    <section
      className={`brand-marquee-section ${compact ? "is-compact" : ""}`}
      data-chapter={compact ? undefined : "04 / Brands"}
    >
      <div className="container brand-marquee-head">
        <div>
          <AnimatedEyebrow>TRUSTED BRAND PARTNERS</AnimatedEyebrow>
          <SplitTextHeading as="h3">
            {compact ? (
              <>
                Materials from leading <em>manufacturers.</em>
              </>
            ) : (
              <>
                Quality. Reliability. <em>Performance.</em>
              </>
            )}
          </SplitTextHeading>
        </div>
        <Button asChild variant="link" className="text-action">
          <Link to="/brands">
            Explore all brands
            <ArrowUpRight />
          </Link>
        </Button>
      </div>
      <div className="brand-marquee" aria-label="Partner brands slider">
        <div className="brand-marquee-track is-left">
          {items.map((b, idx) => (
            <Link
              key={`${b.slug}-${idx}`}
              to="/brands"
              className="brand-marquee-tile"
              aria-label={b.name}
              aria-hidden={idx >= brands.length}
              tabIndex={idx >= brands.length ? -1 : undefined}
            >
              <img src={b.logo} alt={b.name} loading="lazy" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
export function FaqSection() {
  return (
    <section className="section container faq-section">
      <div className="faq-layout">
        <MotionReveal className="faq-intro">
          <AnimatedEyebrow>FREQUENTLY ASKED QUESTIONS</AnimatedEyebrow>
          <SplitTextHeading>
            Clear answers for
            <br />
            project <em>teams.</em>
          </SplitTextHeading>
          <p>
            Straightforward details on bulk project supply, multi-brand procurement, and technical
            application support.
          </p>
          <QuoteLink>Ask a technical question</QuoteLink>
        </MotionReveal>
        <MotionReveal className="faq-list" delay={0.1}>
          <Accordion type="single" collapsible defaultValue="faq-0">
            {faqs.map((item, i) => (
              <AccordionItem key={item.question} value={`faq-${i}`} className="faq-item">
                <AccordionTrigger className="faq-trigger">
                  <span>
                    <i className="faq-num">0{i + 1}</i>
                    {item.question}
                  </span>
                </AccordionTrigger>
                <AccordionContent className="faq-content">{item.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </MotionReveal>
      </div>
    </section>
  );
}
const WORK_CATEGORIES = [
  "All Applications",
  "Liquid Membrane",
  "Terrace Waterproofing",
  "Wet Area & Basement",
  "Ponding Test & Geotextile",
] as const;

export function WorkShowcase({
  isHome = false,
}: {
  limit?: number;
  showFilters?: boolean;
  isHome?: boolean;
}) {
  const [activeCategory, setActiveCategory] = useState<string>("All Applications");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const items =
    activeCategory === "All Applications"
      ? workGallery
      : workGallery.filter((item) => item.category === activeCategory);

  const indexedItems = items.map((photo, originalIndex) => ({ photo, originalIndex }));
  const half = Math.ceil(indexedItems.length / 2);
  const rawRowOne = indexedItems.slice(0, half);
  const rawRowTwo = indexedItems.slice(half);

  const ensureMin = <T,>(arr: T[], min = 5): T[] => {
    if (arr.length === 0) return indexedItems;
    const out = [...arr];
    while (out.length < min) out.push(...arr);
    return out;
  };

  const rowOneBase = ensureMin(rawRowOne);
  const rowTwoBase = ensureMin(rawRowTwo.length ? rawRowTwo : rawRowOne);
  const rowOne = [...rowOneBase, ...rowOneBase];
  const rowTwo = [...rowTwoBase, ...rowTwoBase];

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") {
        setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % items.length));
      }
      if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + items.length) % items.length,
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, items.length]);

  const activePhoto = lightboxIndex !== null ? items[lightboxIndex] : null;

  return (
    <section className="section work-showcase-section">
      <div className="container">
        <SectionHeading
          label="ON-SITE APPLICATIONS"
          title={
            <>
              Real site work.
              <br />
              Proven <em>usability.</em>
            </>
          }
        >
          {isHome ? (
            <Button asChild variant="link" className="text-action">
              <Link to="/projects">
                All projects
                <ArrowUpRight />
              </Link>
            </Button>
          ) : (
            <QuoteLink>Discuss your site</QuoteLink>
          )}
        </SectionHeading>

        <div className="work-filter-bar" role="tablist" aria-label="Filter site application stages">
          {WORK_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={activeCategory === cat}
              className={`work-filter-pill ${activeCategory === cat ? "is-active" : ""}`}
              onClick={() => {
                setActiveCategory(cat);
                setLightboxIndex(null);
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="work-marquee-rows" aria-label="Dual-row site application slider">
        <div className="work-marquee">
          <div className="work-marquee-track is-right" key={`r1-${activeCategory}`}>
            {rowOne.map(({ photo, originalIndex }, idx) => (
              <article
                key={`r1-${photo.id}-${idx}`}
                className="work-slide-card"
                aria-hidden={idx >= rowOneBase.length}
              >
                <button
                  type="button"
                  className="work-photo-btn"
                  tabIndex={idx >= rowOneBase.length ? -1 : undefined}
                  onClick={() => setLightboxIndex(originalIndex)}
                  aria-label={`View ${photo.title}`}
                >
                  <div className="work-photo-frame">
                    <img src={photo.src} alt={photo.title} loading="lazy" />
                    <span className="work-photo-zoom" aria-hidden="true">
                      <Maximize2 size={15} />
                    </span>
                  </div>
                  <div className="work-photo-info">
                    <span className="eyebrow">{photo.category}</span>
                    <h3>{photo.title}</h3>
                    <p>{photo.application}</p>
                  </div>
                </button>
              </article>
            ))}
          </div>
        </div>

        <div className="work-marquee">
          <div className="work-marquee-track is-left" key={`r2-${activeCategory}`}>
            {rowTwo.map(({ photo, originalIndex }, idx) => (
              <article
                key={`r2-${photo.id}-${idx}`}
                className="work-slide-card"
                aria-hidden={idx >= rowTwoBase.length}
              >
                <button
                  type="button"
                  className="work-photo-btn"
                  tabIndex={idx >= rowTwoBase.length ? -1 : undefined}
                  onClick={() => setLightboxIndex(originalIndex)}
                  aria-label={`View ${photo.title}`}
                >
                  <div className="work-photo-frame">
                    <img src={photo.src} alt={photo.title} loading="lazy" />
                    <span className="work-photo-zoom" aria-hidden="true">
                      <Maximize2 size={15} />
                    </span>
                  </div>
                  <div className="work-photo-info">
                    <span className="eyebrow">{photo.category}</span>
                    <h3>{photo.title}</h3>
                    <p>{photo.application}</p>
                  </div>
                </button>
              </article>
            ))}
          </div>
        </div>
      </div>

      {activePhoto && lightboxIndex !== null && (
        <div
          className="work-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          onClick={() => setLightboxIndex(null)}
        >
          <div className="work-lightbox-inner" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="work-lightbox-close"
              aria-label="Close photo preview"
              onClick={() => setLightboxIndex(null)}
            >
              <X size={20} />
            </button>
            <button
              type="button"
              className="work-lightbox-nav is-prev"
              aria-label="Previous photo"
              onClick={() =>
                setLightboxIndex((lightboxIndex - 1 + items.length) % items.length)
              }
            >
              <ChevronLeft size={22} />
            </button>
            <img src={activePhoto.src} alt={activePhoto.title} />
            <button
              type="button"
              className="work-lightbox-nav is-next"
              aria-label="Next photo"
              onClick={() => setLightboxIndex((lightboxIndex + 1) % items.length)}
            >
              <ChevronRight size={22} />
            </button>
            <div className="work-lightbox-caption">
              <span className="eyebrow">
                {lightboxIndex + 1} / {items.length} — {activePhoto.category}
              </span>
              <h3>{activePhoto.title}</h3>
              <p>{activePhoto.application}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
export function EnquiryBand() {
  return (
    <section className="enquiry-band">
      <div className="container">
        <div>
          <span className="eyebrow">LET’S BUILD SOMETHING THAT LASTS</span>
          <SplitTextHeading>
            Your next project.
            <br />
            Our full attention.
          </SplitTextHeading>
        </div>
        <div>
          <p>
            Tell us what you’re building.
            <br />
            Let’s find the right materials for the job.
          </p>
          <QuoteLink variant="inverse">Discuss your project</QuoteLink>
        </div>
      </div>
    </section>
  );
}
export function pageHead(title: string, description: string) {
  return {
    meta: [
      { title: `${title} | Mahaveer Construction Suppliers` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} | Mahaveer Construction Suppliers` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
