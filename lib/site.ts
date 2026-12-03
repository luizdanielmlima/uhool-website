/** Base URL of the event manager app (uhool-client). */
export const APP_URL = (
  process.env.NEXT_PUBLIC_APP_URL ?? "https://uhool-client.onrender.com"
).replace(/\/$/, "");

export const SIGN_IN_URL = `${APP_URL}/entrar`;
export const CREATE_ACCOUNT_URL = `${APP_URL}/criar-conta`;

/** Public address of this website, used for canonical and Open Graph URLs. */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.uhool.com.br"
).replace(/\/$/, "");
