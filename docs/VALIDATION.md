# Ověření issue #1

Průběžný záznam 15. 11. 2026.

- Ověřené SHA-256 oficiálního GML ZIP a AIP PDF: shoda s importovaným snapshotem. Nezávislé načtení XML v oficiálním GML potvrzuje 49 prvků AOV a 12 AOS.
- Prošlo 9 automatických testů scénáře, dat, skutečného glTF loaderu, geometrie a umístění pozorovatele. Výšky skutečné české DEM dlaždice byly dekódovány: rozsah 225,059 až 399,766 m.
- HTTP hlavní stránky a models/turbine.gltf vrací 200. Připnutý CesiumJS 1.145 CDN vrací 200.
- Prohlížečový host CUA není dostupný; žádost o nativní Chrome vypršela. Vykreslení, ovládání přes UI, skutečné FPS a mobilní screenshot nebyly touto kontrolou ověřeny.
- Cesium spike je implementovaný s reálným Terrarium providerem a společným glTF, ale jeho vykreslení zatím není potvrzené. Inicializační časy se zobrazují přímo v prototypu, nikoli jako smyšlený benchmark v dokumentaci.
- Původní export uvádí vlastní starší prohlížečové testy. Nejsou vydávány za testy současných změn.

## Ruční akceptační průchod

1. npm.cmd run dev; otevřít http://127.0.0.1:8000/.
2. Pchery, přidat dvě turbíny v okolí, jednu s nábojem 175 / rotorem 150, druhou 200 / 180. Zkontrolovat maxima 250 a 290 m.
3. Přesunout druhou kliknutím, změnit azimut, odebrat a importovat JSON.
4. Vybrat pozorovatele, otevřít Pohled 1,7 m, rozhlédnout se a změnit FOV.
5. Sdílet odkaz, otevřít v nové kartě a porovnat objekty i kameru.
6. Zapnout před/po, vlevo ověřit skryté vlastní simulace.
7. Otevřít /spike/, ověřit dvě 250m instance a výšku očí.
8. Zopakovat při šířce 390 px a vypnuté animaci.

## Katalog VTE a geometrické vrstvy (15. 11. 2026)

- Import 89 původních řádků, 10 neověřených návrhů rozměrů, 3 blokované řádky a 4 matematické nesoulady výkonu.
- Explicitně propojeny dvě turbíny Pcher; 88 lokalit zůstává bez ověřené vazby. Původní existing.geojson i PSV beze změn.
- Přidány skutečné DOM testy katalogového ovládání, regresní testy sdílení a matematické geometrie.
- Výchozí produkční build záměrně vylučuje data/reference. Test kontroluje i odstranění případných starých referenčních souborů z dist a odmítnutí neschváleného --with-catalog.
- Nedostupná aktuální konsolidace zákona vede k vypnutému právnímu výpočtu, nikoli k tvrzení o právně platných pásmech.
- Podrobná metodika a licence: CATALOG-CHANGELOG.md. Žádné veřejné nasazení.

- Finální sada: 26 testů (včetně inicializace celé aplikace přes testovací mapové rozhraní s katalogem i bez něj a ořezu 3D obrysů na hranici místního terénu). Živý WebGL prohlížeč tímto není ověřen.

## Špendlík a Benátky nad Jizerou

Přidán panoramatický režim, terénní profil a sférická geometrie. Ověření skutečného DEM pro vzor u zámku: 14 dlaždic, 29 ilustračních kandidátů do 40 km s horním bodem nad terénním horizontem; porovnaný nižší bod vrací 29 za terénem. Žádná z těchto čísel není potvrzením viditelnosti v zastavěném městě. Metodika a reprodukce: PIN-PANORAMA.md. Živý WebGL výstup zatím neověřen.

- Final panorama regression suite: 38 tests passed. Static build: 5.28 MiB, catalogue excluded. Real Benatky DEM sample: 14 tiles / 1,589,379 source bytes; cached numerical verification approximately 0.2 s (not a browser FPS benchmark).

## Směr pohledu ze špendlíku

Doplněna synchronní výseč a osa kamery v hlavní mapě i orientační mapce panoramatu. Nové testy ověřují azimut přes sever, původ ve špendlíku, horizontální FOV podle poměru stran, změnu zoomu, projekci skloněné kamery a aktualizaci zdrojů MapLibre. Výseč není viewshed.

- Výsledná sada po doplnění výseče: 43 testů. Kontrola zahrnuje také live callback skutečného poměru stran panoramatické kamery při změně rozměrů viewportu.

## Rozhlednová kompasová stupnice a názvy objektů

Přidány testy přechodu kompasu přes sever, českých světových stran, shody projekce popisků se skutečnou perspektivní kamerou Three.js, seskupování modelů v oblastech, vynechání objektů za kamerou a na současné straně porovnání, nepřekrývání popisků a bezpečného DOM zobrazení uživatelských názvů. Vizuální WebGL kontrola zůstává neověřená.

- Lookout extension: all 49 tests passed; static build approximately 5.30 MiB with catalogue excluded.

## Bílé modely a mapový podklad panoramatu

Přidané testy bílé barvy VTE napříč statusy, identity metrické geometrie s texturou, Mercatorových UV a severní orientace podkladu, kopírování mapového canvasu a uvolnění offscreen mapy při chybě, limitu i zrušení. Kredity zachované, žádné veřejné nasazení. Skutečné WebGL vykreslení mapové textury zatím není vizuálně ověřené.

- Výsledná sada po bílé barvě a mapovém podkladu: 56 testů; včetně celé větve panoramatu s mapovou texturou, nikoli jen pomocného UV výpočtu.


### Čitelnější porovnání krajiny (15. 11. 2026)

Přidáno Dnes / S novými VTE / Vedle sebe na stejném stanovišti, bez změny rozměrů a výšek. Zesílen směrový podíl osvětlení skutečného reliéfu; žádné násobení výšek. npm test: 57/57. npm run build: úspěch, katalog nadále vyloučen. Nový test ověřuje ovládání porovnání a zachování stanoviště/záběru. Vizuální WebGL kontrola nebyla dostupná; prostorové budovy a vegetace nejsou tímto doplněny.


### Rozpoznatelné okolí špendlíku (15. 11. 2026)
Ortofoto ČR ČÚZK CC BY 4.0 nahrazuje přiblížené mapové značky. Tři navazující prstence textur 0–1 / 1–8 / 8–dosah km se načítají postupně. Ověřena oficiální REST metadata EPSG:3857, 256px mřížka; skutečná dlaždice 12/1384/2216: HTTP 200, image/jpeg, 27497 B, CORS pro http://127.0.0.1:8000. Lokální modul HTTP 200. Automatické testy: 59/59, včetně georeference, navázání prstenců, importu/rozměrů a zachování panoramatu. npm run build úspěšně; katalog ČSVE vyloučen. Vizuální WebGL ověření na obrazovce nebylo provedeno; letecká textura nedoplňuje prostorovou vegetaci/budovy. Veřejně nenasazeno.


### Libovolný špendlík (15. 11. 2026)
Ortofoto se načítá nezávisle na běžném mapovém stylu. Přesunout špendlík rovnou aktivuje nový výběr. npm test: 61/61, včetně tří různých souřadnic pro textury a opakovaného načtení panoramatu, které odstraní předchozí turbíny a přepočítá kandidáty. npm run build: 5,31 MiB, katalog vyloučen. Vizuální WebGL ověření nebylo dostupné; bez veřejného nasazení.


### Oprava selhání ortofota po přesunu (15. 11. 2026)
Ze snímku uživatele byl doložen náhradní podklad OpenFreeMap, nikoli úspěšné ortofoto; přesná chyba původního rendereru nebyla zachycena. Nová cesta získává obraz přímo přes REST export, bez pomocné WebGL mapy. Pro 15.11439 E, 49.66159 N: všechny tři snímky 2048×2048 HTTP 200 image/jpeg, CORS pro localhost, velikosti 1601886 / 1159135 / 751386 B. Nejbližší snímek vizuálně prohlédnut a obsahuje pole, cesty i skutečnou zástavbu. Chyby ortofota se zobrazují v panelu i oznámení výhledu. npm test: 64/64, včetně přímého exportu, Mercator georeference, chyb HTTP/JSON, rušení a zavírání dekódovaných obrazů. npm run build úspěšně. Kompletní WebGL výsledek v prohlížeči nadále vizuálně neověřen; bez veřejného nasazení.


### Přepínatelná stylizovaná 3D krajina (15. 11. 2026)
Grafika krajiny: letecké snímky / stylizovaná 3D krajina. Skutečný DEM a rozměry turbín zachovány, zjednodušené barvy a ploché stínování. Budovy extrudované z mapových půdorysů, známé OSM výšky odděleny od odhadů; stromy instancované v mapovaných lesích do 2 km. Výběr se ukládá v URL. Primární OSM služba při živé kontrole HTTP 406, záložní timeout; doplněna záloha budov a lesů z existujících dlaždic OpenFreeMap. Testována kompletní větev stylizovaného panoramatu s touto zálohou, vznik budovy a zachování výšky očí 1,7 m. npm test: 73/73 (výšky, obrysy, lesy a otvory, metrická extruze, cache a síťové chyby, UI a sdílení). npm run build úspěšně, 5,32 MiB, katalog vyloučen. Vizuální WebGL ověření nebylo dostupné; kvalita vzhledu a úplnost kontextu v konkrétní lokalitě vyžaduje prohlížečovou kontrolu. Bez veřejného nasazení.


### Výběrový modelový katalog (16. 11. 2026)
10 záznamů / 5 výrobců / 3 doložené české reference a 7 moderních srovnávacích modelů. Ověřeny primární stránky Vestas, Nordex, ENERCON, ČEZ a developera EAB. Design life 25 let doložen pro dva typy Nordex (podmíněné prodloužení až 35) a E-175 EP5 6 MW podle listu 08/2022; u ostatních nezaměňována s obecnými tvrzeními nebo servisními smlouvami. Fotografie pouze odkazy. Zaznamenány limity projektových věží Nordex, rozdíly generací E-175 a zaokrouhlení/rozpor rotoru MM92 ve Věžnici. npm test: 77/77; npm run build úspěšně. Nové testy: původ a neznámé hodnoty, geometrie, filtry a DOM interakce. Dosavadní 89řádkový import ČSVE zachován a dál vyloučen z běžného sestavení. Vizuální kontrola stránky v prohlížeči neprovedena; bez veřejného nasazení.


### Příprava sdílení (28. 11. 2026)
Znovu provedeno npm test: 77/77; npm run build: úspěch, 5,35 MiB, výchozí balíček bez referenčního katalogu ČSVE. Doplněn docs/SDILENI.md a odkaz z README: správná pracovní větev, ZIP, lokální spuštění příjemce a předání scénáře. Kontrola git diff --check bez obsahových chyb. Žádné veřejné nasazení; vizuální WebGL kontrola zůstává neprovedená.
