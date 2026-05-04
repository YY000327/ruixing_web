export type InquiryAttribution = {
  landingPage?: string;
  referrer?: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  utmTerm?: string;
  utmContent?: string;
};

const STORAGE_KEY = 'ruixing_inquiry_attribution';

const getQueryValue = (searchParams: URLSearchParams, key: string) => {
  const value = searchParams.get(key);
  return value && value.trim().length > 0 ? value.trim() : undefined;
};

function getExternalReferrer(currentUrl: URL) {
  if (typeof document === 'undefined' || !document.referrer) {
    return undefined;
  }

  try {
    const referrerUrl = new URL(document.referrer);
    return referrerUrl.origin !== currentUrl.origin ? document.referrer : undefined;
  } catch {
    return document.referrer || undefined;
  }
}

function getCurrentAttribution(): InquiryAttribution {
  const url = new URL(window.location.href);
  const searchParams = url.searchParams;
  return {
    landingPage: `${url.pathname}${url.search}`,
    referrer: getExternalReferrer(url),
    utmSource: getQueryValue(searchParams, 'utm_source'),
    utmMedium: getQueryValue(searchParams, 'utm_medium'),
    utmCampaign: getQueryValue(searchParams, 'utm_campaign'),
    utmTerm: getQueryValue(searchParams, 'utm_term'),
    utmContent: getQueryValue(searchParams, 'utm_content'),
  };
}

function readStoredAttribution(): InquiryAttribution {
  if (typeof window === 'undefined') {
    return {};
  }

  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as InquiryAttribution) : {};
  } catch {
    return {};
  }
}

function writeStoredAttribution(attribution: InquiryAttribution) {
  if (typeof window === 'undefined') {
    return;
  }

  try {
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(attribution));
  } catch {
    // Ignore storage failures and keep the submission flow working.
  }
}

function hasCampaignSignal(attribution: InquiryAttribution) {
  return !!(
    attribution.utmSource ||
    attribution.utmMedium ||
    attribution.utmCampaign ||
    attribution.utmTerm ||
    attribution.utmContent
  );
}

export function persistInquiryAttribution() {
  if (typeof window === 'undefined') {
    return;
  }

  const current = getCurrentAttribution();
  const stored = readStoredAttribution();

  const shouldRefreshStored =
    hasCampaignSignal(current) || !stored.landingPage;

  if (!shouldRefreshStored) {
    return;
  }

  writeStoredAttribution({
    landingPage: current.landingPage || stored.landingPage,
    referrer: current.referrer || stored.referrer,
    utmSource: current.utmSource || stored.utmSource,
    utmMedium: current.utmMedium || stored.utmMedium,
    utmCampaign: current.utmCampaign || stored.utmCampaign,
    utmTerm: current.utmTerm || stored.utmTerm,
    utmContent: current.utmContent || stored.utmContent,
  });
}

export function getInquiryAttribution(): InquiryAttribution {
  if (typeof window === 'undefined') {
    return {};
  }

  const current = getCurrentAttribution();
  const stored = readStoredAttribution();

  return {
    landingPage: stored.landingPage || current.landingPage,
    referrer: stored.referrer || current.referrer,
    utmSource: current.utmSource || stored.utmSource,
    utmMedium: current.utmMedium || stored.utmMedium,
    utmCampaign: current.utmCampaign || stored.utmCampaign,
    utmTerm: current.utmTerm || stored.utmTerm,
    utmContent: current.utmContent || stored.utmContent,
  };
}
