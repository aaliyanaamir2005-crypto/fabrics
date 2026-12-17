import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faClock, faEnvelope, faLocationDot } from "@fortawesome/free-solid-svg-icons";
import { faInstagram } from "@fortawesome/free-brands-svg-icons";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <Link className="wordmark" href="/">AEVORA <span>ATELIER</span></Link>
          <p>Material with memory.<br />Made with intention.</p>
        </div>
        <div className="footer-column">
          <span className="eyebrow">Explore</span>
          <Link href="/#collections">Collections</Link>
          <Link href="/#weaves">Technical weaves</Link>
          <Link href="/#craft">Our craft</Link>
        </div>
        <div className="footer-column">
          <span className="eyebrow">The atelier</span>
          <Link href="/about">Our story</Link>
          <Link href="/#inquiry">Request swatches</Link>
          <a href="mailto:atelier@example.com"><FontAwesomeIcon icon={faEnvelope} aria-hidden="true" /> Contact the atelier</a>
          <span><FontAwesomeIcon icon={faLocationDot} aria-hidden="true" /> European mill network</span>
          <span><FontAwesomeIcon icon={faClock} aria-hidden="true" /> Monday–Friday, by appointment</span>
        </div>
        <div className="footer-social">
          <a href="https://www.instagram.com/" aria-label="Instagram"><FontAwesomeIcon icon={faInstagram} aria-hidden="true" /></a>
          <a href="mailto:atelier@example.com" aria-label="Email the atelier"><FontAwesomeIcon icon={faEnvelope} aria-hidden="true" /></a>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 Aevora Atelier</span>
        <span className="demo-disclaimer">Frontend Demo Concept — Backend &amp; Ordering Pending Approval</span>
        <a href="#top">Back to top <FontAwesomeIcon className="back-top-icon" icon={faArrowRight} aria-hidden="true" /></a>
      </div>
    </footer>
  );
}
