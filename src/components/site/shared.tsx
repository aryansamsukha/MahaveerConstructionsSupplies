import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Pause,
  Play,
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
import { useEffect, useState, type ReactNode } from "react";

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

const CATEGORY_INSIGHTS: Record<string, { summary: string; brands: string }> = {
  "Liquid Membrane": {
    summary:
      "Seamless elastomeric & APP torch-on membranes bridge hairline structural cracks and resist UV and standing water.",
    brands: "Fosroc · Sika · Dr. Fixit",
  },
  "Terrace Waterproofing": {
    summary:
      "Multi-coat polymer-modified cementitious slurries and parapet coving seal the entire roof deck before screed.",
    brands: "Dr. Fixit · Fosroc · MYK Arment",
  },
  "Wet Area & Basement": {
    summary:
      "Mechanical chipping, pipe-sleeve grouting, and dado-wall coatings prevent dampness and seepage in sunken slabs and corridors.",
    brands: "Sika · MYK Arment · Roff · JK Tylo",
  },
  "Ponding Test & Geotextile": {
    summary:
      "Every waterproofed slab undergoes compartmentalized standing-water ponding tests and geotextile fleece protection before finishing.",
    brands: "Fosroc · Sika · Dr. Fixit",
  },
};

export function WorkShowcase({
  isHome = false,
}: {
  limit?: number;
  showFilters?: boolean;
  isHome?: boolean;
}) {
  const [activeCategory, setActiveCategory] = useState<string>("All Applications");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const items =
    activeCategory === "All Applications"
      ? workGallery
      : workGallery.filter((item) => item.category === activeCategory);

  const safeIndex = items.length ? currentIndex % items.length : 0;
  const activePhoto = items[safeIndex] ?? workGallery[0];
  const insight = CATEGORY_INSIGHTS[activePhoto.category] ?? CATEGORY_INSIGHTS["Terrace Waterproofing"];

  useEffect(() => {
    if (!autoPlay || lightboxOpen || items.length <= 1) return;
    const timer = window.setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % items.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [autoPlay, lightboxOpen, items.length]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (!lightboxOpen) return;
      if (e.key === "Escape") setLightboxOpen(false);
      if (e.key === "ArrowRight") setCurrentIndex((prev) => (prev + 1) % items.length);
      if (e.key === "ArrowLeft") {
        setCurrentIndex((prev) => (prev - 1 + items.length) % items.length);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxOpen, items.length]);

  const goPrev = () => {
    setAutoPlay(false);
    setCurrentIndex((prev) => (prev - 1 + items.length) % items.length);
  };
  const goNext = () => {
    setAutoPlay(false);
    setCurrentIndex((prev) => (prev + 1) % items.length);
  };

  return (
    <section className="section container work-showcase-section">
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
              Explore full project showcase
              <ArrowUpRight />
            </Link>
          </Button>
        ) : (
          <QuoteLink>Discuss your site</QuoteLink>
        )}
      </SectionHeading>

      <div className="work-filter-bar" role="tablist" aria-label="Filter site application stages">
        {WORK_CATEGORIES.map((cat) => {
          const count =
            cat === "All Applications"
              ? workGallery.length
              : workGallery.filter((i) => i.category === cat).length;
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={activeCategory === cat}
              className={`work-filter-pill ${activeCategory === cat ? "is-active" : ""}`}
              onClick={() => {
                setActiveCategory(cat);
                setCurrentIndex(0);
              }}
            >
              <span>{cat}</span>
              <i className="work-filter-count">{count}</i>
            </button>
          );
        })}
      </div>

      <div className="work-slider-shell">
        <div className="work-slider-stage">
          <AnimatePresence mode="wait">
            <motion.div
              key={activePhoto.id}
              className="work-slider-media"
              initial={{ opacity: 0, scale: 1.02 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              <img src={activePhoto.src} alt={activePhoto.title} />
            </motion.div>
          </AnimatePresence>

          <div className="work-slider-badge">
            <span>
              {String(safeIndex + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
            </span>
          </div>

          <button
            type="button"
            className="work-stage-zoom"
            aria-label={`Inspect ${activePhoto.title} fullscreen`}
            onClick={() => setLightboxOpen(true)}
          >
            <Maximize2 size={16} />
            <span>Expand</span>
          </button>

          <div className="work-stage-arrows">
            <button type="button" onClick={goPrev} aria-label="Previous application photo">
              <ChevronLeft size={20} />
            </button>
            <button type="button" onClick={goNext} aria-label="Next application photo">
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        <div className="work-slider-panel">
          <div className="work-slider-panel-top">
            <span className="eyebrow">{activePhoto.category}</span>
            <h3>{activePhoto.title}</h3>
            <p className="work-slider-desc">{activePhoto.application}</p>
          </div>

          <div className="work-slider-insight">
            <span className="work-insight-label">WHY THIS STAGE MATTERS</span>
            <p>{insight.summary}</p>
            <div className="work-insight-brands">
              <span>COMPATIBLE BRANDS</span>
              <strong>{insight.brands}</strong>
            </div>
          </div>

          <div className="work-slider-controls">
            <Button asChild className="site-button">
              <Link to="/contact" search={{ product: activePhoto.title }}>
                Enquire about this system
                <ArrowUpRight />
              </Link>
            </Button>
            <button
              type="button"
              className="work-autoplay-btn"
              onClick={() => setAutoPlay((p) => !p)}
              aria-label={autoPlay ? "Pause slider" : "Play slider"}
            >
              {autoPlay ? <Pause size={15} /> : <Play size={15} />}
              <span>{autoPlay ? "Auto-sliding" : "Paused"}</span>
            </button>
          </div>
        </div>
      </div>

      <div className="work-filmstrip" aria-label="Site photo thumbnails">
        {items.map((photo, idx) => (
          <button
            key={photo.id}
            type="button"
            className={`work-thumb ${idx === safeIndex ? "is-active" : ""}`}
            onClick={() => {
              setAutoPlay(false);
              setCurrentIndex(idx);
            }}
            aria-label={`Select ${photo.title}`}
          >
            <img src={photo.src} alt={photo.title} loading="lazy" />
            <span>{photo.title}</span>
          </button>
        ))}
      </div>

      {lightboxOpen && (
        <div
          className="work-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          onClick={() => setLightboxOpen(false)}
        >
          <div className="work-lightbox-inner" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="work-lightbox-close"
              aria-label="Close photo preview"
              onClick={() => setLightboxOpen(false)}
            >
              <X size={20} />
            </button>
            <button
              type="button"
              className="work-lightbox-nav is-prev"
              aria-label="Previous photo"
              onClick={goPrev}
            >
              <ChevronLeft size={22} />
            </button>
            <img src={activePhoto.src} alt={activePhoto.title} />
            <button
              type="button"
              className="work-lightbox-nav is-next"
              aria-label="Next photo"
              onClick={goNext}
            >
              <ChevronRight size={22} />
            </button>
            <div className="work-lightbox-caption">
              <span className="eyebrow">
                {safeIndex + 1} / {items.length} — {activePhoto.category}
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
