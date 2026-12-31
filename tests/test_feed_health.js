const test = require('node:test');
const assert = require('node:assert/strict');
const { inspectFeed, STALE_AFTER_MS } = require('../assets/feed-health.js');

const NOW = Date.parse('2026-12-31T00:00:00.000Z');
const recent = new Date(NOW - 6 * 60 * 60 * 1000).toISOString();

function feed(overrides = {}) {
  return {
    updated: recent,
    status: { youtube: 'ok (1)', instagram: 'ok (1)' },
    youtube: [{ url: 'https://youtube.com/watch?v=abc' }],
    instagram: [{ url: 'https://www.instagram.com/p/abc/' }],
    ...overrides,
  };
}

test('recent saved content with items and no failed source is current', () => {
  const result = inspectFeed(feed(), NOW);
  assert.equal(result.outcome, 'current');
  assert.equal(result.refreshMessageKey, 'feedRefreshDone');
  assert.equal(result.isStale, false);
  assert.deepEqual(result.sourceIssues, []);
});

test('old empty snapshot with an Instagram 429 is a warning, not success', () => {
  const result = inspectFeed({
    updated: '2026-12-18T13:06:12.371Z',
    status: {
      youtube: 'ok (0)',
      instagram: 'failed: HTTP 429 from www.instagram.com',
    },
    youtube: [],
    instagram: [],
  }, NOW);
  assert.equal(result.outcome, 'warning');
  assert.equal(result.refreshMessageKey, 'feedRefreshWarning');
  assert.equal(result.isStale, true);
  assert.deepEqual(result.sourceIssues, [
    { key: 'instagram', detail: 'HTTP 429 from www.instagram.com' },
  ]);
});

test('a recent timestamp does not hide a source failure', () => {
  const result = inspectFeed(feed({
    status: { youtube: 'ok (1)', instagram: 'failed: HTTP 429' },
  }), NOW);
  assert.equal(result.outcome, 'warning');
  assert.equal(result.refreshMessageKey, 'feedRefreshWarning');
});

test('a missing source status cannot be reported as current', () => {
  const result = inspectFeed(feed({ status: { youtube: 'ok (1)' } }), NOW);
  assert.equal(result.outcome, 'warning');
  assert.deepEqual(result.sourceIssues, [
    { key: 'instagram', detail: 'status unavailable' },
  ]);
});

test('a valid but empty recent snapshot is not reported as updated', () => {
  const result = inspectFeed(feed({
    status: { youtube: 'ok (0)', instagram: 'ok (0)' },
    youtube: [],
    instagram: [],
  }), NOW);
  assert.equal(result.outcome, 'empty');
  assert.equal(result.refreshMessageKey, 'feedRefreshEmpty');
});

test('missing or invalid timestamps require attention', () => {
  for (const updated of [undefined, 'not-a-date']) {
    const result = inspectFeed(feed({ updated }), NOW);
    assert.equal(result.hasValidTimestamp, false);
    assert.equal(result.isStale, true);
    assert.equal(result.refreshMessageKey, 'feedRefreshWarning');
  }
});

test('content older than the freshness threshold is marked stale', () => {
  const result = inspectFeed(feed({
    updated: new Date(NOW - STALE_AFTER_MS - 1).toISOString(),
  }), NOW);
  assert.equal(result.isStale, true);
  assert.equal(result.refreshMessageKey, 'feedRefreshWarning');
});
