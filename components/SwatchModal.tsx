"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faExpand, faXmark } from "@fortawesome/free-solid-svg-icons";
import type { Fabric } from "@/data/fabrics";

type SwatchModalProps = {
  fabric: Fabric;
  onClose: () => void;
  onSelectForSwatchBook: (fabricName: string) => void;
};

export default function SwatchModal({ fabric, onClose, onSelectForSwatchBook }: SwatchModalProps) {
  const [zoom, setZoom] = useState<1 | 2>(1);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const modalRef = useRef<HTMLElement>(null);

  useEffect(() => {
    closeButtonRef.current?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
        return;
      }
      if (event.key !== "Tab") return;
      const focusable = modalRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (!focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section ref={modalRef} className="fabric-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <button ref={closeButtonRef} className="modal-close" type="button" aria-label="Close weave inspection" onClick={onClose}>
          <FontAwesomeIcon icon={faXmark} aria-hidden="true" />
        </button>
        <div className={`modal-image${zoom === 2 ? " is-zoomed" : ""}`}>
          <Image
            src={fabric.image}
            alt={`Macro detail of ${fabric.name} woven texture`}
            fill
            sizes="(max-width: 800px) 100vw, 55vw"
          />
          <div className="zoom-controls" role="group" aria-label="Macro zoom level">
            <FontAwesomeIcon icon={faExpand} aria-hidden="true" />
            <button type="button" aria-pressed={zoom === 1} onClick={() => setZoom(1)}>1×</button>
            <button type="button" aria-pressed={zoom === 2} onClick={() => setZoom(2)}>2×</button>
          </div>
          <span className="zoom-note">Macro view · woven structure</span>
        </div>
        <div className="modal-copy">
          <span className="eyebrow">{fabric.category} / {fabric.origin}</span>
          <h2 id="modal-title">{fabric.name}</h2>
          <p>{fabric.description}</p>
          <dl className="modal-specs">
            <div><dt>SKU code</dt><dd>{fabric.skuCode}</dd></div>
            <div><dt>Origin</dt><dd>{fabric.origin}</dd></div>
            <div><dt>GSM</dt><dd>{fabric.gsm}</dd></div>
            <div><dt>Width</dt><dd>{fabric.widthCm} cm</dd></div>
            <div><dt>Composition</dt><dd>{fabric.composition}</dd></div>
            <div><dt>Martindale rubs</dt><dd>{fabric.martindaleRubs.toLocaleString("en")}</dd></div>
            <div><dt>Finish</dt><dd>{fabric.finish}</dd></div>
            <div><dt>Care</dt><dd>{fabric.care}</dd></div>
            <div className="modal-drape"><dt>Drape notes</dt><dd>{fabric.drapeNotes}</dd></div>
          </dl>
          <button className="button button-dark" type="button" onClick={() => onSelectForSwatchBook(fabric.name)}>
            Select for Swatch Book <FontAwesomeIcon icon={faArrowRight} aria-hidden="true" />
          </button>
        </div>
      </section>
    </div>
  );
}
