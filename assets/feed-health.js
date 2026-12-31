(function exposeFeedHealth(root) {
  'use strict';

  const STALE_AFTER_MS = 24 * 60 * 60 * 1000;
  const SOURCE_KEYS = ['youtube', 'instagram'];

  function inspectFeed(feed, now = Date.now()) {
    const validObject = Boolean(feed) && typeof feed === 'object' && !Array.isArray(feed);
    const updatedAt = validObject && typeof feed.updated === 'string'
      ? Date.parse(feed.updated)
      : NaN;
    const hasValidTimestamp = Number.isFinite(updatedAt) && updatedAt <= now + 5 * 60 * 1000;
    const isStale = !hasValidTimestamp || now - updatedAt > STALE_AFTER_MS;
    const sourceIssues = SOURCE_KEYS.flatMap(key => {
      const status = validObject && feed.status && typeof feed.status === 'object'
        ? feed.status[key]
        : '';
      if (typeof status !== 'string' || !status.trim()) return [{ key, detail: 'status unavailable' }];
      if (/^failed:/i.test(status)) return [{ key, detail: status.replace(/^failed:\s*/i, '') }];
      if (/^ok \(\d+\)$/i.test(status.trim())) return [];
      return [{ key, detail: `unexpected status: ${status}` }];
    });
    const hasItems = validObject && SOURCE_KEYS.some(key =>
      Array.isArray(feed[key]) && feed[key].some(item =>
        item && typeof item.url === 'string' && /^https?:\/\//i.test(item.url)
      )
    );

    let outcome = 'current';
    if (!validObject || isStale || sourceIssues.length) outcome = 'warning';
    else if (!hasItems) outcome = 'empty';

    return {
      updatedAt: Number.isFinite(updatedAt) ? updatedAt : null,
      hasValidTimestamp,
      isStale,
      sourceIssues,
      hasItems,
      outcome,
      refreshMessageKey: {
        current: 'feedRefreshDone',
        empty: 'feedRefreshEmpty',
        warning: 'feedRefreshWarning',
      }[outcome],
    };
  }

  const api = { STALE_AFTER_MS, inspectFeed };
  root.MatrixFeedHealth = api;
  if (typeof module === 'object' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
