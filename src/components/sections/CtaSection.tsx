import React, { useState } from "react";
import { Calendar, ArrowRight, ChevronDown, CheckCircle } from "lucide-react";
import { CTA_DATA } from "../../data/cta";

export interface CtaSectionProps {
  readonly onBookCallClick?: () => void;
}

interface CtaFormState {
  name: string;
  email: string;
  serviceType: string;
  message: string;
}

interface CtaFormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export const CtaSection: React.FC<CtaSectionProps> = () => {
  const [formData, setFormData] = useState<CtaFormState>({
    name: "",
    email: "",
    serviceType: "website-development",
    message: "",
  });
  const [errors, setErrors] = useState<CtaFormErrors>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validate = (): boolean => {
    const next: CtaFormErrors = {};
    if (!formData.name.trim()) next.name = "Please provide your full name.";
    if (!formData.email.trim()) {
      next.email = "Please provide your work email.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      next.email = "Please provide a valid email address.";
    }
    if (!formData.message.trim())
      next.message = "Please share a brief project overview.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setIsSubmitted(true);
  };

  const resetForm = () => {
    setFormData({
      name: "",
      email: "",
      serviceType: "website-development",
      message: "",
    });
    setErrors({});
    setIsSubmitted(false);
  };

  return (
    <section
      className="w-full bg-white [background-size:20px_20px] px-margin-mobile md:px-margin-tablet lg:px-margin py-16 md:py-24 border-t border-border-subtle"
      id="book-call"
    >
      <div
        data-animate="cta-box"
        className="w-full bg-white text-black p-8 sm:p-14 lg:p-20"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Editorial Intro */}
          <div className="lg:col-span-5">
            {/* <div className="flex items-center gap-2.5 text-[11px] font-mono uppercase tracking-[0.14em] text-black/80 mb-6">
              <span className="w-2 h-2 rounded-full bg-black inline-block shrink-0" />
              <span>{CTA_DATA.eyebrowCompany}</span>
              <span className="text-black/30">/</span>
              <span className="text-black/55">{CTA_DATA.eyebrowTag}</span>
            </div> */}

            <h2
              data-split="lines"
              className="text-5xl sm:text-6xl font-bold tracking-tight text-black leading-[1.05] mb-5"
            >
              {CTA_DATA.headline}
              <span className="text-black/25">!</span>
            </h2>

            <p
              data-split="lines"
              className="text-base sm:text-lg text-black/70 leading-relaxed max-w-md"
            >
              {CTA_DATA.subtext}
            </p>
          </div>

          {/* Right Column: Inline Discovery Call Form */}
          <div className="lg:col-span-6 lg:col-start-7">
            {isSubmitted ? (
              <div className="rounded-lg border border-black/15 bg-black/[0.02] p-8 text-center flex flex-col items-center">
                <div className="w-12 h-12 rounded-full bg-black text-white flex items-center justify-center mb-4">
                  <CheckCircle className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold text-black mb-2">
                  Call Request Confirmed
                </h3>
                <p className="text-sm text-black/70 max-w-sm mb-6 leading-relaxed">
                  Thank you,{" "}
                  <span className="font-semibold text-black">
                    {formData.name}
                  </span>
                  ! Synaapse builders will email you at{" "}
                  <span className="font-semibold text-black">
                    {formData.email}
                  </span>{" "}
                  within 48 hours with timeslots for your exploratory call.
                </p>
                <button
                  type="button"
                  onClick={resetForm}
                  className="px-6 py-2.5 bg-black text-white text-sm font-medium rounded-sm hover:bg-black/90 transition-colors cursor-pointer"
                >
                  Send Another Request
                </button>
              </div>
            ) : (
              <div>
                <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.14em] text-black font-semibold mb-2">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{CTA_DATA.sessionEyebrow}</span>
                </div>

                <h3
                  data-split="lines"
                  className="text-3xl font-bold tracking-tight text-black mb-2"
                >
                  {CTA_DATA.formTitle}
                </h3>

                <p
                  data-split="lines"
                  className="text-sm text-black/65 leading-relaxed mb-7"
                >
                  {CTA_DATA.formSubtext}
                </p>

                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="cta-name"
                        className="block text-xs font-semibold text-black mb-1.5"
                      >
                        Full Name <span className="text-black/45">*</span>
                      </label>
                      <input
                        id="cta-name"
                        type="text"
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        placeholder="e.g. Alex Morgan"
                        className={`w-full px-3.5 py-2.5 rounded-sm bg-white border ${
                          errors.name ? "border-red-600" : "border-black/15"
                        } text-sm text-black placeholder:text-black/35 focus:border-black focus:outline-none transition-colors`}
                      />
                      {errors.name && (
                        <p className="text-red-600 text-xs mt-1">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="cta-email"
                        className="block text-xs font-semibold text-black mb-1.5"
                      >
                        Work Email <span className="text-black/45">*</span>
                      </label>
                      <input
                        id="cta-email"
                        type="email"
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        placeholder="e.g. alex@company.com"
                        className={`w-full px-3.5 py-2.5 rounded-sm bg-white border ${
                          errors.email ? "border-red-600" : "border-black/15"
                        } text-sm text-black placeholder:text-black/35 focus:border-black focus:outline-none transition-colors`}
                      />
                      {errors.email && (
                        <p className="text-red-600 text-xs mt-1">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="cta-serviceType"
                      className="block text-xs font-semibold text-black mb-1.5"
                    >
                      Area of Interest
                    </label>
                    <div className="relative">
                      <select
                        id="cta-serviceType"
                        value={formData.serviceType}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            serviceType: e.target.value,
                          })
                        }
                        className="w-full appearance-none px-3.5 py-2.5 pr-10 rounded-sm bg-white border border-black/15 text-sm text-black font-medium focus:border-black focus:outline-none transition-colors cursor-pointer"
                      >
                        {CTA_DATA.serviceOptions.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="w-4 h-4 text-black/60 pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2" />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="cta-message"
                      className="block text-xs font-semibold text-black mb-1.5"
                    >
                      Brief Project Overview{" "}
                      <span className="text-black/45">*</span>
                    </label>
                    <textarea
                      id="cta-message"
                      rows={4}
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      placeholder="What is your business vision or the digital product you need engineered?"
                      className={`w-full px-3.5 py-2.5 rounded-sm bg-white border ${
                        errors.message ? "border-red-600" : "border-black/15"
                      } text-sm text-black placeholder:text-black/35 focus:border-black focus:outline-none transition-colors resize-none`}
                    />
                    {errors.message && (
                      <p className="text-red-600 text-xs mt-1">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 px-6 rounded-sm bg-black hover:bg-black/90 text-white text-sm font-medium flex items-center justify-center gap-2 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2"
                  >
                    <span>{CTA_DATA.submitLabel}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  {/* <p className="text-[11px] font-mono text-black/50 text-center pt-1">
                    {CTA_DATA.footerNote}
                  </p> */}
                </form>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
