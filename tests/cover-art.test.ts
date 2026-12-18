import assert from 'node:assert/strict';
import { test } from 'node:test';
import { POST } from '../api/song-creator/cover-art';

test('cover art authenticates, validates and requests the high quality image model', async () => {
  const originalFetch = globalThis.fetch;
  const password = process.env.ADMIN_PASSWORD;
  const user = process.env.ADMIN_USER;
  process.env.ADMIN_PASSWORD = 'test-password';
  process.env.ADMIN_USER = 'admin';
  let calls = 0;
  const body = { title: 'Night Drive', producer: 'Terry Bevvan', lyrics: 'City lights', key: 'test-key' };
  const request = (payload: unknown, auth = true, origin = 'https://studio.test') => new Request('https://studio.test/api/song-creator/cover-art', {
    method: 'POST', headers: { origin, ...(auth ? { Authorization: `Basic ${btoa('admin:test-password')}` } : {}) }, body: JSON.stringify(payload),
  });
  try {
    globalThis.fetch = async (url, options) => {
      calls++;
      assert.equal(url, 'https://api.openai.com/v1/images/generations');
      const sent = JSON.parse(options!.body as string);
      assert.equal(sent.model, 'gpt-image-2.6-sunburst');
      assert.equal(sent.quality, 'high');
      assert.equal(sent.size, '1024x1024');
      assert.ok(sent.prompt.includes('Night Drive'));
      assert.ok(sent.prompt.includes('City lights'));
      return Response.json({ data: [{ b64_json: 'test-image' }] });
    };
    assert.equal((await POST(request(body, false))).status, 401);
    assert.equal((await POST(request(body, true, 'https://other.test'))).status, 403);
    assert.equal((await POST(request({ ...body, title: '' }))).status, 400);
    assert.equal((await POST(request({ ...body, lyrics: 'x'.repeat(16001) }))).status, 400);
    assert.equal(calls, 0);
    assert.equal((await (await POST(request(body))).json()).image, 'test-image');
    globalThis.fetch = async () => Response.json({ error: {} }, { status: 429 });
    assert.equal((await POST(request(body))).status, 429);
    globalThis.fetch = async () => Response.json({ data: [] });
    assert.equal((await POST(request(body))).status, 502);
  } finally {
    globalThis.fetch = originalFetch;
    if (password === undefined) delete process.env.ADMIN_PASSWORD; else process.env.ADMIN_PASSWORD = password;
    if (user === undefined) delete process.env.ADMIN_USER; else process.env.ADMIN_USER = user;
  }
});
