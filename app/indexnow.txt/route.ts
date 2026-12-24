// IndexNow key file. Bing, Yandex, Seznam and Naver use it to confirm that update notifications
// for www.perfectccm.com really come from this site. Set INDEXNOW_KEY in Vercel (8 to 128 letters,
// digits or dashes). Without a key, this address returns 404.
export function GET() {
  const key = process.env.INDEXNOW_KEY;
  if (!key) return new Response("Not found", { status: 404 });
  return new Response(key, { headers: { "content-type": "text/plain; charset=utf-8" } });
}
