'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { useRouter, useParams } from 'next/navigation';
import { X, Mail, User, MessageSquare, CheckCircle, Send, Globe, FileText, Phone, Building2 } from 'lucide-react';
import type { LocalizedProduct } from '../lib/products';
import { submitInquiry } from '../services/api';
import type { Translations } from '../lib/translations';
import { getInquiryAttribution } from '../lib/inquiry';

type Props = {
  product: LocalizedProduct;
  t: Translations;
  mobileSticky?: boolean;
};

const WhatsAppIcon = ({ size = 18 }: { size?: number }) => (
  <svg aria-hidden="true" viewBox="0 0 24 24" width={size} height={size} fill="currentColor">
    <path d="M19.05 4.94A9.87 9.87 0 0 0 12 2a9.96 9.96 0 0 0-8.63 14.95L2 22l5.2-1.36A10 10 0 0 0 12 22a10 10 0 0 0 7.05-17.06Zm-7.05 15.37a8.3 8.3 0 0 1-4.23-1.16l-.3-.18-3.08.81.82-3-.2-.31a8.31 8.31 0 1 1 6.99 3.84Zm4.56-6.2c-.25-.13-1.47-.72-1.7-.81-.23-.08-.4-.12-.57.13-.17.25-.66.81-.8.97-.15.17-.3.19-.55.07-.25-.13-1.04-.38-1.98-1.2a7.38 7.38 0 0 1-1.37-1.7c-.14-.25-.02-.38.11-.51.11-.11.25-.3.38-.45.13-.15.17-.25.26-.42.08-.17.04-.32-.02-.45-.06-.13-.57-1.37-.78-1.88-.2-.48-.4-.42-.56-.42h-.47c-.17 0-.45.06-.68.32-.23.25-.87.85-.87 2.07 0 1.22.9 2.4 1.02 2.57.13.17 1.77 2.7 4.29 3.79.6.26 1.07.42 1.44.54.61.19 1.16.16 1.6.1.49-.07 1.47-.6 1.68-1.18.21-.58.21-1.08.15-1.18-.06-.1-.23-.16-.49-.29Z" />
  </svg>
);

const ProductInquiryButton: React.FC<Props> = ({ product, t, mobileSticky = false }) => {
  const router = useRouter();
  const params = useParams();
  const locale = (params?.locale as string) || 'en';
  const whatsappHref = `https://wa.me/${t.contactSidebar.whatsappId.replace(/[^\d]/g, '')}`;
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showOptionalFields, setShowOptionalFields] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    country: '',
    tradeTerm: '',
    application: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  useEffect(() => {
    if (!isModalOpen) {
      document.body.style.overflow = '';
      return;
    }

    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isModalOpen]);

  const openInquiry = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      company: '',
      country: '',
      tradeTerm: '',
      application: '',
      message: t.products.modal.defaultMessage.replace('{product}', product.name),
    });
    setShowOptionalFields(false);
    setIsModalOpen(true);
    setSubmitSuccess(false);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const attribution = getInquiryAttribution();
      await submitInquiry({
        formType: 'product_detail_inquiry',
        productId: product.id,
        productName: product.name,
        customerName: formData.name,
        customerEmail: formData.email,
        customerPhone: formData.phone,
        companyName: formData.company,
        country: formData.country,
        tradeTerm: formData.tradeTerm,
        application: formData.application,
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
    <>
      <button
        onClick={openInquiry}
        className={`${mobileSticky ? 'hidden sm:inline-flex' : 'inline-flex'} items-center gap-2 rounded-lg bg-white px-6 py-3 font-semibold text-steel-900 transition-colors hover:bg-steel-100`}
      >
        <Mail size={18} />
        {t.products.inquire}
      </button>

      {mobileSticky && (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-steel-200 bg-white/95 p-4 pb-[calc(1rem+env(safe-area-inset-bottom))] shadow-[0_-8px_24px_rgba(15,23,42,0.12)] backdrop-blur sm:hidden">
          <button
            onClick={openInquiry}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-steel-900 px-5 py-4 text-base font-semibold text-white shadow-lg transition-colors hover:bg-brand"
          >
            <Mail size={18} />
            {t.products.inquire}
          </button>
        </div>
      )}

      {isModalOpen && (
        <div className="fixed inset-0 z-[60] overflow-y-auto p-3 sm:flex sm:items-center sm:justify-center sm:p-4">
          <div className="absolute inset-0 bg-steel-900/60 backdrop-blur-sm transition-opacity" onClick={closeModal}></div>
          <div className="relative my-3 max-h-[calc(100dvh-1.5rem)] w-full max-w-lg overflow-y-auto overscroll-contain rounded-2xl bg-white shadow-2xl animate-in fade-in zoom-in-95 duration-200 sm:my-4 sm:max-h-[calc(100dvh-2rem)]">
            <div className="sticky top-0 z-10 flex items-start justify-between border-b border-steel-100 bg-gradient-to-r from-steel-50 to-white px-5 py-5 sm:px-8 sm:py-6">
              <div>
                <h3 className="text-xl font-bold text-steel-900 sm:text-2xl">{t.products.modal.title}</h3>
                <p className="mt-1 text-sm text-steel-500">{t.products.modal.subtitle}</p>
              </div>
              <button
                onClick={closeModal}
                className="rounded-full border border-steel-100 bg-white p-2 text-steel-400 shadow-sm transition-all hover:bg-red-50 hover:text-red-500"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-5 sm:p-8">
              {submitSuccess ? (
                <div className="animate-in fade-in slide-in-from-bottom-4 flex flex-col items-center py-12 text-center duration-500">
                  <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-green-100 text-green-600 shadow-sm">
                    <CheckCircle size={40} />
                  </div>
                  <h4 className="mb-2 text-2xl font-bold text-steel-900">{t.products.modal.successTitle}</h4>
                  <p className="mx-auto mb-4 max-w-xs text-steel-600">
                    {t.products.modal.successBody} <span className="font-semibold text-steel-900">{formData.email}</span>.
                  </p>
                  <button
                    onClick={closeModal}
                    className="rounded-lg bg-steel-100 px-6 py-2 font-medium text-steel-700 transition-colors hover:bg-steel-200"
                  >
                    {t.products.modal.close}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="flex items-center gap-4 rounded-xl border border-blue-100 bg-blue-50/50 p-4">
                    <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg">
                      <Image src={product.image} alt="" fill sizes="48px" className="object-cover" />
                    </div>
                    <div className="overflow-hidden">
                      <p className="mb-0.5 text-xs font-bold uppercase tracking-wider text-blue-600">{t.products.modal.productLabel}</p>
                      <p className="truncate text-sm font-semibold text-steel-900">{product.name}</p>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-green-200 bg-green-50/80 p-4">
                    <div className="flex items-start justify-between gap-3">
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

                  <div className="space-y-4">
                    <div>
                      <label className="mb-1.5 flex items-center gap-2 text-sm font-medium text-steel-700">
                        <User size={16} className="text-brand-light" />
                        {t.products.modal.nameLabel}
                      </label>
                      <input
                        type="text"
                        className="w-full rounded-lg border border-steel-200 bg-steel-50 px-4 py-3 outline-none transition-all focus:border-brand focus:bg-white focus:ring-2 focus:ring-brand"
                        placeholder={t.products.modal.namePlaceholder}
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      />
                    </div>

                    <div className="grid gap-4 md:grid-cols-2">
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
                        placeholder={t.products.modal.messagePlaceholder}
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
                      </div>
                    </details>
                  </div>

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
                          {t.products.modal.submit} <Send size={18} />
                        </>
                      )}
                    </button>
                    <p className="mt-4 text-center text-xs text-steel-400">{t.products.modal.securityNote}</p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ProductInquiryButton;
