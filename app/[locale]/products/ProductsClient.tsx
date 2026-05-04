'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { X, Mail, User, MessageSquare, CheckCircle, Globe, FileText, Phone, Building2, Send } from 'lucide-react';
import type { Product } from '../../../types';
import { submitInquiry } from '../../../services/api';
import type { Translations } from '../../../lib/translations';
import type { Locale } from '../../../lib/i18n';
import { getInquiryAttribution } from '../../../lib/inquiry';
import { getLocalizedProducts } from '../../../lib/products';
import { withLocale } from '../../../lib/routes';

type ProductsClientProps = {
  t: Translations;
  locale: Locale;
};

const ProductsClient: React.FC<ProductsClientProps> = ({ t, locale }) => {
  const router = useRouter();
  const products = getLocalizedProducts(locale);

  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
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

  const openInquiry = (product: Product) => {
    setSelectedProduct(product);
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
    setTimeout(() => setSelectedProduct(null), 300);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const attribution = getInquiryAttribution();
      await submitInquiry({
        formType: 'product_inquiry',
        productId: selectedProduct?.id,
        productName: selectedProduct?.name,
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
    <div className="bg-white min-h-screen py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-steel-900 mb-4">{t.products.title}</h1>
          <p className="text-lg text-steel-600 max-w-3xl mx-auto">
            {t.products.intro}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {products.map((product) => (
            <div key={product.id} className="group bg-white rounded-xl shadow-lg overflow-hidden border border-steel-100 hover:shadow-2xl hover:border-brand/20 transition-all duration-300 flex flex-col">
              <Link href={withLocale(locale, `/products/${product.slug}`)} className="block h-64 overflow-hidden relative">
                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors z-10"></div>
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute top-4 right-4 z-20 bg-white/95 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-brand uppercase tracking-wider shadow-sm">
                  {product.categoryLabel}
                </div>
              </Link>
              <div className="p-6 flex-1 flex flex-col">
                <Link
                  href={withLocale(locale, `/products/${product.slug}`)}
                  className="text-xl font-bold text-steel-900 mb-3 group-hover:text-brand transition-colors"
                >
                  {product.name}
                </Link>
                <p className="text-steel-600 mb-4 text-sm leading-relaxed flex-1">
                  {product.description}
                </p>
                <div className="mb-4 rounded-lg border border-teal-100 bg-teal-50 px-4 py-3">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-teal-800">
                    {t.products.quoteBasisLabel}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {product.quoteBasis.slice(0, 3).map((item) => (
                      <span key={item} className="rounded-md bg-white px-2 py-1 text-xs font-medium text-steel-700">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="bg-steel-50 p-4 rounded-lg mb-6 border border-steel-100">
                  <h4 className="text-xs font-semibold text-steel-500 uppercase tracking-wider mb-2">{t.products.specsLabel}</h4>
                  <ul className="text-sm text-steel-700 space-y-1">
                    {product.specs.map((spec, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-brand-light rounded-full"></span>
                        {spec}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <Link
                    href={withLocale(locale, `/products/${product.slug}`)}
                    className="w-full py-3 px-4 border border-steel-300 text-steel-900 rounded-lg hover:border-brand hover:text-brand transition-all duration-200 font-medium text-center"
                  >
                    {t.products.learnMore}
                  </Link>
                  <button
                    onClick={() => openInquiry(product)}
                    className="w-full py-3 bg-steel-900 text-white rounded-lg hover:bg-brand hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 font-medium flex items-center justify-center gap-2"
                  >
                    <Mail size={18} />
                    {t.products.inquire}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-[60] overflow-y-auto p-4 sm:flex sm:items-center sm:justify-center">
          <div className="absolute inset-0 bg-steel-900/60 backdrop-blur-sm transition-opacity" onClick={closeModal}></div>
          <div className="relative my-4 w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl animate-in fade-in zoom-in-95 duration-200 max-h-[calc(100dvh-2rem)] overflow-y-auto overscroll-contain">
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-steel-100 bg-gradient-to-r from-steel-50 to-white px-8 py-6">
              <div>
                <h3 className="text-2xl font-bold text-steel-900">{t.products.modal.title}</h3>
                <p className="text-sm text-steel-500 mt-1">{t.products.modal.subtitle}</p>
              </div>
              <button
                onClick={closeModal}
                className="p-2 bg-white rounded-full text-steel-400 hover:text-red-500 hover:bg-red-50 transition-all shadow-sm border border-steel-100"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-8">
              {submitSuccess ? (
                <div className="text-center py-12 flex flex-col items-center animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6 shadow-sm">
                    <CheckCircle size={40} />
                  </div>
                  <h4 className="text-2xl font-bold text-steel-900 mb-2">{t.products.modal.successTitle}</h4>
                  <p className="text-steel-600 max-w-xs mx-auto mb-4">
                    {t.products.modal.successBody} <span className="font-semibold text-steel-900">{formData.email}</span>.
                  </p>
                  <button
                    onClick={closeModal}
                    className="px-6 py-2 bg-steel-100 text-steel-700 font-medium rounded-lg hover:bg-steel-200 transition-colors"
                  >
                    {t.products.modal.close}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {selectedProduct && (
                    <div className="flex items-center gap-4 p-4 bg-blue-50/50 border border-blue-100 rounded-xl">
                      <div className="relative h-12 w-12 rounded-lg overflow-hidden shrink-0">
                        <Image src={selectedProduct.image} alt={selectedProduct.name} fill sizes="48px" className="object-cover" />
                      </div>
                      <div className="overflow-hidden">
                        <p className="text-xs text-blue-600 font-bold uppercase tracking-wider mb-0.5">{t.products.modal.productLabel}</p>
                        <p className="text-sm font-semibold text-steel-900 truncate">{selectedProduct.name}</p>
                      </div>
                    </div>
                  )}

                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-steel-700 mb-1.5 flex items-center gap-2">
                        <User size={16} className="text-brand-light" />
                        {t.products.modal.nameLabel} <span className="text-red-500">*</span>
                      </label>
                      <input
                        required
                        type="text"
                        className="w-full px-4 py-3 bg-steel-50 border border-steel-200 rounded-lg focus:bg-white focus:ring-2 focus:ring-brand focus:border-brand outline-none transition-all"
                        placeholder={t.products.modal.namePlaceholder}
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-steel-700 mb-1.5 flex items-center gap-2">
                          <Mail size={16} className="text-brand-light" />
                          {t.products.modal.emailLabel} <span className="text-red-500">*</span>
                        </label>
                        <input
                          required
                          type="email"
                          className="w-full px-4 py-3 bg-steel-50 border border-steel-200 rounded-lg focus:bg-white focus:ring-2 focus:ring-brand focus:border-brand outline-none transition-all"
                          placeholder={t.products.modal.emailPlaceholder}
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-steel-700 mb-1.5 flex items-center gap-2">
                          <Phone size={16} className="text-brand-light" />
                          {t.products.modal.phoneLabel} <span className="text-red-500">*</span>
                        </label>
                        <input
                          required
                          type="tel"
                          className="w-full px-4 py-3 bg-steel-50 border border-steel-200 rounded-lg focus:bg-white focus:ring-2 focus:ring-brand focus:border-brand outline-none transition-all"
                          placeholder={t.products.modal.phonePlaceholder}
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-steel-700 mb-1.5 flex items-center gap-2">
                        <MessageSquare size={16} className="text-brand-light" />
                        {t.products.modal.messageLabel} <span className="text-red-500">*</span>
                      </label>
                      <textarea
                        required
                        rows={4}
                        className="w-full px-4 py-3 bg-steel-50 border border-steel-200 rounded-lg focus:bg-white focus:ring-2 focus:ring-brand focus:border-brand outline-none resize-none transition-all"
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
                        <div>
                          <label className="block text-sm font-medium text-steel-700 mb-1.5 flex items-center gap-2">
                            <Building2 size={16} className="text-brand-light" />
                            {t.products.modal.companyLabel}
                          </label>
                          <input
                            type="text"
                            className="w-full px-4 py-3 bg-white border border-steel-200 rounded-lg focus:bg-white focus:ring-2 focus:ring-brand focus:border-brand outline-none transition-all"
                            placeholder={t.products.modal.companyPlaceholder}
                            value={formData.company}
                            onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-steel-700 mb-1.5 flex items-center gap-2">
                            <Globe size={16} className="text-brand-light" />
                            {t.products.modal.countryLabel}
                          </label>
                          <input
                            type="text"
                            className="w-full px-4 py-3 bg-white border border-steel-200 rounded-lg focus:bg-white focus:ring-2 focus:ring-brand focus:border-brand outline-none transition-all"
                            placeholder={t.products.modal.countryPlaceholder}
                            value={formData.country}
                            onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-steel-700 mb-1.5 flex items-center gap-2">
                            <FileText size={16} className="text-brand-light" />
                            {t.products.modal.tradeTermLabel}
                          </label>
                          <select
                            className="w-full px-4 py-3 bg-white border border-steel-200 rounded-lg focus:bg-white focus:ring-2 focus:ring-brand focus:border-brand outline-none transition-all"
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
                          <label className="block text-sm font-medium text-steel-700 mb-1.5 flex items-center gap-2">
                            <FileText size={16} className="text-brand-light" />
                            {t.products.modal.applicationLabel}
                          </label>
                          <textarea
                            rows={3}
                            className="w-full px-4 py-3 bg-white border border-steel-200 rounded-lg focus:bg-white focus:ring-2 focus:ring-brand focus:border-brand outline-none resize-none transition-all"
                            placeholder={t.products.modal.applicationPlaceholder}
                            value={formData.application}
                            onChange={(e) => setFormData({ ...formData, application: e.target.value })}
                          ></textarea>
                        </div>
                      </div>
                    </details>
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-4 bg-brand text-white font-bold rounded-xl hover:bg-brand-light hover:shadow-lg hover:-translate-y-0.5 transition-all shadow-md disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          {t.products.modal.saving}
                        </>
                      ) : (
                        <>
                          {t.products.modal.submit} <Send size={18} />
                        </>
                      )}
                    </button>
                    <p className="text-center text-xs text-steel-400 mt-4">
                      {t.products.modal.securityNote}
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductsClient;
