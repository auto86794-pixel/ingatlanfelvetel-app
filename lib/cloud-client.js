import { createClient } from '@neon/neon-js/supabase';
// Public Neon endpoint. Database access is restricted by authenticated RLS policies.
const URL = 'https://ep-blue-mountain-bhis1ox1.c-10.eu-central-1.aws.neon.tech/ingatlanfelvetel';
export const cloudAuthUrl = 'https://ep-blue-mountain-bhis1ox1.neonauth.c-10.eu-central-1.aws.neon.tech/ingatlanfelvetel/auth';
let client;
export const activeAccount = () => {
  const id = localStorage.getItem('intake-active-account');
  return /^[0-9a-f-]{36}$/i.test(id || '') ? id : '';
};
export function getCloud() {
  client ??= createClient(URL);
  return client;
}
