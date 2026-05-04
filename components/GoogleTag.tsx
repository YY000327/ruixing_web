'use client';

import { useEffect } from 'react';
import { persistInquiryAttribution } from '../lib/inquiry';

export default function GoogleTag() {
  useEffect(() => {
    persistInquiryAttribution();
  }, []);

  return null;
}
