// Avisa os buscadores do IndexNow (Bing, Yandex, Seznam, Naver...) que as páginas mudaram.
// O Google não participa: para ele vale o sitemap no Search Console.
// Rode depois que o deploy terminar:  npm run indexnow            (todas as páginas do sitemap)
//                                     npm run indexnow -- /sobre  (só as páginas informadas)
const SITE = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.souvini.com.br').replace(/\/$/, '')
// A chave é pública por definição: prova a posse do site pelo arquivo public/<chave>.txt.
const key = '3f4488b9012b19cb901ad84e32cdae79'
const keyLocation = `${SITE}/${key}.txt`

const prova = await fetch(keyLocation)
if (!prova.ok || (await prova.text()).trim() !== key) throw new Error(`A chave ainda não está no ar: ${keyLocation}`)

const caminhos = process.argv.slice(2)
let urlList = caminhos.map((c) => new URL(c, SITE).href)
if (!urlList.length) {
  const xml = await (await fetch(`${SITE}/sitemap.xml`)).text()
  urlList = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1])
}

const r = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: new URL(SITE).host, key, keyLocation, urlList }),
})
console.log(`IndexNow: ${urlList.length} páginas enviadas, resposta ${r.status} ${await r.text()}`)
if (!r.ok) process.exitCode = 1
