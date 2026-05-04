'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { useRouter, useParams } from 'next/navigation';
import { Mail, Phone, MapPin, Clock, User, Globe, FileText, MessageSquare, Send, CheckCircle, Building2 } from 'lucide-react';
import type { Translations } from '../../../lib/translations';
import type { Locale } from '../../../lib/i18n';
import { getInquiryAttribution } from '../../../lib/inquiry';
import { submitInquiry } from '../../../services/api';
import { ruixingCompanyImages } from '../../../lib/site-images';
import {
  COMPANY_ADDRESS_LINES,
  COMPANY_EMAIL,
  COMPANY_PHONE,
  COMPANY_WECHAT,
  SITE_NAME,
} from '../../../lib/seo';
import { getLocalizedContactContent } from '../../../lib/site-content';

type ContactClientProps = {
  t: Translations;
};

const WhatsAppIcon = ({ size = 18 }: { size?: number }) => (
  <svg aria-hidden="true" viewBox="0 0 24 24" width={size} height={size} fill="currentColor">
    <path d="M19.05 4.94A9.87 9.87 0 0 0 12 2a9.96 9.96 0 0 0-8.63 14.95L2 22l5.2-1.36A10 10 0 0 0 12 22a10 10 0 0 0 7.05-17.06Zm-7.05 15.37a8.3 8.3 0 0 1-4.23-1.16l-.3-.18-3.08.81.82-3-.2-.31a8.31 8.31 0 1 1 6.99 3.84Zm4.56-6.2c-.25-.13-1.47-.72-1.7-.81-.23-.08-.4-.12-.57.13-.17.25-.66.81-.8.97-.15.17-.3.19-.55.07-.25-.13-1.04-.38-1.98-1.2a7.38 7.38 0 0 1-1.37-1.7c-.14-.25-.02-.38.11-.51.11-.11.25-.3.38-.45.13-.15.17-.25.26-.42.08-.17.04-.32-.02-.45-.06-.13-.57-1.37-.78-1.88-.2-.48-.4-.42-.56-.42h-.47c-.17 0-.45.06-.68.32-.23.25-.87.85-.87 2.07 0 1.22.9 2.4 1.02 2.57.13.17 1.77 2.7 4.29 3.79.6.26 1.07.42 1.44.54.61.19 1.16.16 1.6.1.49-.07 1.47-.6 1.68-1.18.21-.58.21-1.08.15-1.18-.06-.1-.23-.16-.49-.29Z" />
  </svg>
);

const ContactClient: React.FC<ContactClientProps> = ({ t }) => {
  const router = useRouter();
  const params = useParams();
  const locale = ((params?.locale as Locale) || 'en');
  const contactContent = getLocalizedContactContent(locale);
  const phoneHref = `tel:${COMPANY_PHONE.replace(/[^\d+]/g, '')}`;
  const emailHref = `mailto:${COMPANY_EMAIL}`;
  const whatsappHref = `https://wa.me/${t.contactSidebar.whatsappId.replace(/[^\d]/g, '')}`;
  const addressText = COMPANY_ADDRESS_LINES.join(' ');

  const [showOptionalFields, setShowOptionalFields] = useState(false);
  const [formData, setFormData] = useState<{
    name: string;
    email: string;
    phone: string;
    company: string;
    country: string;
    tradeTerm: string;
    subject: string;
    message: string;
  }>({
    name: '',
    email: '',
    phone: '',
    company: '',
    country: '',
    tradeTerm: '',
    subject: t.contact.form.subjects[0],
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const attribution = getInquiryAttribution();
      await submitInquiry({
        formType: 'contact',
        customerName: formData.name,
        customerEmail: formData.email,
        customerPhone: formData.phone,
        companyName: formData.company,
        country: formData.country,
        tradeTerm: formData.tradeTerm,
        application: formData.subject,
        message: formData.message,
        ...attribution,
      });
      setIsSubmitting(false);
      router.push(`/${locale}/thank-you`);
    } catch (error: any) {
      console.error(error);
      setIsSubmitting(false);
      alert(`${t.products.modal.errorPrefix} ${error.message}`);
    }
  };

  return (
    <div className="min-h-screen bg-steel-50 py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center sm:mb-16">
          <h1 className="mb-4 text-3xl font-bold text-steel-900 sm:text-4xl">{t.contact.title}</h1>
          <p className="mx-auto max-w-2xl text-lg text-steel-600">{t.contact.intro}</p>
          <p className="mx-auto mt-4 max-w-3xl text-sm leading-6 text-steel-500">{contactContent.responseNote}</p>
          <p className="mx-auto mt-2 max-w-3xl text-xs leading-6 text-steel-500">{contactContent.noPaymentNotice}</p>
          <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href="#quote-form"
              className="inline-flex min-h-12 items-center justify-center rounded-lg bg-brand px-7 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-brand-light"
            >
              {t.hero.ctaQuote}
            </a>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-steel-200 bg-white px-7 py-3 text-sm font-bold text-steel-800 transition-colors hover:border-brand hover:text-brand"
            >
              <WhatsAppIcon />
              {t.contactSidebar.whatsappAction}
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[0.92fr_1.08fr] lg:items-stretch xl:gap-10">
          <div className="order-2 lg:order-1 lg:h-full">
            <div className="relative h-full overflow-hidden rounded-[2rem] bg-steel-900 p-8 text-white shadow-xl sm:p-10">
              <Image
                src={ruixingCompanyImages.contactBackground}
                alt=""
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover opacity-25"
              />
              <div className="absolute inset-0 bg-steel-950/78"></div>

              <div className="relative z-10">
                <div className="mb-8">
                  <span className="inline-flex rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs font-semibold text-white/80">
                    {t.products.modal.subtitle}
                  </span>
                  <h2 className="mt-4 text-2xl font-bold sm:text-3xl">{t.contact.infoTitle}</h2>
                  <p className="mt-3 max-w-lg text-steel-300">{t.contact.emailNote}</p>
                </div>

                <div className="grid gap-3 xl:grid-cols-2">
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-5 xl:col-span-2">
                    <p className="text-sm font-semibold uppercase tracking-wider text-brand-light">Company</p>
                    <p className="mt-2 text-lg font-semibold text-white">{SITE_NAME}</p>
                    <div className="mt-4 space-y-1 text-sm text-steel-300">
                      {COMPANY_ADDRESS_LINES.map((line) => (
                        <p key={line}>{line}</p>
                      ))}
                    </div>
                    <div className="mt-4 space-y-1 text-sm text-steel-300">
                      <p>Email: {COMPANY_EMAIL}</p>
                      <p>Tel (Hong Kong office): {COMPANY_PHONE}</p>
                      <p>WeChat: {COMPANY_WECHAT}</p>
                    </div>
                  </div>

                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group rounded-2xl border border-green-400/20 bg-green-500/10 p-5 transition-colors hover:bg-green-500/15"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-lg font-semibold text-white">{t.contactSidebar.whatsapp}</p>
                        <p className="mt-2 text-sm text-green-100/80">{t.products.modal.subtitle}</p>
                      </div>
                      <div className="rounded-2xl bg-green-500/20 p-3 text-green-300">
                        <WhatsAppIcon size={20} />
                      </div>
                    </div>
                    <div className="mt-4 inline-flex rounded-full bg-green-500 px-4 py-2 text-sm font-semibold text-white">
                      {t.contactSidebar.whatsappAction}
                    </div>
                  </a>

                  <a
                    href={emailHref}
                    className="group rounded-2xl border border-white/10 bg-white/5 p-5 transition-colors hover:bg-white/10"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-lg font-semibold text-white">{t.contact.emailTitle}</p>
                        <p className="mt-2 break-all text-sm text-steel-300">{COMPANY_EMAIL}</p>
                      </div>
                      <div className="rounded-2xl bg-white/10 p-3 text-brand-light">
                        <Mail size={20} />
                      </div>
                    </div>
                    <p className="mt-4 text-sm text-steel-400">{t.contact.emailNote}</p>
                  </a>
                </div>

                <div className="mt-6 grid gap-4">
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                    <div className="flex items-start gap-4">
                      <div className="rounded-xl bg-white/10 p-3">
                        <Phone size={22} className="text-brand-light" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold">{t.contact.phoneTitle}</h3>
                        <a
                          href={phoneHref}
                          className="mt-2 inline-block text-lg text-white underline decoration-white/20 underline-offset-4 hover:text-brand-light"
                        >
                          {COMPANY_PHONE}
                        </a>
                        <p className="mt-2 text-sm text-steel-400">{t.contact.phoneHours}</p>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                    <div className="flex items-start gap-4">
                      <div className="rounded-xl bg-white/10 p-3">
                        <MapPin size={22} className="text-brand-light" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold">{t.contact.addressTitle}</h3>
                        <address className="mt-2 not-italic text-steel-300">{addressText}</address>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <div className="flex items-center gap-2 text-sm font-semibold text-white">
                      <Clock size={16} className="text-brand-light" />
                      {t.contact.phoneTitle}
                    </div>
                    <p className="mt-2 text-sm text-steel-300">{t.contact.phoneHours}</p>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <div className="flex items-center gap-2 text-sm font-semibold text-white">
                      <Clock size={16} className="text-brand-light" />
                      {t.contact.visitingHoursLabel}
                    </div>
                    <p className="mt-2 text-sm text-steel-300">{t.contact.visitingHours}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div id="quote-form" className="order-1 h-full scroll-mt-24 overflow-hidden rounded-2xl border border-steel-100 bg-white shadow-lg lg:order-2">
            <div className="border-b border-steel-100 bg-gradient-to-r from-steel-50 to-white px-5 py-5 sm:px-8 sm:py-6">
              <div>
                <h2 className="text-2xl font-bold text-steel-900">{t.contact.formTitle}</h2>
                <p className="mt-1 text-sm text-steel-500">{t.products.modal.subtitle}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="rounded-full bg-steel-100 px-3 py-1 text-xs font-semibold text-steel-600">
                    {t.products.modal.emailLabel}
                  </span>
                  <span className="rounded-full bg-steel-100 px-3 py-1 text-xs font-semibold text-steel-600">
                    {t.products.modal.phoneLabel}
                  </span>
                  <span className="rounded-full bg-steel-100 px-3 py-1 text-xs font-semibold text-steel-600">
                    {t.products.modal.messageLabel}
                  </span>
                  <span className="rounded-full bg-steel-100 px-3 py-1 text-xs font-semibold text-steel-600">
                    {t.products.modal.optionalDetailsLabel}
                  </span>
                </div>
              </div>
            </div>

            <div className="p-5 sm:p-8">
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="rounded-2xl border border-green-200 bg-green-50/80 p-4">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="text-sm font-semibold text-green-900">{t.contactSidebar.whatsapp}</p>
                      <p className="mt-1 text-xs text-green-800/80">{t.products.modal.subtitle}</p>
                    </div>
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex shrink-0 items-center gap-2 rounded-full bg-green-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-green-700"
                    >
                      <WhatsAppIcon />
                      {t.contactSidebar.whatsappAction}
                    </a>
                  </div>
                </div>

                <div>
                  <div>
                    <label className="mb-1.5 flex items-center gap-2 text-sm font-medium text-steel-700">
                      <User size={16} className="text-brand-light" />
                      {t.products.modal.nameLabel} <span className="text-red-500">*</span>
                    </label>
                    <input
                      required
                      type="text"
                      className="w-full rounded-lg border border-steel-200 bg-steel-50 px-4 py-3 outline-none transition-all focus:border-brand focus:bg-white focus:ring-2 focus:ring-brand"
                      placeholder={t.products.modal.namePlaceholder}
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 flex items-center gap-2 text-sm font-medium text-steel-700">
                      <Mail size={16} className="text-brand-light" />
                      {t.products.modal.emailLabel} <span className="text-red-500">*</span>
                    </label>
                    <input
                      required
                      type="email"
                      className="w-full rounded-lg border border-steel-200 bg-steel-50 px-4 py-3 outline-none transition-all focus:border-brand focus:bg-white focus:ring-2 focus:ring-brand"
                      placeholder={t.products.modal.emailPlaceholder}
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 flex items-center gap-2 text-sm font-medium text-steel-700">
                      <Phone size={16} className="text-brand-light" />
                      {t.products.modal.phoneLabel} <span className="text-red-500">*</span>
                    </label>
                    <input
                      required
                      type="tel"
                      className="w-full rounded-lg border border-steel-200 bg-steel-50 px-4 py-3 outline-none transition-all focus:border-brand focus:bg-white focus:ring-2 focus:ring-brand"
                      placeholder={t.products.modal.phonePlaceholder}
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 flex items-center gap-2 text-sm font-medium text-steel-700">
                    <MessageSquare size={16} className="text-brand-light" />
                    {t.products.modal.messageLabel} <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    required
                    rows={5}
                    className="w-full resize-none rounded-lg border border-steel-200 bg-steel-50 px-4 py-3 outline-none transition-all focus:border-brand focus:bg-white focus:ring-2 focus:ring-brand"
                    placeholder={t.contact.form.messagePlaceholder}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  ></textarea>
                </div>

                <details
                  open={showOptionalFields}
                  onToggle={(event) => setShowOptionalFields((event.currentTarget as HTMLDetailsElement).open)}
                  className="rounded-xl border border-steel-200 bg-steel-50/70"
                >
                  <summary className="cursor-pointer list-none px-4 py-3 text-sm font-semibold text-steel-700">
                    {t.products.modal.optionalDetailsLabel}
                  </summary>
                  <div className="space-y-4 border-t border-steel-200 px-4 py-4">
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                      <div>
                        <label className="mb-1.5 flex items-center gap-2 text-sm font-medium text-steel-700">
                          <Building2 size={16} className="text-brand-light" />
                          {t.products.modal.companyLabel}
                        </label>
                        <input
                          type="text"
                          className="w-full rounded-lg border border-steel-200 bg-white px-4 py-3 outline-none transition-all focus:border-brand focus:bg-white focus:ring-2 focus:ring-brand"
                          placeholder={t.products.modal.companyPlaceholder}
                          value={formData.company}
                          onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        />
                      </div>
                    </div>

                    <div>
                      <label className="mb-1.5 flex items-center gap-2 text-sm font-medium text-steel-700">
                        <Globe size={16} className="text-brand-light" />
                        {t.products.modal.countryLabel}
                      </label>
                      <input
                        type="text"
                        className="w-full rounded-lg border border-steel-200 bg-white px-4 py-3 outline-none transition-all focus:border-brand focus:bg-white focus:ring-2 focus:ring-brand"
                        placeholder={t.products.modal.countryPlaceholder}
                        value={formData.country}
                        onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                      />
                    </div>

                    <div>
                      <label className="mb-1.5 flex items-center gap-2 text-sm font-medium text-steel-700">
                        <FileText size={16} className="text-brand-light" />
                        {t.products.modal.tradeTermLabel}
                      </label>
                      <select
                        className="w-full rounded-lg border border-steel-200 bg-white px-4 py-3 outline-none transition-all focus:border-brand focus:bg-white focus:ring-2 focus:ring-brand"
                        value={formData.tradeTerm}
                        onChange={(e) => setFormData({ ...formData, tradeTerm: e.target.value })}
                      >
                        <option value="">{t.products.modal.tradeTermPlaceholder}</option>
                        {t.products.modal.tradeTerms.map((term) => (
                          <option key={term} value={term}>
                            {term}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="mb-1.5 flex items-center gap-2 text-sm font-medium text-steel-700">
                        <FileText size={16} className="text-brand-light" />
                        {t.contact.form.subjectLabel}
                      </label>
                      <select
                        className="w-full rounded-lg border border-steel-200 bg-white px-4 py-3 outline-none transition-all focus:border-brand focus:bg-white focus:ring-2 focus:ring-brand"
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      >
                        {t.contact.form.subjects.map((subject) => (
                          <option key={subject} value={subject}>
                            {subject}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </details>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand py-4 font-bold text-white shadow-md transition-all hover:-translate-y-0.5 hover:bg-brand-light hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-70 disabled:transform-none"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                        {t.products.modal.saving}
                      </>
                    ) : (
                      <>
                        {t.contact.form.send} <Send size={18} />
                      </>
                    )}
                  </button>
                  <p className="mt-4 text-center text-xs text-steel-400">{t.products.modal.securityNote}</p>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactClient;
