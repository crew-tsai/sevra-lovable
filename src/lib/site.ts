// Where the website hands off to the Sevra app. Sign-in and the legal pages
// live in the app, not here: the legal URLs are registered with Meta and must
// keep working, and their text is maintained with the product.
export const APP_URL = "https://sevra-xi.vercel.app";

export const SIGN_IN_URL = `${APP_URL}/signin`;
export const PRIVACY_URL = `${APP_URL}/privacy`;
export const TERMS_URL = `${APP_URL}/terms`;
export const DATA_DELETION_URL = `${APP_URL}/data-deletion`;
