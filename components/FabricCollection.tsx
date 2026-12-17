"use client";

import Image from "next/image";
import { useCallback, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faSliders } from "@fortawesome/free-solid-svg-icons";
import SwatchModal from "@/components/SwatchModal";
import { fabrics, type Fabric, type FabricCategory } from "@/data/fabrics";

const categories: Array<"All" | FabricCategory> = ["All", "Linen", "Silk", "Wool", "Jacquard", "Cotton"];

export default function FabricCollection() {
  const [activeCategory, setActiveCategory] = useState<(typeof categories)[number]>("All");
  const [selectedFabric, setSelectedFabric] = useState<Fabric | null>(null);
  const [previousFocus, setPreviousFocus] = useState<HTMLElement | null>(null);
  const filteredFabrics = activeCategory === "All"
    ? fabrics
    : fabrics.filter((fabric) => fabric.category === activeCategory);

  const openPreview = useCallback((fabric: Fabric) => {
    setPreviousFocus(document.activeElement instanceof HTMLElement ? document.activeElement : null);
    setSelectedFabric(fabric);
  }, []);

  const closePreview = useCallback(() => {
    setSelectedFabric(null);
    previousFocus?.focus();
  }, [previousFocus]);

  function selectForSwatchBook(fabricName: string) {
    window.dispatchEvent(new CustomEvent("aevora:select-swatch", { detail: { fabricName } }));
    closePreview();
  }

  return (
    <>
      <div className="collection-controls">
        <div className="filter-label"><FontAwesomeIcon icon={faSliders} aria-hidden="true" /><span>Filter by weave</span></div>
        <div className="filter-list" role="group" aria-label="Fabric category">
          {categories.map((category) => (
            <button
              className={`filter-button${activeCategory === category ? " is-active" : ""}`}
              key={category}
              type="button"
              aria-pressed={activeCategory === category}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
        <span className="results-count">{filteredFabrics.length.toString().padStart(2, "0")} cloths</span>
      </div>
      <div className="fabric-grid">
        {filteredFabrics.map((fabric, index) => (
          <article className="fabric-card" key={fabric.id}>
            <button
              className="fabric-image-button"
              type="button"
              aria-label={`Inspect ${fabric.name} weave`}
              onClick={() => openPreview(fabric)}
            >
              <Image src={fabric.image} alt={`${fabric.name} macro weave`} fill sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw" />
              <span className="image-index">{String(index + 1).padStart(2, "0")}</span>
              <span className="image-action">Inspect Weave <FontAwesomeIcon icon={faArrowRight} aria-hidden="true" /></span>
            </button>
            <div className="fabric-card-content">
              <div className="fabric-title-line">
                <div>
                  <span className="eyebrow">{fabric.category}</span>
                  <h3>{fabric.name}</h3>
                </div>
                <span className="fabric-weight">{fabric.gsm} GSM</span>
              </div>
              <p>{fabric.composition}</p>
              <dl className="fabric-specs">
                <div><dt>Width</dt><dd>{fabric.widthCm} cm</dd></div>
                <div><dt>Origin</dt><dd>{fabric.origin}</dd></div>
              </dl>
              <button className="text-link preview-link" type="button" onClick={() => openPreview(fabric)}>
                Inspect Weave <FontAwesomeIcon icon={faArrowRight} aria-hidden="true" />
              </button>
            </div>
          </article>
        ))}
      </div>
      {selectedFabric && (
        <SwatchModal
          fabric={selectedFabric}
          onClose={closePreview}
          onSelectForSwatchBook={selectForSwatchBook}
        />
      )}
    </>
  );
}
