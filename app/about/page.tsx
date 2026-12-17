import Image from "next/image";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faCertificate } from "@fortawesome/free-solid-svg-icons";
import { atelierLedger, atelierMilestones } from "@/data/company";

export default function AboutPage() {
  return (
    <article className="about-page">
      <header className="about-monograph page-gutter" id="top">
        <div className="about-monograph-meta">
          <span className="eyebrow">Aevora Atelier / Textile house</span>
          <span className="eyebrow">Heritage, practice, material</span>
        </div>
        <h1>Made with memory.<br /><em>Kept for a lifetime.</em></h1>
        <div className="about-rule" />
        <span className="about-monograph-index">Monograph 01 — Established 1994</span>
      </header>

      <section className="about-heritage page-gutter">
        <div className="heritage-copy">
          <span className="eyebrow">A practice shaped by place</span>
          <h2>Every cloth carries<br />a point of origin.</h2>
          <p>We believe a textile can hold more than colour and form. It can carry the knowledge of a place, the care of a maker, and the promise of materials chosen well.</p>
          <p>Our atelier connects designers to independent European mills, keeping the story of each cloth in clear view — from fibre selection through the last finishing pass.</p>
          <span className="heritage-signoff">France · Italy · Portugal</span>
        </div>
        <figure className="about-lookbook">
          <Image
            src="/images/hd/atelier.jpg"
            alt="A craftsperson working on fine textile detail"
            fill
            priority
            sizes="(max-width: 760px) 100vw, 58vw"
          />
          <figcaption><span>Archive study / 04</span><span>Flax, spun and woven</span></figcaption>
        </figure>
      </section>

      <section className="heritage-timeline page-gutter section-pad" aria-labelledby="timeline-heading">
        <div className="timeline-intro">
          <span className="eyebrow">A living heritage</span>
          <h2 id="timeline-heading">The work,<br /><em>over time.</em></h2>
        </div>
        <ol className="timeline">
          {atelierMilestones.map((milestone) => (
            <li className="timeline-item" key={milestone.year}>
              <span className="timeline-year">{milestone.year}</span>
              <div className="timeline-content">
                <h3>{milestone.title}</h3>
                <p>{milestone.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="atelier-ledger page-gutter section-pad" aria-labelledby="ledger-heading">
        <div className="ledger-heading">
          <div>
            <span className="eyebrow"><FontAwesomeIcon icon={faCertificate} aria-hidden="true" /> Responsibility / evidence</span>
            <h2 id="ledger-heading">Standards held<br /><em>in practice.</em></h2>
          </div>
          <p>Progress is a practice, not a claim. We work with partners whose standards can be understood, evidenced and improved.</p>
        </div>
        <div className="ledger-grid">
          {atelierLedger.map((entry, index) => (
            <article className="ledger-entry" key={entry.heading}>
              <span className="ledger-index">0{index + 1} / Atelier ledger</span>
              <h3>{entry.heading}</h3>
              <p>{entry.text}</p>
            </article>
          ))}
        </div>
        <p className="ledger-footnote">Specific certifications vary by mill and material. Current supporting documentation is available on request.</p>
      </section>

      <section className="atelier-quote" aria-label="Atelier philosophy">
        <span className="eyebrow">A principle we return to</span>
        <blockquote>“The most beautiful thing a fabric can do is make someone want to keep it.”</blockquote>
        <span className="quote-credit">Isabelle Moreau <span>/ Creative Director</span></span>
      </section>

      <section className="about-cta page-gutter">
        <div>
          <span className="eyebrow">The next chapter is yours</span>
          <h2>Let&apos;s find your cloth.</h2>
        </div>
        <div className="about-cta-links">
          <Link className="text-link" href="/#collections">Explore collections <FontAwesomeIcon icon={faArrowRight} aria-hidden="true" /></Link>
          <Link className="button button-dark" href="/#inquiry">Start a conversation <FontAwesomeIcon icon={faArrowRight} aria-hidden="true" /></Link>
        </div>
      </section>
    </article>
  );
}
