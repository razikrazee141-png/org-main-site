import React, { useState } from 'react';
import {
  Mail,
  MapPin,
  Clock,
  CheckCircle2,
  Phone,
  Check,
  Copy,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

export const ContactSection: React.FC = () => {
  const { contact } = SITE_CONFIG;

  const [copiedType, setCopiedType] = useState<'email' | 'address' | null>(null);

  const fallbackCopy = (text: string, type: 'email' | 'address') => {
    try {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopiedType(type);
      setTimeout(() => setCopiedType(null), 2000);
    } catch (e) {
      console.warn('Copy fallback notice:', e);
    }
  };

  const handleCopy = (text: string, type: 'email' | 'address') => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(text)
        .then(() => {
          setCopiedType(type);
          setTimeout(() => setCopiedType(null), 2000);
        })
        .catch(() => {
          fallbackCopy(text, type);
        });
    } else {
      fallbackCopy(text, type);
    }
  };

  return (
    <section
      id="contact"
      className="py-14 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 relative bg-[#F7F6EC] border-t border-slate-200/80"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="max-w-3xl space-y-3.5 mb-10 sm:mb-14 reveal">
          <div className="biztop-eyebrow">
            <Sparkles className="w-3.5 h-3.5 text-[#06302B] shrink-0 fill-[#06302B]" />
            <span>Official Secretariat Gateway</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[#0B2B26]">
            {contact.heading}
          </h2>
          <p className="text-base sm:text-lg text-[#5B6B66] leading-relaxed font-normal">
            {contact.subtext}
          </p>
        </div>

        {/* Official Contact Channels */}
        <div className="space-y-6 reveal reveal-delay-1">
          <h3 className="text-xs font-bold uppercase tracking-widest text-[#5B6B66] flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#06302B]" />
            <span>Verified Contact Secretariat</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {contact.details.map((item) => (
              <div
                key={item.label}
                className="p-5 sm:p-6 rounded-[20px] biztop-card space-y-2.5 relative group"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#06302B] uppercase tracking-wider font-mono">
                    {item.label === 'Official Email' && <Mail className="w-4 h-4 text-[#06302B]" />}
                    {(item.label.includes('Phone') || item.label.includes('Contact')) && (
                      <Phone className="w-4 h-4 text-[#06302B]" />
                    )}
                    {item.label === 'Administrative Office' && (
                      <MapPin className="w-4 h-4 text-[#06302B]" />
                    )}
                    {item.label === 'Operating Hours' && <Clock className="w-4 h-4 text-[#06302B]" />}
                    <span>{item.label}</span>
                  </div>

                  {/* Quick Copy Buttons for Email and Office Address */}
                  {item.label === 'Official Email' && (
                    <button
                      type="button"
                      onClick={() => handleCopy(item.value, 'email')}
                      className="inline-flex items-center gap-1 text-[11px] font-bold text-[#06302B] hover:bg-[#B4F26B] px-2.5 py-1 rounded-full transition-colors cursor-pointer"
                      title="Copy official email"
                    >
                      {copiedType === 'email' ? (
                        <>
                          <Check className="w-3 h-3 text-[#06302B]" />
                          <span>Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  )}

                  {item.label === 'Administrative Office' && (
                    <button
                      type="button"
                      onClick={() => handleCopy(item.value, 'address')}
                      className="inline-flex items-center gap-1 text-[11px] font-bold text-[#06302B] hover:bg-[#B4F26B] px-2.5 py-1 rounded-full transition-colors cursor-pointer"
                      title="Copy office address"
                    >
                      {copiedType === 'address' ? (
                        <>
                          <Check className="w-3 h-3 text-[#06302B]" />
                          <span>Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  )}
                </div>

                {item.label === 'Official Email' ? (
                  <a
                    href={`mailto:${item.value}`}
                    className="block text-sm sm:text-base font-bold text-[#06302B] hover:underline break-all"
                  >
                    {item.value}
                  </a>
                ) : item.label.includes('Phone') ? (
                  <a
                    href={`tel:${item.value.replace(/\s+/g, '')}`}
                    className="block text-sm sm:text-base font-bold text-[#06302B] hover:underline break-all"
                  >
                    {item.value}
                  </a>
                ) : (
                  <p className="text-xs sm:text-sm font-medium text-[#5B6B66] whitespace-pre-line leading-relaxed">
                    {item.value}
                  </p>
                )}

                {item.isPlaceholder && (
                  <p className="text-xs text-amber-800 bg-amber-100 rounded-full px-3 py-0.5 inline-block font-mono break-words max-w-full">
                    {item.placeholderNote}
                  </p>
                )}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Official Response Protocol */}
            <div className="p-5 sm:p-6 rounded-[20px] bg-white border border-slate-200/90 shadow-2xs flex items-start gap-3">
              <Clock className="w-4 h-4 text-[#06302B] shrink-0 mt-0.5" />
              <div className="text-xs text-[#5B6B66] leading-relaxed font-normal">
                <span className="font-bold text-[#0B2B26] block font-sans mb-1">
                  Correspondence Response Protocol
                </span>
                Official submissions are formally logged and reviewed by the NextGen Secretarial Desk. Responses and acknowledgments are typically issued within 24 to 48 business hours.
              </div>
            </div>

            {/* Verification and Privacy Notice */}
            <div className="p-5 sm:p-6 rounded-[20px] bg-white border border-slate-200/90 shadow-2xs text-xs text-[#5B6B66] space-y-1.5">
              <div className="flex items-center gap-1.5 font-bold text-[#0B2B26]">
                <ShieldCheck className="w-4 h-4 text-[#06302B]" />
                <span>Verification & Security Standard</span>
              </div>
              <p className="leading-relaxed font-normal">
                NextGen maintains strict institutional confidentiality regarding official correspondence. We never solicit credentials, banking details, or informal contributions through unverified third parties.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
