'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { Check, Copy, Mail, MessageCircle, X } from 'lucide-react';
import type { Translations } from '../lib/translations';

type ContactSidebarProps = {
  t: Translations;
};

const WhatsAppIcon = ({ size = 24 }: { size?: number }) => (
  <svg aria-hidden="true" viewBox="0 0 24 24" width={size} height={size} fill="currentColor">
    <path d="M19.05 4.94A9.87 9.87 0 0 0 12 2a9.96 9.96 0 0 0-8.63 14.95L2 22l5.2-1.36A10 10 0 0 0 12 22a10 10 0 0 0 7.05-17.06Zm-7.05 15.37a8.3 8.3 0 0 1-4.23-1.16l-.3-.18-3.08.81.82-3-.2-.31a8.31 8.31 0 1 1 6.99 3.84Zm4.56-6.2c-.25-.13-1.47-.72-1.7-.81-.23-.08-.4-.12-.57.13-.17.25-.66.81-.8.97-.15.17-.3.19-.55.07-.25-.13-1.04-.38-1.98-1.2a7.38 7.38 0 0 1-1.37-1.7c-.14-.25-.02-.38.11-.51.11-.11.25-.3.38-.45.13-.15.17-.25.26-.42.08-.17.04-.32-.02-.45-.06-.13-.57-1.37-.78-1.88-.2-.48-.4-.42-.56-.42h-.47c-.17 0-.45.06-.68.32-.23.25-.87.85-.87 2.07 0 1.22.9 2.4 1.02 2.57.13.17 1.77 2.7 4.29 3.79.6.26 1.07.42 1.44.54.61.19 1.16.16 1.6.1.49-.07 1.47-.6 1.68-1.18.21-.58.21-1.08.15-1.18-.06-.1-.23-.16-.49-.29Z" />
  </svg>
);

const ContactSidebar: React.FC<ContactSidebarProps> = ({ t }) => {
  const [isWechatOpen, setIsWechatOpen] = useState(false);
  const [copySuccess, setCopySuccess] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const whatsappHref = `https://wa.me/${t.contactSidebar.whatsappId.replace(/[^\d]/g, '')}`;
  const emailHref = `mailto:${t.contact.email}`;
  const wechatIdValue = t.contactSidebar.wechatId.split(':').pop()?.trim() || t.contactSidebar.wechatId;

  useEffect(() => {
    if (!isWechatOpen) {
      return;
    }

    const handlePointerDown = (event: MouseEvent | TouchEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        setIsWechatOpen(false);
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('touchstart', handlePointerDown);

    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('touchstart', handlePointerDown);
    };
  }, [isWechatOpen]);

  useEffect(() => {
    if (!copySuccess) {
      return;
    }

    const timer = window.setTimeout(() => setCopySuccess(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copySuccess]);

  const handleWechatToggle = () => {
    setCopySuccess(false);
    setIsWechatOpen((value) => !value);
  };

  const handleCopyWechatId = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(wechatIdValue);
      } else {
        const input = document.createElement('input');
        input.value = wechatIdValue;
        document.body.appendChild(input);
        input.select();
        document.execCommand('copy');
        document.body.removeChild(input);
      }

      setCopySuccess(true);
    } catch (error) {
      console.error('Failed to copy WeChat ID', error);
    }
  };

  return (
    <>
      <button
        type="button"
        aria-label={t.contactSidebar.wechat}
        onClick={() => setIsWechatOpen(false)}
        className={`fixed inset-0 z-[44] bg-steel-900/35 backdrop-blur-[1px] transition-opacity sm:hidden ${
          isWechatOpen ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
      />

      <div className="pointer-events-none fixed bottom-[calc(5.25rem+env(safe-area-inset-bottom))] right-3 z-[45] flex flex-col items-end sm:right-0 sm:top-1/2 sm:bottom-auto sm:-translate-y-1/2">
        <div
          ref={containerRef}
          className="pointer-events-auto flex flex-col gap-3 rounded-2xl border border-steel-200 bg-white/95 p-2 shadow-2xl backdrop-blur sm:rounded-l-xl sm:rounded-r-none sm:border-r-0 sm:border-y sm:border-l"
        >
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl border border-transparent bg-white p-3 text-green-500 transition-all duration-300 hover:border-green-600/10 hover:bg-green-500 hover:text-white hover:shadow-lg"
            title={t.contactSidebar.whatsapp}
          >
            <WhatsAppIcon size={24} />
          </a>

          <div className="relative flex items-center">
            <div
              className={`absolute right-full mr-4 hidden min-w-[184px] rounded-2xl border border-steel-100 bg-white p-5 shadow-2xl transition-all duration-200 sm:block ${
                isWechatOpen ? 'visible translate-x-0 scale-100 opacity-100' : 'invisible translate-x-4 scale-95 opacity-0'
              }`}
            >
              <div className="relative mx-auto mb-3 h-32 w-32 rounded-lg border border-steel-100 bg-steel-50 p-2">
                <Image
                  src="/image/wechat.png"
                  alt="WeChat QR Code - Contact Ruixing"
                  fill
                  sizes="128px"
                  className="object-contain mix-blend-multiply"
                />
              </div>
              <p className="text-center font-bold text-gray-800">{t.contactSidebar.wechat}</p>
              <p className="mt-1 text-center text-xs text-gray-500">{t.contactSidebar.wechatId}</p>
              <div className="absolute top-1/2 -right-2 h-4 w-4 rotate-45 border-t border-r border-steel-100 bg-white"></div>
            </div>

            <button
              type="button"
              onClick={handleWechatToggle}
              className={`rounded-xl border p-3 transition-all duration-300 ${
                isWechatOpen
                  ? 'border-green-700/10 bg-green-600 text-white shadow-lg'
                  : 'border-transparent bg-white text-green-600 hover:bg-green-600 hover:text-white hover:shadow-lg'
              }`}
              title={t.contactSidebar.wechat}
            >
              <MessageCircle size={24} />
            </button>
          </div>

          <a
            href={emailHref}
            className="rounded-xl border border-transparent bg-white p-3 text-brand transition-all duration-300 hover:border-brand/10 hover:bg-brand hover:text-white hover:shadow-lg"
            title={t.contactSidebar.emailTitle}
          >
            <Mail size={24} />
          </a>
        </div>
      </div>

      <div
        className={`fixed inset-x-4 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-[46] rounded-3xl border border-steel-200 bg-white p-5 shadow-2xl transition-all duration-200 sm:hidden ${
          isWechatOpen ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-6 opacity-0'
        }`}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-lg font-bold text-steel-900">{t.contactSidebar.wechat}</p>
            <p className="mt-1 text-sm text-steel-500">{t.contactSidebar.wechatHint}</p>
          </div>
          <button
            type="button"
            onClick={() => setIsWechatOpen(false)}
            className="rounded-full border border-steel-200 p-2 text-steel-500 transition-colors hover:bg-steel-50 hover:text-steel-900"
            aria-label="Close WeChat panel"
          >
            <X size={18} />
          </button>
        </div>

        <div className="mt-4 rounded-2xl border border-steel-100 bg-steel-50 p-4">
          <p className="text-sm font-semibold tracking-normal text-steel-700">{t.contactSidebar.wechatId}</p>
          <button
            type="button"
            onClick={handleCopyWechatId}
            className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-green-600 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-green-700"
          >
            {copySuccess ? <Check size={18} /> : <Copy size={18} />}
            {copySuccess ? t.contactSidebar.wechatCopied : t.contactSidebar.wechatAction}
          </button>
        </div>

        <div className="mt-4 flex justify-center">
          <div className="relative h-40 w-40 rounded-2xl border border-steel-100 bg-white p-3 shadow-sm">
            <Image
              src="/image/wechat.png"
              alt="WeChat QR Code - Contact Ruixing"
              fill
              sizes="160px"
              className="object-contain p-3"
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default ContactSidebar;
