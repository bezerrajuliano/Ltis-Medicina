// baixar_atlas.mjs - roda no build do Vercel e baixa as fotos de exemplo da DermNet para atlas/
// Fotos: DermNet (dermnetnz.org), licença CC BY-NC-ND - uso educacional, sem alterar as imagens.
// Nunca quebra o deploy: se uma foto falhar, o app só mostra o espaço vazio.
import { mkdir, writeFile, access, cp, readdir, rm } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const BASE = 'https://dermnetnz.org/';
const FOTOS = {
 "verruga": {
  "page": "topics/viral-wart",
  "imgs": [
   "assets/Uploads/viral/viral-wart-07.jpg",
   "assets/Uploads/viral/viral-wart-15.jpg",
   "assets/Uploads/viral/s/wart14.jpg",
   "assets/Uploads/2010-quizzes/2010-June-1-verrucous.jpg",
   "assets/Uploads/2010-quizzes/2010-October-3-viral-wart.jpg"
  ]
 },
 "molusco": {
  "page": "topics/molluscum-contagiosum",
  "imgs": [
   "assets/collection/Molluscum-contagiosum/molluscum-contagiosum-0005.jpg",
   "assets/collection/Molluscum-contagiosum/molluscum-contagiosum-0006.jpg",
   "assets/collection/Molluscum-contagiosum/molluscum-contagiosum-0021.jpg",
   "assets/collection/Molluscum-contagiosum/molluscum-contagiosum-0022.jpg",
   "assets/collection/Molluscum-contagiosum/molluscum-contagiosum-0035.jpg"
  ]
 },
 "hsv": {
  "page": "topics/herpes-simplex",
  "imgs": [
   "assets/collection-O/Herpes-simplex-SOC/herpes-simplex-00019.jpg",
   "assets/Uploads/viral/hsimplex.jpg",
   "assets/Uploads/viral/hsimpl2.jpg",
   "assets/Uploads/herpes-simplex-vesicles-1.jpg",
   "assets/Uploads/viral/hsimplex2.jpg"
  ]
 },
 "zoster": {
  "page": "topics/herpes-zoster",
  "imgs": [
   "assets/Uploads/viral/zoster-13.jpg",
   "assets/Uploads/viral/zoster-12.jpg",
   "assets/Uploads/viral/zoster-14.jpg",
   "assets/Uploads/viral/s/hz2.jpg",
   "assets/Uploads/viral/zoster3.jpg"
  ]
 },
 "varicela": {
  "page": "topics/chickenpox",
  "imgs": [
   "assets/collection-O/Chickenpox/chickenpox-00044.jpg",
   "assets/Uploads/viral/w/varicella120.jpg",
   "assets/Uploads/viral/w/varicella106.jpg",
   "assets/collection-O/Chickenpox/chickenpox-00045.jpg",
   "assets/Uploads/viral/w/varicella123.jpg"
  ]
 },
 "furunculo": {
  "page": "topics/boil",
  "imgs": [
   "assets/Uploads/bacterial/boil1.jpg",
   "assets/Uploads/bacterial/boil2.jpg",
   "assets/Uploads/bacterial/boil5.jpg",
   "assets/Uploads/bacterial/s/boil6.jpg",
   "assets/Uploads/bacterial/carbuncle01.jpg"
  ]
 },
 "impetigo": {
  "page": "topics/impetigo",
  "imgs": [
   "assets/collection/Impetigo/impetigo-0010.jpg",
   "assets/collection/Impetigo/impetigo-0009.jpg",
   "assets/collection/Impetigo/impetigo-0008.jpg",
   "assets/collection/Impetigo/impetigo-0006.jpg",
   "assets/collection/Impetigo/impetigo-0003.jpg"
  ]
 },
 "sifilis": {
  "page": "topics/syphilis-images",
  "imgs": [
   "assets/Uploads/bacterial/syph10.jpg",
   "assets/Uploads/syphilis-28.jpg",
   "assets/Uploads/syphilis-60.jpg",
   "assets/Uploads/syphilis-61.jpg",
   "assets/Uploads/syphilis-62.jpg"
  ]
 },
 "tinea": {
  "page": "topics/tinea-corporis",
  "imgs": [
   "assets/Uploads/fungal/s/tincorp8.jpg",
   "assets/Uploads/fungal/tincorp16.jpg",
   "assets/Uploads/fungal/tincorp15.jpg",
   "assets/collection/Tinea-corporis/tinea-corporis-00019.jpg",
   "assets/Uploads/fungal/s/tincorp9-v2.jpg"
  ]
 },
 "pv": {
  "page": "topics/pityriasis-versicolor",
  "imgs": [
   "assets/Uploads/fungal/pitver1.jpg",
   "assets/Uploads/fungal/pitver4.jpg",
   "assets/Uploads/fungal/s/pitver12.jpg",
   "assets/Uploads/fungal/pityriasis-versicolor/3481.jpg",
   "assets/Uploads/fungal/pversic.jpg"
  ]
 },
 "candida": {
  "page": "topics/candidiasis-of-skin-folds",
  "imgs": [
   "assets/Uploads/fungal/candida-intertrigo/1255.jpg",
   "assets/Uploads/fungal/candida-intertrigo/1256.jpg",
   "assets/Uploads/fungal/candida-intertrigo/1269.jpg",
   "assets/Uploads/fungal/candida-intertrigo/1288.jpg",
   "assets/Uploads/fungal/candida-intertrigo/1308.jpg"
  ]
 },
 "tpedis": {
  "page": "topics/tinea-pedis",
  "imgs": [
   "assets/Uploads/fungal/s/tinped1.jpg",
   "assets/Uploads/fungal/tpsev.jpg",
   "assets/Uploads/fungal/tpto.jpg",
   "assets/Uploads/fungal/s/tinped4.jpg",
   "assets/Uploads/fungal/athfoot1.jpg"
  ]
 },
 "onico": {
  "page": "topics/fungal-nail-infections",
  "imgs": [
   "assets/collection/Onychomycosis/onychomycosis-0034.jpg",
   "assets/Uploads/hair-nails-sweat/lat-om2.jpg",
   "assets/collection/Onychomycosis/onychomycosis-0001.jpg",
   "assets/collection/Onychomycosis/onychomycosis-0004.jpg",
   "assets/Uploads/tin-ung1-v2.jpg"
  ]
 }
};

const raiz = dirname(fileURLToPath(import.meta.url)), pasta = join(raiz, 'atlas');
await mkdir(pasta, { recursive: true });
let ok = 0, falhas = 0; const creditos = ['Fotos: DermNet (dermnetnz.org), licença CC BY-NC-ND. Uso educacional sem fins comerciais.', ''];
for (const [tipo, { page, imgs }] of Object.entries(FOTOS)) {
  creditos.push(`${tipo}: ${BASE}${page}`);
  for (let i = 0; i < imgs.length; i++) {
    const destino = join(pasta, `${tipo}-${i + 1}.jpg`), url = BASE + imgs[i];
    try { await access(destino); ok++; continue; } catch {}
    try {
      const r = await fetch(url, { headers: { 'User-Agent': 'DermatoXR-educacional/1.0 (LTIS PUC Pocos de Caldas)' }, signal: AbortSignal.timeout(25000) });
      if (!r.ok) throw new Error('HTTP ' + r.status);
      const dados = Buffer.from(await r.arrayBuffer());
      await writeFile(destino, dados); ok++; creditos.push(`  ${tipo}-${i + 1}.jpg <- ${url}`);
      console.log('ok     ', `${tipo}-${i + 1}.jpg`, Math.round(dados.length / 1024) + ' KB');
    } catch (e) { falhas++; console.log('FALHOU ', url, String(e.message || e)); }
  }
}
await writeFile(join(pasta, 'creditos.txt'), creditos.join('\n') + '\n');
console.log(`Atlas: ${ok} fotos, ${falhas} falhas.`);

// Monta a pasta public/ que o Vercel publica: o site inteiro + a pasta atlas/.
const saida = join(raiz, 'public');
await rm(saida, { recursive: true, force: true }); await mkdir(saida);
for (const nome of await readdir(raiz)) {
  if (['public', '.git', '.github', '.vercel', 'node_modules'].includes(nome)) continue;
  await cp(join(raiz, nome), join(saida, nome), { recursive: true });
}
console.log('Site copiado para public/.');
process.exit(0);
