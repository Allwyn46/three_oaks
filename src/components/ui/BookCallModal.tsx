import React, { useState, useEffect, useRef } from 'react';
import { X, CheckCircle, Calendar, Sparkles } from 'lucide-react';

export interface BookCallModalProps {
  readonly isOpen: boolean;
  readonly onClose: () => void;
}

interface FormState {
  name: string;
  email: string;
  serviceType: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export const BookCallModal: React.FC<BookCallModalProps> = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState<FormState>({
    name: '',
    email: '',
    serviceType: 'website-design',
    message: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const modalRef = useRef<HTMLDivElement | null>(null);

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
      setIsSubmitted(false);
      setErrors({});
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Please provide your full name.';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Please provide your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please provide a valid email address.';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Please share a brief note about your project.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setIsSubmitted(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-space-md sm:p-space-lg bg-black/85 backdrop-blur-xl"
    >
      <div
        ref={modalRef}
        className="relative w-full max-w-lg rounded-2xl bg-surface-card p-space-lg md:p-space-xl shadow-[0_0_50px_rgba(0,0,0,0.9)] border border-border-strong animate-in fade-in zoom-in-95 duration-200 text-on-surface"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close dialog"
          className="absolute top-space-md right-space-md w-8 h-8 rounded-lg bg-surface-card-elevated border border-border-subtle hover:border-border-strong flex items-center justify-center text-text-muted hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <X className="w-5 h-5" />
        </button>

        {isSubmitted ? (
          <div className="flex flex-col items-center text-center py-space-lg">
            <div className="w-16 h-16 rounded-full bg-secondary-container/20 text-secondary-container flex items-center justify-center mb-space-md shadow-[0_0_20px_rgba(0,238,252,0.3)]">
              <CheckCircle className="w-10 h-10" />
            </div>
            <h3 id="modal-title" className="font-headline-lg text-headline-lg text-text-primary mb-space-xs font-bold">
              Call Request Confirmed
            </h3>
            <p className="font-body-md text-body-md text-text-muted max-w-sm mb-space-lg leading-relaxed">
              Thank you, <span className="font-semibold text-text-primary">{formData.name}</span>! Three Oaks partners will email you at <span className="font-semibold text-text-primary">{formData.email}</span> within 24 hours with scheduled timeslots for your exploratory call.
            </p>
            <div className="w-full p-space-md rounded-lg bg-surface-card-elevated border border-border-subtle mb-space-lg text-left text-body-sm text-text-muted flex items-start gap-space-sm">
              <Sparkles className="w-5 h-5 text-secondary-container shrink-0 mt-0.5" />
              <span>
                100% intellectual property ownership, zero sales pitch, no obligation. We review your requirements beforehand.
              </span>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="w-full py-3 rounded-lg bg-primary-container hover:bg-inverse-primary text-text-primary font-label-md text-label-md transition-all cursor-pointer font-bold shadow-[0_0_20px_rgba(124,58,237,0.4)]"
            >
              Done
            </button>
          </div>
        ) : (
          <div>
            <div className="flex items-center gap-space-xs text-secondary-fixed font-label-sm uppercase tracking-wider mb-space-xs font-bold">
              <Calendar className="w-4 h-4" />
              <span>30-Minute Discovery Session</span>
            </div>
            <h2 id="modal-title" className="font-headline-lg text-headline-lg text-text-primary mb-1 font-bold">
              Book A Call
            </h2>
            <p className="font-body-sm text-body-sm text-text-muted mb-space-lg">
              Partner directly with Three Oaks engineers and designers. Plain English, transparent pricing, and zero sales pressure.
            </p>

            <form onSubmit={handleSubmit} className="flex flex-col gap-space-md" noValidate>
              <div>
                <label htmlFor="name" className="block font-label-md text-label-md text-text-primary mb-1">
                  Full Name <span className="text-error">*</span>
                </label>
                <input
                  id="name"
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Suhair Rahman"
                  className={`w-full px-space-md py-2.5 rounded-lg bg-black border ${
                    errors.name ? 'border-error ring-1 ring-error' : 'border-border-subtle'
                  } text-text-primary placeholder:text-text-muted focus:border-primary-container focus:ring-2 focus:ring-primary-container/25 focus:outline-none transition-all`}
                />
                {errors.name && <p className="text-error text-body-sm mt-1">{errors.name}</p>}
              </div>

              <div>
                <label htmlFor="email" className="block font-label-md text-label-md text-text-primary mb-1">
                  Work Email <span className="text-error">*</span>
                </label>
                <input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="e.g. suhair@spainacademy.com"
                  className={`w-full px-space-md py-2.5 rounded-lg bg-black border ${
                    errors.email ? 'border-error ring-1 ring-error' : 'border-border-subtle'
                  } text-text-primary placeholder:text-text-muted focus:border-primary-container focus:ring-2 focus:ring-primary-container/25 focus:outline-none transition-all`}
                />
                {errors.email && <p className="text-error text-body-sm mt-1">{errors.email}</p>}
              </div>

              <div>
                <label htmlFor="serviceType" className="block font-label-md text-label-md text-text-primary mb-1">
                  Area of Interest
                </label>
                <select
                  id="serviceType"
                  value={formData.serviceType}
                  onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
                  className="w-full px-space-md py-2.5 rounded-lg bg-black border border-border-subtle text-text-primary focus:border-primary-container focus:ring-2 focus:ring-primary-container/25 focus:outline-none transition-all"
                >
                  <option value="website-design">Website Design &amp; Conversion</option>
                  <option value="webapp-development">Web App Development &amp; MVP</option>
                  <option value="branding">Brand Identity &amp; System</option>
                  <option value="marketing">Marketing &amp; Growth Execution</option>
                  <option value="custom">Full-Spectrum Partnership</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block font-label-md text-label-md text-text-primary mb-1">
                  Brief Project Overview <span className="text-error">*</span>
                </label>
                <textarea
                  id="message"
                  rows={3}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="What is your business vision or the digital product you need engineered?"
                  className={`w-full px-space-md py-2.5 rounded-lg bg-black border ${
                    errors.message ? 'border-error ring-1 ring-error' : 'border-border-subtle'
                  } text-text-primary placeholder:text-text-muted focus:border-primary-container focus:ring-2 focus:ring-primary-container/25 focus:outline-none transition-all resize-none`}
                />
                {errors.message && <p className="text-error text-body-sm mt-1">{errors.message}</p>}
              </div>

              <div className="pt-space-xs flex flex-col gap-space-xs">
                <button
                  type="submit"
                  className="w-full py-3.5 rounded-lg bg-primary-container hover:bg-inverse-primary text-text-primary font-label-md text-label-md font-bold shadow-[0_0_24px_rgba(124,58,237,0.45)] hover:shadow-[0_0_36px_rgba(124,58,237,0.7)] transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  Schedule Discovery Call
                </button>
                <p className="text-center font-body-sm text-text-muted text-[12px]">
                  48h turnaround comms • 100% intellectual property ownership
                </p>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
