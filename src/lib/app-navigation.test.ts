import test from 'node:test';
import assert from 'node:assert/strict';

import { navigateToAppRoute } from './app-navigation.ts';

test('navigateToAppRoute uses client-side history navigation instead of a full page reload', () => {
  const calls: string[] = [];
  const state = { pathname: '/', search: '' };
  const windowLike = {
    location: {
      origin: 'http://localhost:4173',
      pathname: state.pathname,
      search: state.search,
    },
    history: {
      pushState(_state: unknown, _title: string, url: string) {
        const next = new URL(url, 'http://localhost:4173');
        state.pathname = next.pathname;
        state.search = next.search;
        windowLike.location.pathname = next.pathname;
        windowLike.location.search = next.search;
      },
    },
    dispatchEvent(event: { type: string }) {
      calls.push(event.type);
    },
  } as any;

  const result = navigateToAppRoute(windowLike, '/auth?redirect=%2Forders');

  assert.equal(result, '/auth?redirect=%2Forders');
  assert.equal(windowLike.location.pathname, '/auth');
  assert.equal(windowLike.location.search, '?redirect=%2Forders');
  assert.deepEqual(calls, ['popstate']);
});
