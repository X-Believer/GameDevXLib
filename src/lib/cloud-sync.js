import { sitePath } from './paths.js';
import {
  applyChanges, changedItems, equalItem, isPortableStorageKey, normalizeItem, portableChangeEvent,
  readPortableData, replacePortableData,
} from './portable-data.js';

const project = import.meta.env.PUBLIC_GDX_SUPABASE_URL?.trim().match(/^https:\/\/([a-z0-9]+)\.supabase\.co\/?$/);
const key = import.meta.env.PUBLIC_GDX_SUPABASE_PUBLISHABLE_KEY?.trim();
export const cloudConfigured = Boolean(project && /^sb_publishable_[A-Za-z0-9_-]+$/.test(key ?? ''));
const sessionKey = `gdx-sync-session-v1:${project?.[1]}`;
const stateKey = `gdx-sync-workspace-v1:${project?.[1]}`;
const callback = () => new URL(sitePath('sync/'), location.origin);
const cloudEvent = 'gdx:cloud-sync';
let sdk;
let work = Promise.resolve();
let timer;
let status = { phase: cloudConfigured ? 'guest' : 'unconfigured', busy: false };

function readWorkspace() {
  const value = localStorage.getItem(stateKey);
  return value ? JSON.parse(value) : null;
}

function show(next) {
  status = { ...next, busy: Boolean(next.busy) };
  window.dispatchEvent(new CustomEvent(cloudEvent, { detail: status }));
}

export function observeCloud(render) {
  window.addEventListener(cloudEvent, event => render(event.detail));
  render(status);
}

function enqueue(action) {
  // A document serializes its own actions; the browser lock also covers other
  // tabs and the same-origin article iframe sharing this workspace.
  const run = () => navigator.locks ? navigator.locks.request(stateKey, action) : action();
  const current = work.then(run);
  work = current.catch(() => {});
  return current;
}

async function connect() {
  if (!sdk) sdk = import('@supabase/supabase-js').then(({ createClient }) => {
    const client = createClient(`https://${project[1]}.supabase.co`, key, {
      auth: {
        flowType: 'pkce', storageKey: sessionKey, detectSessionInUrl: false,
        storage: {
          getItem: name => localStorage.getItem(name),
          removeItem: name => localStorage.removeItem(name),
          setItem(name, value) {
            if (name === sessionKey) {
              const session = JSON.parse(value);
              delete session.provider_token;
              delete session.provider_refresh_token;
              value = JSON.stringify(session);
            }
            localStorage.setItem(name, value);
          },
        },
      },
    });
    client.auth.onAuthStateChange(event => {
      if (['SIGNED_IN', 'SIGNED_OUT'].includes(event)) queueSync(0);
    });
    return client;
  }).catch(error => {
    sdk = undefined;
    throw error;
  });
  return sdk;
}

function clearCallback() {
  const url = new URL(location.href);
  if (url.pathname !== callback().pathname) return false;
  const fragment = new URLSearchParams(url.hash.slice(1));
  const fragmentError = fragment.has('error') || fragment.has('error_code');
  const failed = fragmentError || url.searchParams.has('error') || url.searchParams.has('error_code');
  if (fragmentError) url.hash = '';
  for (const name of ['code', 'error', 'error_description', 'error_code']) url.searchParams.delete(name);
  if (url.href !== location.href) history.replaceState(history.state, '', url);
  return failed;
}

function queueSync(delay = 700) {
  if (!cloudConfigured) return;
  clearTimeout(timer);
  timer = setTimeout(syncCloud, delay);
}

function pendingCallback() {
  return location.pathname === callback().pathname && /[?&#](code|error|error_code)=/.test(location.search + location.hash);
}

function started() {
  return Boolean(localStorage.getItem(sessionKey) || readWorkspace() || pendingCallback());
}

export async function checkCloudSetup() {
  if (!cloudConfigured) return;
  try {
    if (started()) return;
    show({ phase: 'guest', busy: true });
    const url = `https://${project[1]}.supabase.co/auth/v1/settings`;
    const response = await fetch(url, { headers: { apikey: key }, signal: AbortSignal.timeout(8000) });
    if (!response.ok) throw new Error('Auth settings unavailable');
    const settings = await response.json();
    if (!started()) show({ phase: settings.external?.github ? 'guest' : 'setup-pending' });
  } catch {
    show({ phase: 'setup-error' });
  }
}

function rowResult({ item_key: key, item_value: value, item_revision: revision }) {
  const normalized = value === null ? null : normalizeItem(key, value);
  return typeof key === 'string' && typeof revision === 'string' && normalized !== undefined
    ? [key, { value: normalized, revision }] : null;
}

async function download(client, owner) {
  const rows = new Map();
  let cursor = '';
  for (;;) {
    const { data, error } = await client.from('gdx_sync_items').select('item_key,item_value,item_revision')
      .eq('owner_id', owner).gt('item_key', cursor).order('item_key').limit(250);
    if (error) throw error;
    for (const row of data) {
      const item = rowResult(row);
      if (item) rows.set(...item);
    }
    if (data.length < 250) return rows;
    cursor = data.at(-1).item_key;
  }
}

function live(rows) {
  return new Map([...rows].filter(([, row]) => row.value !== null).map(([key, row]) => [key, row.value]));
}

function saveWorkspace(workspace, next, previous) {
  replacePortableData(next);
  try {
    if (workspace) localStorage.setItem(stateKey, JSON.stringify(workspace));
    else localStorage.removeItem(stateKey);
  } catch (error) {
    replacePortableData(previous);
    throw error;
  }
}

function restoreGuest(workspace) {
  saveWorkspace(null, new Map(workspace.guest), readPortableData());
}

async function reconcile(client, owner, workspace, startMode) {
  const before = readPortableData();
  const previous = new Map(workspace?.known ?? []);
  const remote = await download(client, owner);
  const edits = workspace ? changedItems(live(previous), before) : new Map(startMode === 'merge' ? before : []);
  const conflict = new Map(workspace?.conflict ?? []);
  const writes = [];
  // Keep deletions in the remote baseline. A device that missed a deletion
  // must not recreate that record when it next uploads its local changes.
  for (const [key, value] of edits) {
    const base = previous.get(key)?.revision ?? null;
    const current = remote.get(key);
    if (equalItem(value, current?.value ?? null)) continue;
    if (base === (current?.revision ?? null)) writes.push({ key, value, expected: base });
    else if (workspace && value !== null) conflict.set(key, value);
  }
  for (let offset = 0; offset < writes.length; offset += 100) {
    const batch = writes.slice(offset, offset + 100);
    const { data, error } = await client.rpc('gdx_sync_push', { expected_owner: owner, changes: batch });
    if (error) throw error;
    const results = new Map(data.map(rowResult).filter(Boolean));
    for (const { key, value } of batch) {
      const current = results.get(key);
      if (!current) throw new Error('Missing cloud revision');
      remote.set(key, current);
      if (workspace && !equalItem(value, current.value) && value !== null) conflict.set(key, value);
    }
  }

  const { data: { session }, error } = await client.auth.getSession();
  if (error || session?.user.id !== owner) throw error ?? new Error('Cloud account changed');
  const recent = readPortableData();
  // Network requests can outlive a local edit. Keep it visible locally and
  // leave it out of the baseline so the next pass can upload it.
  const newEdits = workspace ? changedItems(before, recent) : new Map();
  const next = applyChanges(live(remote), newEdits);
  const last = Date.now();
  const guest = workspace?.guest ?? [...recent];
  saveWorkspace({ owner, known: [...remote], guest, conflict: [...conflict], last }, next, recent);
  if (newEdits.size) queueSync();
  return { phase: 'active', last, conflict: Boolean(conflict.size) };
}

export function syncCloud(startMode) {
  if (!cloudConfigured) return;
  return enqueue(async () => {
    try {
      if (!started()) return;
      show({ ...status, busy: true });
      const hadCallback = pendingCallback();
      const client = await connect();
      const authCode = hadCallback ? new URL(location.href).searchParams.get('code') : null;
      if (authCode) {
        const { error: exchangeError } = await client.auth.exchangeCodeForSession(authCode);
        if (exchangeError) {
          clearCallback();
          show({ phase: 'login-error' });
          return;
        }
      }
      const { data: { session }, error } = await client.auth.getSession();
      const declined = clearCallback();
      if (error) throw error;
      const owner = session?.user.id;
      let workspace = readWorkspace();
      if (workspace && workspace.owner !== owner) {
        restoreGuest(workspace);
        workspace = null;
      }
      if (!owner) show({ phase: declined || hadCallback ? 'login-error' : 'guest' });
      else if (workspace || startMode) show(await reconcile(client, owner, workspace, startMode));
      else show({ phase: 'choose' });
    } catch {
      let workspace;
      let hasSession = false;
      try {
        workspace = readWorkspace();
        hasSession = Boolean(localStorage.getItem(sessionKey));
      } catch { /* Browser storage is unavailable. */ }
      show({ phase: workspace ? 'sync-error' : 'error', hasSession, last: workspace?.last, conflict: Boolean(workspace?.conflict?.length) });
    }
  });
}

export async function signInCloud() {
  if (!cloudConfigured || status.busy) return;
  show({ phase: 'guest', busy: true });
  try {
    const client = await connect();
    const { data, error } = await client.auth.signInWithOAuth({
      provider: 'github', options: { redirectTo: callback().href, skipBrowserRedirect: true },
    });
    if (error || !data.url) throw error ?? new Error('Missing GitHub sign-in URL');
    // The music shell can show this page inside its reader iframe. OAuth must
    // navigate the tab itself so the provider is free to deny being framed.
    (window.top ?? window).location.assign(data.url);
  } catch { show({ phase: 'login-error' }); }
}

export function cloudConflicts() {
  return new Map(readWorkspace()?.conflict ?? []);
}

export function signOutCloud(confirmLoss) {
  return enqueue(async () => {
    show({ ...status, busy: true });
    try {
      const client = await connect();
      const { data: { session }, error } = await client.auth.getSession();
      if (error) throw error;
      let workspace = readWorkspace();
      if (workspace && session?.user.id === workspace.owner) {
        try { await reconcile(client, workspace.owner, workspace); } catch { /* Keep local changes available for export. */ }
        workspace = readWorkspace();
      }
      const pending = workspace && (workspace.conflict?.length ||
        changedItems(live(new Map(workspace.known)), readPortableData()).size);
      if (pending && !confirmLoss()) {
        show({ phase: 'active', last: workspace.last, conflict: Boolean(workspace.conflict?.length) });
        return;
      }
      const { error: signOutError } = await client.auth.signOut({ scope: 'local' });
      if (signOutError) throw signOutError;
      if (workspace) restoreGuest(workspace);
      show({ phase: 'guest' });
    } catch {
      show({ ...status, phase: 'logout-error', busy: false });
    }
  });
}

export function mountCloudSync() {
  if (!cloudConfigured) return;
  window.addEventListener(portableChangeEvent, () => queueSync());
  window.addEventListener('storage', event => {
    if (event.key === null || isPortableStorageKey(event.key) || event.key === sessionKey) queueSync();
  });
  window.addEventListener('online', () => queueSync(0));
  window.addEventListener('pageshow', () => queueSync(0));
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) queueSync(0);
  });
  setInterval(() => { if (!document.hidden) queueSync(0); }, 120000);
  syncCloud();
}
