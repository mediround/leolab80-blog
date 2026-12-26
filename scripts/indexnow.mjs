// 새 글·고친 글을 빙과 IndexNow 참여 검색엔진에 바로 알린다(구글은 참여하지 않음 → 서치콘솔에서 따로).
// 사용(배포가 끝난 뒤): node scripts/indexnow.mjs            → 사이트맵 전체
//                       node scripts/indexnow.mjs /blog/slug/ → 그 주소만
// 키는 비밀이 아니다 — 사이트 소유 확인용으로 public/<키>.txt 에 공개해 두는 값.
const HOST = 'mediseed.kr';
const KEY = 'b70d57824a4ad15d13a1880023b18ebd';
const args = process.argv.slice(2);
const urlList = args.length
	? args.map((p) => new URL(p, `https://${HOST}`).toString())
	: [...(await (await fetch(`https://${HOST}/sitemap-0.xml`)).text()).matchAll(/<loc>([^<]+)/g)].map((m) => m[1]);
const res = await fetch('https://api.indexnow.org/indexnow', {
	method: 'POST',
	headers: { 'Content-Type': 'application/json; charset=utf-8' },
	body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList }),
});
console.log(`IndexNow ${res.status} — 주소 ${urlList.length}개`, res.ok ? '접수' : await res.text());
process.exitCode = res.ok ? 0 : 1;
