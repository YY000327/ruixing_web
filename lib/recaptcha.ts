export const RECAPTCHA_SITE_KEY = '';

export function loadRecaptchaScript(): Promise<void> {
  return Promise.resolve();
}

export async function getRecaptchaToken(_action: string): Promise<string | null> {
  return null;
}
