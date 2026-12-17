import Image from "next/image";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowDown, faArrowRight, faLayerGroup, faLeaf, faRulerCombined } from "@fortawesome/free-solid-svg-icons";
import FabricCollection from "@/components/FabricCollection";
import InquiryForm from "@/components/InquiryForm";
import HeroCarousel from "@/components/HeroCarousel";
import { fabrics } from "@/data/fabrics";

export default function HomePage() {
  return (
    <>
      <section className="hero-section" id="top">
        <figure className="hero-image-frame">
          <HeroCarousel />
          <div className="hero-intro page-gutter">
            <div className="hero-kicker"><span className="eyebrow">Independent textile house · Est. 1987</span><span className="hero-location">FRANCE · ITALY · PORTUGAL</span></div>
            <div className="hero-heading-row">
              <h1>Cloth with<br /><em>a point of view.</em></h1>
              <div className="hero-aside">
                <p>Natural fibres, considered at every stage. Woven in partnership with Europe&apos;s most enduring mills.</p>
                <div className="hero-links">
                  <Link className="button button-dark" href="#collections">Explore the collection <FontAwesomeIcon icon={faArrowRight} aria-hidden="true" /></Link>
                  <Link className="text-link" href="/about">Discover our story <FontAwesomeIcon icon={faArrowRight} aria-hidden="true" /></Link>
                </div>
              </div>
            </div>
          </div>
        </figure>
        <div className="hero-caption page-gutter"><span>Designed for the long view.</span><span>Scroll to discover <FontAwesomeIcon icon={faArrowDown} aria-hidden="true" /></span></div>
      </section>

      <section className="collections-section section-pad page-gutter" id="collections">
        <div className="section-heading">
          <div><span className="eyebrow">The collection · 01—06</span><h2>Considered by nature.</h2></div>
          <p>Each cloth begins with a fibre worth knowing — then follows the hand of a specialist mill.</p>
        </div>
        <FabricCollection />
      </section>

      <section className="material-journal" aria-label="The atelier in three studies">
        <figure className="journal-feature">
          <Image src="/images/hd/fabric1.jpg" alt="A seasonal archive of natural garments" fill sizes="(max-width: 760px) 100vw, 50vw" />
          <figcaption><span>Archive study / 01</span><span>Natural colour, quiet structure</span></figcaption>
        </figure>
        <div className="journal-stack">
          <figure>
            <Image src="/images/hd/atelier.jpg" alt="Craftsperson finishing a finely woven garment" fill sizes="(max-width: 760px) 100vw, 50vw" />
            <figcaption><span>Atelier / 02</span><span>The finishing hand</span></figcaption>
          </figure>
          <figure>
            <Image src="/images/hd/origin.jpg" alt="Traditional European textile origin study" fill sizes="(max-width: 760px) 100vw, 50vw" />
            <figcaption><span>Origin / 03</span><span>A place in every fibre</span></figcaption>
          </figure>
        </div>
      </section>

      <section className="weaves-section section-pad page-gutter" id="weaves">
        <div className="section-heading section-heading-lined">
          <div><span className="eyebrow">Material intelligence</span><h2>Specification, <em>without compromise.</em></h2></div>
          <p>Clear technical details from yarn to finish. Further specifications are available with every sampling request.</p>
        </div>
        <div className="table-scroll" role="region" aria-label="Technical weave matrix" tabIndex={0}>
          <table className="weave-table">
            <thead><tr><th>Cloth</th><th>Weight<br /><span>GSM</span></th><th>Thread count</th><th>Finish</th><th>Care</th><th>MOQ<br /><span>Demo guide</span></th></tr></thead>
            <tbody>{fabrics.slice(0, 4).map((fabric) => (
              <tr key={fabric.id}>
                <th scope="row">{fabric.name}</th>
                <td>{fabric.gsm}</td>
                <td>{fabric.threadCount}</td>
                <td>{fabric.finish}</td>
                <td>{fabric.care}</td>
                <td>{fabric.category === "Silk" ? "20 m" : "30 m"}</td>
              </tr>
            ))}</tbody>
          </table>
        </div>
        <p className="table-note">Minimums shown as indicative demo references; final mill terms vary by cloth and finish.</p>
        <div className="material-notes">
          <div><FontAwesomeIcon icon={faLeaf} aria-hidden="true" /><span>Traceable natural fibres</span></div>
          <div><FontAwesomeIcon icon={faLayerGroup} aria-hidden="true" /><span>Mill-verified structures</span></div>
          <div><FontAwesomeIcon icon={faRulerCombined} aria-hidden="true" /><span>Specifications by conversation</span></div>
        </div>
      </section>

      <section className="craft-section" id="craft">
        <div className="craft-image">
          <Image src="/images/hd/loom.jpg" alt="An artisan working through the details of a woven material" fill sizes="(max-width: 760px) 100vw, 50vw" />
          <span className="image-caption">The loom room · Biella, Italy</span>
        </div>
        <div className="craft-copy">
          <span className="eyebrow">Made in good company</span>
          <h2>Old knowledge.<br /><em>New purpose.</em></h2>
          <p className="craft-lede">Our work is a close conversation between fibre, mill and maker. The result is fabric with provenance you can feel — and a process we can stand behind.</p>
          <div className="process-list">
            <div><span>01</span><div><h3>Yarn selection</h3><p>We start with responsibly sourced fibres chosen for their hand, integrity and origin.</p></div></div>
            <div><span>02</span><div><h3>Loom calibration</h3><p>Specialist weavers tune tension and structure to let each yarn do its best work.</p></div></div>
            <div><span>03</span><div><h3>Finishing &amp; QC</h3><p>Every metre is reviewed for consistency, handle and the quiet details that matter.</p></div></div>
          </div>
          <Link className="text-link" href="/about">Inside the atelier <FontAwesomeIcon icon={faArrowRight} aria-hidden="true" /></Link>
        </div>
      </section>

      <section className="inquiry-section section-pad page-gutter" id="inquiry">
        <div className="inquiry-heading">
          <span className="eyebrow">Begin a conversation</span>
          <h2>A good cloth<br /><em>starts somewhere.</em></h2>
          <p>Tell us what you are making. We&apos;ll help you find the right hand, weight and story for it.</p>
          <span className="inquiry-number">ATELIER / 04</span>
        </div>
        <div className="inquiry-form-wrap"><InquiryForm /></div>
      </section>
    </>
  );
}
