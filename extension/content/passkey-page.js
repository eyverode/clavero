// MAIN world. Wraps navigator.credentials; anything Clavero does not handle goes to the native method.
(() => {
  const creds = navigator.credentials;
  if (!creds || !window.PublicKeyCredential) return;
  const native = { create: creds.create.bind(creds), get: creds.get.bind(creds) };
  const origin = location.origin;
  const post = window.postMessage.bind(window);
  const pending = new Map();

  window.addEventListener('message', e => {
    if (e.source !== window || e.origin !== origin) return;
    const d = e.data;
    const p = d && pending.get(d.rid);
    if (!p) return;
    if (d.__hush === 'ack') clearTimeout(p.timer);
    else if (d.__hush === 'res') p.done(d);
  });

  const toB64 = v => {
    const u = ArrayBuffer.isView(v) ? new Uint8Array(v.buffer, v.byteOffset, v.byteLength) : new Uint8Array(v);
    let s = '';
    for (const c of u) s += String.fromCharCode(c);
    return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  };
  const fromB64 = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0)).buffer;
  const ids = list => Array.from(list || [], c => ({ id: toB64(c.id) }));

  const serialize = {
    get: (pk, o) => ({
      rpId: pk.rpId, challenge: toB64(pk.challenge), allowCredentials: ids(pk.allowCredentials),
      userVerification: pk.userVerification, mediation: o.mediation,
    }),
    create: pk => ({
      rp: { id: pk.rp.id, name: pk.rp.name },
      user: { id: toB64(pk.user.id), name: pk.user.name, displayName: pk.user.displayName },
      challenge: toB64(pk.challenge),
      pubKeyCredParams: Array.from(pk.pubKeyCredParams || [], p => ({ type: p.type, alg: p.alg })),
      excludeCredentials: ids(pk.excludeCredentials),
      authenticatorSelection: pk.authenticatorSelection && { ...pk.authenticatorSelection },
      attestation: pk.attestation,
    }),
  };

  function build(op, r) {
    const define = (proto, props) => Object.create(proto, Object.fromEntries(
      Object.entries(props).map(([k, value]) => [k, { value, enumerable: true }])));
    const json = { clientDataJSON: r.clientDataJSON, authenticatorData: r.authenticatorData };
    let response;
    if (op === 'create') {
      Object.assign(json, {
        attestationObject: r.attestationObject, publicKey: r.publicKey,
        publicKeyAlgorithm: r.publicKeyAlgorithm, transports: r.transports,
      });
      const authData = fromB64(r.authenticatorData);
      const publicKey = fromB64(r.publicKey);
      response = define(window.AuthenticatorAttestationResponse.prototype, {
        clientDataJSON: fromB64(r.clientDataJSON),
        attestationObject: fromB64(r.attestationObject),
        getAuthenticatorData: () => authData.slice(0),
        getPublicKey: () => publicKey.slice(0),
        getPublicKeyAlgorithm: () => r.publicKeyAlgorithm,
        getTransports: () => [...r.transports],
      });
    } else {
      json.signature = r.signature;
      if (r.userHandle) json.userHandle = r.userHandle;
      response = define(window.AuthenticatorAssertionResponse.prototype, {
        clientDataJSON: fromB64(r.clientDataJSON),
        authenticatorData: fromB64(r.authenticatorData),
        signature: fromB64(r.signature),
        userHandle: r.userHandle ? fromB64(r.userHandle) : null,
      });
    }
    return define(window.PublicKeyCredential.prototype, {
      id: r.id, rawId: fromB64(r.rawId), type: 'public-key', authenticatorAttachment: 'platform', response,
      getClientExtensionResults: () => ({}),
      toJSON: () => ({
        id: r.id, rawId: r.rawId, type: 'public-key', authenticatorAttachment: 'platform',
        clientExtensionResults: {}, response: { ...json },
      }),
    });
  }

  // Passkey autofill: the native request runs as always; Clavero replaces it only if it has an answer.
  function conditional(o, options) {
    const rid = crypto.randomUUID();
    const stop = new AbortController();
    const forward = () => stop.abort(o.signal.reason);
    o.signal?.addEventListener('abort', forward);
    return new Promise((resolve, reject) => {
      const end = () => { pending.delete(rid); o.signal?.removeEventListener('abort', forward); };
      pending.set(rid, {
        done(d) {
          let cred;
          try { cred = d.response && build('get', d.response); } catch { /* keep the native request */ }
          if (!cred) return pending.delete(rid);
          end();
          resolve(cred);
          stop.abort();
        },
      });
      const settle = fn => v => { if (pending.has(rid)) post({ __hush: 'abort', rid }, origin); end(); fn(v); };
      native.get({ ...o, signal: stop.signal }).then(settle(resolve), settle(reject));
      post({ __hush: 'req', rid, op: 'get', options }, origin);
    });
  }

  function run(op, o) {
    const pk = o?.publicKey;
    const fallback = () => native[op](o);
    if (!pk || origin === 'null' || o.mediation === 'silent' || (op === 'create' && o.mediation === 'conditional')) return fallback();
    if (op === 'create' && (pk.authenticatorSelection?.authenticatorAttachment === 'cross-platform' ||
        (pk.pubKeyCredParams?.length && !Array.from(pk.pubKeyCredParams).some(p => p.alg === -7)))) return fallback();
    let options;
    try { options = serialize[op](pk, o); } catch { return fallback(); } // native reports the TypeError
    const signal = o.signal;
    const aborted = () => signal.reason ?? new DOMException('The operation was aborted.', 'AbortError');
    if (signal?.aborted) return Promise.reject(aborted());
    if (o.mediation === 'conditional') return conditional(o, options);

    return new Promise((resolve, reject) => {
      const rid = crypto.randomUUID();
      const end = () => {
        clearTimeout(p.timer);
        pending.delete(rid);
        signal?.removeEventListener('abort', onAbort);
      };
      const useNative = () => { end(); fallback().then(resolve, reject); };
      const onAbort = () => { end(); post({ __hush: 'abort', rid }, origin); reject(aborted()); };
      const p = {
        timer: setTimeout(useNative, 1000), // no bridge (extension reloaded)
        done(d) {
          if (d.exists) { end(); return reject(new DOMException('The authenticator was previously registered.', 'InvalidStateError')); }
          if (!d.response) return useNative();
          end();
          try { resolve(build(op, d.response)); } catch (e) { reject(e); }
        },
      };
      pending.set(rid, p);
      signal?.addEventListener('abort', onAbort);
      post({ __hush: 'req', rid, op, options }, origin);
    });
  }

  creds.create = function create(o) { return run('create', o); };
  creds.get = function get(o) { return run('get', o); };
})();
