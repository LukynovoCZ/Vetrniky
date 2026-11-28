# Sdílení a předání projektu Vítr v krajině

Připraveno 28. 11. 2026. Aktuální vývoj je ve větvi `feat/pin-panorama-benatky`, nikoli ve výchozí `main`.

## Odkazy pro spolupracovníka

- [Aktuální pracovní verze](https://github.com/LukynovoCZ/Vetrniky/tree/feat/pin-panorama-benatky)
- [Stáhnout tuto větev jako ZIP](https://github.com/LukynovoCZ/Vetrniky/archive/refs/heads/feat/pin-panorama-benatky.zip)
- [PR #3 – přehled výhledu a posledních změn](https://github.com/LukynovoCZ/Vetrniky/pull/3)
- [PR #2 – podkladový katalog instalací a geometrie](https://github.com/LukynovoCZ/Vetrniky/pull/2)
- [Výsledky automatických kontrol](https://github.com/LukynovoCZ/Vetrniky/actions)
- [Technický katalog modelů](KATALOG-TURBIN.md)
- [Metodika výhledu a omezení](PIN-PANORAMA.md)
- [Provedené kontroly](VALIDATION.md)

## Spuštění na jiném počítači

1. Nainstalujte Node.js 24 (verze používaná také v CI).
2. Rozbalte ZIP výše nebo naklonujte správnou větev:

```sh
git clone --branch feat/pin-panorama-benatky https://github.com/LukynovoCZ/Vetrniky.git
cd Vetrniky
node scripts/serve.mjs
```

3. Nechte terminál spuštěný. Otevřete http://127.0.0.1:8000/ a katalog na http://127.0.0.1:8000/katalog.html.

Pro samotné prohlížení není nutná instalace npm závislostí. Pro vývoj a kontroly spusťte `npm ci`, `npm test` a `npm run build` (v PowerShell podle potřeby `npm.cmd`). Pro podklady z ČÚZK, OpenFreeMap, DEM a OSM je potřeba internet. Veřejné služby mohou být dočasně nedostupné; aplikace hlásí náhradní podklady a chyby kontextu.

## Co lze předat

- Funkční přehled ČR, akcelerační oblasti, evidenci větrných překážek a vlastní simulace.
- Výhled ze špendlíku, kompas, směrovou výseč, porovnání Dnes / S novými VTE / Vedle sebe.
- Ortofoto na skutečném terénu a volitelnou stylizovanou 3D krajinu s mapovými objekty do 2 km.
- Výběrový katalog 10 modelů a referenčních provedení s parametry, doloženou životností a odkazy na fotografie.

## Jak sdílet konkrétní scénář

Tlačítko Sdílet pohled ukládá stav do části URL za `#`. Lokální adresa 127.0.0.1 neotevře váš počítač příjemci: i příjemce musí mít spuštěnou stejnou verzi aplikace. Pro přenos scénáře lze poslat kompletní URL, kterou otevře ve své lokální instanci na stejném portu, nebo exportovat vlastní turbíny do JSON a u příjemce importovat. JSON obsahuje vlastní turbíny; kompletní stav kamery a vrstev nese URL.

Pro prohlížení bez instalace je nutné samostatně připravit hostovanou ukázku. Toto předání žádnou novou veřejnou instanci nenasazuje. Starý ChatGPT Sites odkaz není ověřeným obrazem této větve.

## Přístup pro úpravy

Vlastník otevře Settings → Collaborators → Add people na https://github.com/LukynovoCZ/Vetrniky/settings/access a pozve účet spolupracovníka. Ten musí pozvánku přijmout. Repo je veřejné; čtení a stažení proto pozvánku nevyžaduje. Přispívejte přes vlastní větev a pull request. PR #3 navazuje na PR #2; před sloučením je potřeba respektovat tuto závislost.

## Omezení před veřejným nasazením

Modelové rozmístění v oblastech není doložený projekt. Výhled není odborným posouzením viditelnosti; výpočet neřeší zakrytí budovami a vegetací ani atmosféru. Stromy a některé výšky budov jsou ilustrace či odhady. Úplná vizuální kontrola WebGL v prohlížeči zatím nebyla provedena.

Hromadná redistribuce pracovního soupisu ČSVE není licenčně potvrzená. Soubor v `data/reference` zůstává výzkumným vstupem, nikoli oprávněním k veřejnému nasazení. Výchozí `npm run build` jej vylučuje. Vyřešit je třeba i podmínky dalších zdrojů, zejména leteckých překážek ŘLP. Fotografie katalogu jsou pouze odkazované. GitHub zdrojový archiv tedy není totéž co schválený balíček pro veřejný provoz.
