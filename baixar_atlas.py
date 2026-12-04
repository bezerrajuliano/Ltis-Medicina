# -*- coding: utf-8 -*-
"""
baixar_atlas.py  -  baixa as fotos de exemplo do DermatoXR a partir da DermNet (dermnetnz.org)

Como usar:
  1. Deixe este arquivo na mesma pasta do dermatoxr.html.
  2. Rode:  python baixar_atlas.py
  3. As fotos vao para a pasta atlas/ (atlas/verruga-1.jpg ... atlas/onico-5.jpg).
     O app carrega essa pasta sozinho quando esta hospedado.

Licenca das fotos: DermNet (dermnetnz.org), imagens com marca d'agua sob
Creative Commons BY-NC-ND. Uso educacional, sem fins comerciais, mantendo a
marca d'agua e citando a DermNet com link. As fotos sao salvas sem alteracao.
"""
import os, sys, time, urllib.request

BASE = 'https://dermnetnz.org/'
FOTOS = {
    'verruga': ('topics/viral-wart', ['assets/Uploads/viral/viral-wart-07.jpg', 'assets/Uploads/viral/viral-wart-15.jpg', 'assets/Uploads/viral/s/wart14.jpg', 'assets/Uploads/2010-quizzes/2010-June-1-verrucous.jpg', 'assets/Uploads/2010-quizzes/2010-October-3-viral-wart.jpg']),
    'molusco': ('topics/molluscum-contagiosum', ['assets/collection/Molluscum-contagiosum/molluscum-contagiosum-0005.jpg', 'assets/collection/Molluscum-contagiosum/molluscum-contagiosum-0006.jpg', 'assets/collection/Molluscum-contagiosum/molluscum-contagiosum-0021.jpg', 'assets/collection/Molluscum-contagiosum/molluscum-contagiosum-0022.jpg', 'assets/collection/Molluscum-contagiosum/molluscum-contagiosum-0035.jpg']),
    'hsv': ('topics/herpes-simplex', ['assets/collection-O/Herpes-simplex-SOC/herpes-simplex-00019.jpg', 'assets/Uploads/viral/hsimplex.jpg', 'assets/Uploads/viral/hsimpl2.jpg', 'assets/Uploads/herpes-simplex-vesicles-1.jpg', 'assets/Uploads/viral/hsimplex2.jpg']),
    'zoster': ('topics/herpes-zoster', ['assets/Uploads/viral/zoster-13.jpg', 'assets/Uploads/viral/zoster-12.jpg', 'assets/Uploads/viral/zoster-14.jpg', 'assets/Uploads/viral/s/hz2.jpg', 'assets/Uploads/viral/zoster3.jpg']),
    'varicela': ('topics/chickenpox', ['assets/collection-O/Chickenpox/chickenpox-00044.jpg', 'assets/Uploads/viral/w/varicella120.jpg', 'assets/Uploads/viral/w/varicella106.jpg', 'assets/collection-O/Chickenpox/chickenpox-00045.jpg', 'assets/Uploads/viral/w/varicella123.jpg']),
    'furunculo': ('topics/boil', ['assets/Uploads/bacterial/boil1.jpg', 'assets/Uploads/bacterial/boil2.jpg', 'assets/Uploads/bacterial/boil5.jpg', 'assets/Uploads/bacterial/s/boil6.jpg', 'assets/Uploads/bacterial/carbuncle01.jpg']),
    'impetigo': ('topics/impetigo', ['assets/collection/Impetigo/impetigo-0010.jpg', 'assets/collection/Impetigo/impetigo-0009.jpg', 'assets/collection/Impetigo/impetigo-0008.jpg', 'assets/collection/Impetigo/impetigo-0006.jpg', 'assets/collection/Impetigo/impetigo-0003.jpg']),
    'sifilis': ('topics/syphilis-images', ['assets/Uploads/bacterial/syph10.jpg', 'assets/Uploads/syphilis-28.jpg', 'assets/Uploads/syphilis-60.jpg', 'assets/Uploads/syphilis-61.jpg', 'assets/Uploads/syphilis-62.jpg']),
    'tinea': ('topics/tinea-corporis', ['assets/Uploads/fungal/s/tincorp8.jpg', 'assets/Uploads/fungal/tincorp16.jpg', 'assets/Uploads/fungal/tincorp15.jpg', 'assets/collection/Tinea-corporis/tinea-corporis-00019.jpg', 'assets/Uploads/fungal/s/tincorp9-v2.jpg']),
    'pv': ('topics/pityriasis-versicolor', ['assets/Uploads/fungal/pitver1.jpg', 'assets/Uploads/fungal/pitver4.jpg', 'assets/Uploads/fungal/s/pitver12.jpg', 'assets/Uploads/fungal/pityriasis-versicolor/3481.jpg', 'assets/Uploads/fungal/pversic.jpg']),
    'candida': ('topics/candidiasis-of-skin-folds', ['assets/Uploads/fungal/candida-intertrigo/1255.jpg', 'assets/Uploads/fungal/candida-intertrigo/1256.jpg', 'assets/Uploads/fungal/candida-intertrigo/1269.jpg', 'assets/Uploads/fungal/candida-intertrigo/1288.jpg', 'assets/Uploads/fungal/candida-intertrigo/1308.jpg']),
    'tpedis': ('topics/tinea-pedis', ['assets/Uploads/fungal/s/tinped1.jpg', 'assets/Uploads/fungal/tpsev.jpg', 'assets/Uploads/fungal/tpto.jpg', 'assets/Uploads/fungal/s/tinped4.jpg', 'assets/Uploads/fungal/athfoot1.jpg']),
    'onico': ('topics/fungal-nail-infections', ['assets/collection/Onychomycosis/onychomycosis-0034.jpg', 'assets/Uploads/hair-nails-sweat/lat-om2.jpg', 'assets/collection/Onychomycosis/onychomycosis-0001.jpg', 'assets/collection/Onychomycosis/onychomycosis-0004.jpg', 'assets/Uploads/tin-ung1-v2.jpg']),
}

def main():
    pasta = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'atlas')
    os.makedirs(pasta, exist_ok=True)
    creditos = ['Fotos: DermNet (dermnetnz.org), licenca CC BY-NC-ND. Uso educacional sem fins comerciais.', '']
    ok = falhas = 0
    for tipo, (pagina, urls) in FOTOS.items():
        creditos.append(f'{tipo}: {BASE}{pagina}')
        for n, caminho in enumerate(urls, 1):
            destino = os.path.join(pasta, f'{tipo}-{n}.jpg')
            url = BASE + caminho
            if os.path.exists(destino):
                print('ja existe ', destino); ok += 1; continue
            try:
                req = urllib.request.Request(url, headers={'User-Agent': 'DermatoXR-educacional/1.0 (LTIS PUC Pocos de Caldas)'})
                with urllib.request.urlopen(req, timeout=30) as r:
                    dados = r.read()
                with open(destino, 'wb') as f:
                    f.write(dados)
                print('ok        ', destino, f'({len(dados)//1024} KB)'); ok += 1
                creditos.append(f'  {tipo}-{n}.jpg  <-  {url}')
            except Exception as e:
                print('FALHOU    ', url, '-', e); falhas += 1
            time.sleep(0.4)
    with open(os.path.join(pasta, 'creditos.txt'), 'w', encoding='utf-8') as f:
        f.write('\n'.join(creditos) + '\n')
    print(f'\nPronto: {ok} fotos na pasta atlas/, {falhas} falhas.')

if __name__ == '__main__':
    main()
