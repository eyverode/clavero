// Permission for one thing: the hidden folder of Clavero in the Drive of the person. No password, no other file.
import { driveClient } from '../vendor/identity.js';

const PAGE = 'https://accounts.google.com/o/oauth2/v2/auth', SCOPE = 'https://www.googleapis.com/auth/drive.appdata';
const { session } = chrome.storage;

async function ask(interactive, email) {
  const state = crypto.randomUUID();
  const url = PAGE + '?' + new URLSearchParams({ client_id: driveClient, response_type: 'token', redirect_uri: chrome.identity.getRedirectURL(), scope: SCOPE, state,
    prompt: interactive ? 'select_account' : 'none', ...(email && { login_hint: email }) });
  let back;
  try { back = await chrome.identity.launchWebAuthFlow({ url, interactive }); }
  catch (e) { throw Error(/could not be loaded/i.test(e.message) ? 'offline' : interactive ? 'closed' : 'auth'); }
  const p = new URLSearchParams(new URL(back).hash.slice(1));
  // Google lets people untick the permission: without it there is no folder.
  if (p.get('state') !== state || !p.get('access_token') || !p.get('scope')?.split(' ').includes(SCOPE)) throw Error('auth');
  await session.set({ driveToken: { value: p.get('access_token'), until: Date.now() + (Number(p.get('expires_in')) - 60) * 1000 } });
  return p.get('access_token');
}
export const grant = email => ask(true, email);
// Tokens last an hour. The next one comes without a window while Google still has the session open.
export async function token(email, renew) {
  const { driveToken: t } = await session.get('driveToken');
  return !renew && t?.until > Date.now() ? t.value : ask(false, email);
}
export const forget = () => session.remove('driveToken');
