"use client";

import { useEffect, useState, type FormEvent } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { fabrics, type SwatchSelectionDetail } from "@/data/fabrics";

type InquiryFields = {
  company: string;
  market: string;
  fabric: string;
  notes: string;
};

type InquiryErrors = Partial<Record<"company" | "market", string>>;

const emptyFields: InquiryFields = { company: "", market: "", fabric: "", notes: "" };

export default function InquiryForm() {
  const [values, setValues] = useState<InquiryFields>(emptyFields);
  const [errors, setErrors] = useState<InquiryErrors>({});
  const [reference, setReference] = useState<string | null>(null);

  useEffect(() => {
    function selectSwatch(event: WindowEventMap["aevora:select-swatch"]) {
      const detail: SwatchSelectionDetail = event.detail;
      setValues((current) => ({ ...current, fabric: detail.fabricName }));
      setErrors((current) => ({ ...current, fabric: undefined }));
      window.requestAnimationFrame(() => {
        document.getElementById("inquiry")?.scrollIntoView({ behavior: "smooth", block: "start" });
        document.getElementById("fabric-interest")?.focus({ preventScroll: true });
      });
    }

    window.addEventListener("aevora:select-swatch", selectSwatch);
    return () => window.removeEventListener("aevora:select-swatch", selectSwatch);
  }, []);

  function updateField(field: keyof InquiryFields, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    if (field === "company" || field === "market") {
      setErrors((current) => ({ ...current, [field]: undefined }));
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: InquiryErrors = {};
    if (!values.company.trim()) nextErrors.company = "Enter your company or studio name.";
    if (!values.market) nextErrors.market = "Choose the market you work in.";
    setErrors(nextErrors);

    const firstInvalid = Object.keys(nextErrors)[0];
    if (firstInvalid) {
      document.getElementById(firstInvalid)?.focus();
      return;
    }

    const year = new Date().getFullYear();
    const serial = Math.floor(100 + Math.random() * 900);
    setReference(`REF-SW-${year}-${serial}`);
  }

  function resetForm() {
    setValues(emptyFields);
    setErrors({});
    setReference(null);
  }

  if (reference) {
    return (
      <div className="inquiry-confirmation" role="status" aria-live="polite">
        <span className="eyebrow">Demo inquiry recorded locally</span>
        <h3>Thank you for your interest.</h3>
        <p>Your reference</p>
        <strong className="reference-code">{reference}</strong>
        <p>This frontend demo does not send or store information.</p>
        <button className="text-link" type="button" onClick={resetForm}>
          Start a new inquiry <FontAwesomeIcon icon={faArrowRight} aria-hidden="true" />
        </button>
      </div>
    );
  }

  return (
    <form className="inquiry-form" onSubmit={handleSubmit} noValidate>
      <div className="field-group">
        <label htmlFor="company">Company <span aria-hidden="true">*</span></label>
        <input
          id="company"
          name="company"
          type="text"
          required
          autoComplete="organization"
          value={values.company}
          aria-invalid={Boolean(errors.company)}
          aria-describedby={errors.company ? "company-error" : undefined}
          onChange={(event) => updateField("company", event.target.value)}
          placeholder="Your studio or company"
        />
        {errors.company && <p className="field-error" id="company-error" role="alert">{errors.company}</p>}
      </div>
      <div className="field-group">
        <label htmlFor="market">Market <span aria-hidden="true">*</span></label>
        <select
          id="market"
          name="market"
          required
          value={values.market}
          aria-invalid={Boolean(errors.market)}
          aria-describedby={errors.market ? "market-error" : undefined}
          onChange={(event) => updateField("market", event.target.value)}
        >
          <option value="">Select a market</option>
          <option value="Fashion & apparel">Fashion &amp; apparel</option>
          <option value="Interiors & hospitality">Interiors &amp; hospitality</option>
          <option value="Textile design">Textile design</option>
          <option value="Other">Other</option>
        </select>
        {errors.market && <p className="field-error" id="market-error" role="alert">{errors.market}</p>}
      </div>
      <div className="field-group form-wide">
        <label htmlFor="fabric-interest">Fabric interest</label>
        <select
          id="fabric-interest"
          name="fabric"
          value={values.fabric}
          onChange={(event) => updateField("fabric", event.target.value)}
        >
          <option value="">Select a cloth</option>
          {fabrics.map((fabric) => <option key={fabric.id} value={fabric.name}>{fabric.name}</option>)}
        </select>
      </div>
      <div className="field-group form-wide">
        <label htmlFor="notes">Notes</label>
        <textarea
          id="notes"
          name="notes"
          rows={3}
          value={values.notes}
          onChange={(event) => updateField("notes", event.target.value)}
          placeholder="Tell us what you are developing"
        />
      </div>
      <div className="form-footer form-wide">
        <p>Demo form only. No information is transmitted or stored.</p>
        <button className="button button-dark" type="submit">
          Request a conversation <FontAwesomeIcon icon={faArrowRight} aria-hidden="true" />
        </button>
      </div>
    </form>
  );
}
