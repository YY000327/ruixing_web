import { INQUIRY_TABLE, isSupabaseConfigured, supabase } from './supabaseClient';
import { COMPANY_EMAIL, SITE_NAME } from '../lib/seo';

export interface InquiryData {
  id?: string;
  productId?: string;
  productName?: string;
  customerName: string;
  customerEmail: string;
  customerPhone?: string;
  companyName?: string;
  country?: string;
  tradeTerm?: string;
  application?: string;
  message: string;
  landingPage?: string;
  referrer?: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  utmTerm?: string;
  utmContent?: string;
  formType?: 'contact' | 'product_inquiry' | 'product_detail_inquiry';
  timestamp?: string;
  status?: 'new' | 'read' | 'contacted';
}

function buildRequirementsText(data: Omit<InquiryData, 'id' | 'timestamp' | 'status'>) {
  return [
    data.productName ? `Product: ${data.productName}` : null,
    data.companyName ? `Company: ${data.companyName}` : null,
    data.customerPhone ? `Phone: ${data.customerPhone}` : null,
    data.country ? `Country: ${data.country}` : null,
    data.tradeTerm ? `Trade Term: ${data.tradeTerm}` : null,
    data.application ? `Application: ${data.application}` : null,
    data.landingPage ? `Landing Page: ${data.landingPage}` : null,
    data.referrer ? `Referrer: ${data.referrer}` : null,
    data.utmSource ? `UTM Source: ${data.utmSource}` : null,
    data.utmMedium ? `UTM Medium: ${data.utmMedium}` : null,
    data.utmCampaign ? `UTM Campaign: ${data.utmCampaign}` : null,
    data.utmTerm ? `UTM Term: ${data.utmTerm}` : null,
    data.utmContent ? `UTM Content: ${data.utmContent}` : null,
    `Message: ${data.message}`,
  ]
    .filter(Boolean)
    .join('\n');
}

function getFormType(data: Omit<InquiryData, 'id' | 'timestamp' | 'status'>) {
  if (data.formType) return data.formType;
  return data.productName ? 'product_inquiry' : 'contact';
}

function shouldFallbackToLegacyInsert(error: { code?: string; message?: string }) {
  const message = (error.message || '').toLowerCase();

  return (
    error.code === 'PGRST204' ||
    error.code === '42703' ||
    message.includes('schema cache') ||
    message.includes('could not find') ||
    message.includes('column') ||
    message.includes('does not exist')
  );
}

function buildMailtoFallback(data: Omit<InquiryData, 'id' | 'timestamp' | 'status'>) {
  const requirementsText = buildRequirementsText(data);
  const subject = `Website inquiry${data.productName ? ` - ${data.productName}` : ''}`;
  const body = [
    `New inquiry from ${SITE_NAME}`,
    '',
    `Name: ${data.customerName}`,
    `Email: ${data.customerEmail}`,
    data.customerPhone ? `Phone: ${data.customerPhone}` : null,
    data.companyName ? `Company: ${data.companyName}` : null,
    data.country ? `Country: ${data.country}` : null,
    '',
    requirementsText,
  ]
    .filter(Boolean)
    .join('\n');

  return `mailto:${COMPANY_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body.slice(0, 1800))}`;
}

/**
 * Sends inquiry data to the configured Supabase inquiry table.
 * Defaults to the existing `customs` table and falls back to the original
 * name/email/requirements payload if the structured columns are unavailable.
 */
export const submitInquiry = async (
  data: Omit<InquiryData, 'id' | 'timestamp' | 'status'>
): Promise<void> => {
  if (!isSupabaseConfigured || !supabase) {
    if (typeof window !== 'undefined') {
      window.location.href = buildMailtoFallback(data);
      return;
    }

    throw new Error('Inquiry storage is not configured.');
  }

  const requirementsText = buildRequirementsText(data);
  const structuredPayload = {
    name: data.customerName,
    email: data.customerEmail,
    phone: data.customerPhone || null,
    company: data.companyName || null,
    country: data.country || null,
    product_name: data.productName || null,
    trade_term: data.tradeTerm || null,
    application: data.application || null,
    message: data.message,
    form_type: getFormType(data),
    landing_page: data.landingPage || null,
    referrer: data.referrer || null,
    utm_source: data.utmSource || null,
    utm_medium: data.utmMedium || null,
    utm_campaign: data.utmCampaign || null,
    utm_term: data.utmTerm || null,
    utm_content: data.utmContent || null,
    status: 'new' as const,
    requirements: requirementsText,
  };
  const legacyPayload = {
    name: data.customerName,
    email: data.customerEmail,
    requirements: requirementsText,
  };

  console.log('Submitting inquiry to Supabase...', {
    table: INQUIRY_TABLE,
    name: data.customerName,
    email: data.customerEmail
  });

  try {
    let { error } = await supabase
      .from(INQUIRY_TABLE)
      .insert([structuredPayload]);

    if (error && shouldFallbackToLegacyInsert(error)) {
      console.warn('Structured inquiry insert failed, falling back to legacy payload.', error);
      const legacyResult = await supabase.from(INQUIRY_TABLE).insert([legacyPayload]);
      error = legacyResult.error;
    }

    if (error) {
      if (error.code === '42501') {
        console.error(
          "%c SUPABASE PERMISSION ERROR ", 
          "background: red; color: white; font-weight: bold; padding: 4px;"
        );
        console.error(
          `Your database table '${INQUIRY_TABLE}' does not allow public inserts.\n` +
          "FIX: Go to Supabase SQL Editor and run:\n\n" +
          `CREATE POLICY "Enable insert for everyone" ON "public"."${INQUIRY_TABLE}" FOR INSERT TO anon WITH CHECK (true);`
        );
        throw new Error(`Database permission denied. Admin must enable public inserts on '${INQUIRY_TABLE}' table.`);
      }

      console.error('Supabase Insert Error:', JSON.stringify(error, null, 2));
      throw new Error(error.message || 'Database insert failed');
    }
    
    console.log('API Call Success: Inquiry saved to Supabase');
  } catch (error: any) {
    console.error('Submission Exception:', error);
    throw new Error(error.message || 'Failed to save inquiry to database');
  }
};

/**
 * Helper to retrieve inquiries (Optional: mostly for debugging in this context)
 */
export const getInquiries = async () => {
  if (!isSupabaseConfigured || !supabase) {
    return [];
  }

  try {
    const { data, error } = await supabase
      .from(INQUIRY_TABLE)
      .select('*')
      .order('created_at', { ascending: false });
      
    if (error) throw error;
    return data || [];
  } catch (e) {
    console.error(e);
    return [];
  }
};
