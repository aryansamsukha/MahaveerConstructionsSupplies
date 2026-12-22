import { Link } from "@tanstack/react-router";
import {
  ArrowUpRight,
  ArrowDown,
  ShieldCheck,
  Layers3,
  Compass,
  Truck,
  MoveUpRight,
  Phone,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  contact,
  images,
  industries,
  projects,
  products,
  solutions,
  supplyProofs,
} from "@/data/catalogue";
import { EnquiryForm } from "./contact";
import {
  BrandMarquee,
  CheckList,
  EnquiryBand,
  FaqSection,
  SectionHeading,
  QuoteLink,
  WorkShowcase,
} from "./shared";
import {
  AnimatedEyebrow,
  MotionReveal,
  MotionStagger,
  MotionStaggerItem,
} from "./motion";
import { SplitTextHeading } from "./SplitTextHeading";
export function HomePage() {
  return (
    <>
      <section className="home-hero">
        <img
          className="cover-image"
          src={images.bridge}
          alt="Cable-stayed concrete bridge under construction across a river"
          fetchPriority="high"
        />
        <div className="hero-shade" />
        <div className="container hero-content">
          <span className="hero-eyebrow">
            <span /> MATERIALS. ENGINEERING. INFRASTRUCTURE.
          </span>
          <SplitTextHeading as="h1">
            Building the
            <br />
            foundation
            <br />
            of <em>progress.</em>
          </SplitTextHeading>
          <p>
            Reliable construction materials and engineering solutions
            <br className="desktop-break" /> for the projects shaping tomorrow.
          </p>
          <div className="hero-actions">
            <Button asChild className="site-button">
              <Link to="/products">
                Explore our products
                <ArrowUpRight />
              </Link>
            </Button>
            <Button asChild variant="inverse" className="site-button">
              <Link to="/contact">
                Discuss your project
                <ArrowUpRight />
              </Link>
            </Button>
          </div>
        </div>
        <div className="hero-bottom container">
          <a href="#introduction">
            <ArrowDown size={15} /> SCROLL TO EXPLORE
          </a>
          <span>FROM THE FIRST POUR. TO THE FINAL FINISH.</span>
          <span className="hero-index">
            01 <i /> 03
          </span>
        </div>
        <div className="vertical-hero-label">A STRONGER TOMORROW STARTS HERE</div>
      </section>
      <div className="capability-strip">
        <div className="container">
          {[
            { icon: ShieldCheck, text: "Quality-led material selection" },
            { icon: Layers3, text: "Comprehensive product solutions" },
            { icon: Compass, text: "Application-focused guidance" },
            { icon: Truck, text: "Project-focused supply" },
          ].map(({ icon: Icon, text }) => (
            <div key={text}>
              <Icon size={21} />
              <span>{text}</span>
            </div>
          ))}
        </div>
      </div>
      <section id="introduction" className="section container intro-section" data-chapter="01 / Approach">
        <div className="intro-image">
          <img
            src={images.building}
            alt="Concrete commercial building and construction crane"
            loading="lazy"
          />
          <div className="image-caption">
            PRECISION IN EVERY DETAIL <MoveUpRight size={18} />
          </div>
        </div>
        <MotionReveal className="intro-copy" delay={0.08}>
          <AnimatedEyebrow>THE MAHAVEER APPROACH</AnimatedEyebrow>
          <SplitTextHeading>
            Strong foundations.
            <br />
            Stronger <em>partnerships.</em>
          </SplitTextHeading>
          <p className="lead">More than materials. A partner in what comes next.</p>
          <p>
            At Mahaveer Construction Suppliers, our focus is simple: connecting your project with
            the right construction materials and engineering solutions.
          </p>
          <p>
            From waterproofing and concrete protection to flooring and civil applications, we bring
            a considered, project-led approach to every requirement.
          </p>
          <Button asChild variant="link" className="text-action">
            <Link to="/about">
              Discover Mahaveer
              <ArrowUpRight />
            </Link>
          </Button>
          <div className="intro-note">
            <span>01 —</span> BUILT AROUND YOUR PROJECT
          </div>
        </MotionReveal>
      </section>
      <section className="section products-section" data-chapter="02 / Products">
        <div className="container">
          <SectionHeading
            label="MATERIALS THAT MAKE A DIFFERENCE"
            title={
              <>
                The right products.
                <br />
                For every <em>stage.</em>
              </>
            }
          >
            <Button asChild variant="link" className="text-action">
              <Link to="/products">
                Explore all products
                <ArrowUpRight />
              </Link>
            </Button>
          </SectionHeading>
          <div className="home-product-grid">
            {products.slice(0, 4).map((p, i) => (
              <Link
                key={p.slug}
                to="/products/$slug"
                params={{ slug: p.slug }}
                className="category-tile"
              >
                <img src={p.image} alt={p.name} loading="lazy" />
                <div className="category-shade" />
                <span className="category-number">0{i + 1}</span>
                <div className="category-caption">
                  <span className="eyebrow">{p.category}</span>
                  <h3>{p.category === "Concrete & Repair" ? "Concrete & repair" : p.category}</h3>
                  <ArrowUpRight />
                </div>
              </Link>
            ))}
          </div>
          <div className="catalogue-footnote">
            <span>Construction materials, selected with purpose.</span>
            <Link to="/products" search={{ category: "Road & Civil" }}>
              Road & civil products
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </section>
      <section className="section solutions-section" data-chapter="03 / Solutions">
        <div className="container solutions-layout">
          <div>
            <AnimatedEyebrow>ENGINEERED AROUND YOUR NEEDS</AnimatedEyebrow>
            <SplitTextHeading>
              Complex challenges.
              <br />
              Considered <em>solutions.</em>
            </SplitTextHeading>
            <p>
              Every structure has different demands. Explore material solutions shaped around the
              application, the environment and the project.
            </p>
            <Button asChild variant="inverse" className="site-button">
              <Link to="/solutions">
                Explore our solutions
                <ArrowUpRight />
              </Link>
            </Button>
            <img
              src={images.repair}
              alt="Construction professional repairing a concrete structure"
              loading="lazy"
            />
          </div>
          <div className="solution-list">
            {solutions.map((s, i) => (
              <Link to="/solutions/$slug" params={{ slug: s.slug }} key={s.slug}>
                <span className="solution-number">0{i + 1}</span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.description}</p>
                </div>
                <ArrowUpRight size={22} />
              </Link>
            ))}
          </div>
        </div>
      </section>
      <BrandMarquee />
      <section className="section industry-section">
        <div className="container">
          <SectionHeading
            label="BUILT FOR THE WORLD AROUND US"
            title={
              <>
                Across sectors.
                <br />
                Beyond <em>expectations.</em>
              </>
            }
          >
            <Button asChild variant="link" className="text-action">
              <Link to="/industries">
                Industries we serve
                <ArrowUpRight />
              </Link>
            </Button>
          </SectionHeading>
          <div className="industry-home-grid">
            {industries.slice(0, 3).map((s, i) => (
              <Link to="/industries" key={s.title}>
                <img src={s.image} alt={s.title} loading="lazy" />
                <span>
                  0{i + 1} / {s.title}
                  <ArrowUpRight size={20} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="section container">
        <SectionHeading
          label="MATERIALS IN CONTEXT"
          title={
            <>
              Where possibilities take <em>shape.</em>
            </>
          }
        >
          <Button asChild variant="link" className="text-action">
            <Link to="/projects">
              View project applications
              <ArrowUpRight />
            </Link>
          </Button>
        </SectionHeading>
        <div className="project-home-grid">
          {projects.slice(0, 2).map((p) => (
            <Link
              to="/projects/$slug"
              params={{ slug: p.slug }}
              key={p.slug}
              className="project-card"
            >
              <div className="project-photo">
                <img src={p.image} alt={p.title} loading="lazy" />
                <span className="sample-label">ILLUSTRATIVE PROJECT</span>
              </div>
              <div className="project-caption">
                <div>
                  <span className="eyebrow">{p.sector}</span>
                  <h3>{p.title}</h3>
                </div>
                <ArrowUpRight size={24} />
              </div>
            </Link>
          ))}
        </div>
      </section>
      <WorkShowcase limit={6} />
      <section className="strength-section">
        <div className="container">
          <AnimatedEyebrow>WHAT WE STAND FOR</AnimatedEyebrow>
          <SplitTextHeading>
            Good materials are the start.
            <br />
            Trust is the <em>foundation.</em>
          </SplitTextHeading>
          <MotionStagger className="strength-grid">
            {[
              {
                title: "Quality, considered.",
                text: "A focus on appropriate materials and compatibility with your project requirements.",
              },
              {
                title: "Knowledge, applied.",
                text: "A practical approach to understanding the application before selecting the solution.",
              },
              {
                title: "Partnership, valued.",
                text: "Clear conversations and an attentive approach to your construction supply needs.",
              },
              {
                title: "Progress, together.",
                text: "Supporting the people and projects shaping the built environment.",
              },
            ].map((s, i) => (
              <MotionStaggerItem key={s.title}>
                <span>0{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </MotionStaggerItem>
            ))}
          </MotionStagger>
        </div>
      </section>
      <section className="section container supply-proof-section" data-chapter="05 / Supply Proof">
        <SectionHeading
          label="LARGE-SCALE SUPPLY & TECHNICAL SUPPORT"
          title={
            <>
              Built for project scale.
              <br />
              Backed by <em>guidance.</em>
            </>
          }
        >
          <QuoteLink>Discuss your BOQ</QuoteLink>
        </SectionHeading>
        <MotionStagger className="supply-proof-grid">
          {supplyProofs.map((item) => (
            <MotionStaggerItem key={item.label} className="supply-proof-card">
              <div className="supply-proof-photo">
                <img src={item.image} alt={item.alt} loading="lazy" />
                <div className="supply-proof-badge">
                  <strong>{item.metric}</strong>
                  <span>{item.label}</span>
                </div>
              </div>
              <div className="supply-proof-body">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </MotionStaggerItem>
          ))}
        </MotionStagger>
      </section>
      <BrandMarquee compact />
      <FaqSection />
      <section className="section muted-section home-enquiry-section" data-chapter="06 / Enquiry">
        <div className="container home-enquiry-grid">
          <MotionReveal className="home-enquiry-copy">
            <AnimatedEyebrow>QUICK ENQUIRY &amp; BOQ DESK</AnimatedEyebrow>
            <SplitTextHeading>
              Need pricing, TDS,
              <br />
              or bulk <em>dispatch?</em>
            </SplitTextHeading>
            <p className="lead">
              Send your project requirement directly or visit our Contact page for full support.
            </p>
            <CheckList
              items={[
                "Same-day quotation support for BOQ & bulk quantities",
                "Multi-brand sourcing across Fosroc, Sika, Dr. Fixit, MYK Arment, JK Tylo & Roff",
                "Technical data sheets (TDS) and application compatibility guidance",
              ]}
            />
            <div className="home-enquiry-actions">
              <Button asChild variant="outline" className="site-button">
                <Link to="/contact">
                  Visit Contact Us page
                  <ArrowUpRight />
                </Link>
              </Button>
              <a className="home-enquiry-phone" href={contact.phoneHref}>
                <Phone size={16} />
                <span>{contact.phone}</span>
              </a>
            </div>
          </MotionReveal>
          <MotionReveal delay={0.1}>
            <EnquiryForm />
          </MotionReveal>
        </div>
      </section>
      <EnquiryBand />
    </>
  );
}
