/**
 * Data saved into the page at build time (see scripts/prerender.mjs), so visitors
 * and search engines see products straight away. Pages still fetch the latest
 * data from Firestore after loading.
 */
export function getInitialData(name) {
  return globalThis.__INITIAL_DATA__?.[name] ?? []
}

/** True when Firestore could not be reached and returned an empty result instead. */
export function isOffline(snapshot) {
  return snapshot.empty && snapshot.metadata.fromCache
}
