# Výhled ze špendlíku – Benátky nad Jizerou

## Použití

1. V horní části panelu zvolte **Zapíchnout špendlík do mapy** a klikněte do přehledu. Mapový bod se označí červeně a otevře se panorama z výšky očí 1,7 m nad DEM.
2. Nebo zvolte **Vzor: Benátky – u zámku**. Tato ukázka výslovně zapne modelový scénář: pravidelné ilustrační rozmístění 250m turbín uvnitř skutečných oblastí. Nejsou to plánované pozice staveb.
3. Rozhlížejte se tažením; tlačítka otáčejí o 45°. Kolečko nebo původní posuvník zorného pole mění FOV 35–90°. Po kliknutí na výsledek se kamera natočí k němu. Modely se nezvětšují podle vzdálenosti ani minimální pixelové velikosti.
4. Dosah lze nastavit na 20, 40 nebo 60 km. Výsledky platí pouze v tomto dosahu a pro zapnuté vrstvy/scénář. Žádné výsledky v dosahu neznamenají, že v celé ČR nejsou elektrárny. Nejvýše se zpracuje 2000 nejbližších kandidátů, případné omezení je viditelně označené.
5. **Vybrat jiný špendlík** vrátí mapu na stejné okolí. Nový bod znovu přepočítá terénní výhled. Sdílení ukládá stanoviště, dosah, scénář, azimut, sklon kamery a zorné pole do fragmentu URL. Lokální ISO, katalog, editor, před/po a původní pozorovatelský režim zůstávají dostupné; číselné stanoviště v editoru nově otevírá panorama.

Přímý místní příklad: http://127.0.0.1:8000/#view=panorama&observer=14.822584,50.290909&lng=14.822584&lat=50.290909&s=model&range=40&h=250

## Vzorový bod a skutečné ověření

Ukázka je orientační bod v okolí zámku podle [zveřejněných souřadnic památky](https://www.mistopisy.cz/pruvodce/body-zajmu/593/zamek-benatky-nad-jizerou/): 14.822584 E, 50.290909 N. Není to přesně zaměřená vyhlídka ani potvrzení možnosti přístupu. Budovy včetně samotného zámku nejsou započítány.

Reprodukovatelné ověření npm run verify:benatky stáhne pouze potřebné otevřené Terrarium PNG do .cache/panorama-dem a zapisuje .cache/benatky-visibility.json. Ověření 15. 11. 2026 nad aktuálními projektovými daty: 14 DEM dlaždic, dosah 40 km, výška terénu bodu přibližně 234,86 m ve zdrojovém DEM, nejbližší hranice Chorušice AOV83 přibližně 9,18 km. V modelovém scénáři 250 m je 29 kandidátů; jejich horní body v této metodě leží nad terénním horizontem. Jde výhradně o modelové objekty a teoretický výpočet, nikoli potvrzení skutečné viditelnosti člověkem.

Srovnávací nižší bod 14.824512 E, 50.289161 N (přibližný městský referenční bod, DEM asi 198,61 m) vrací všech 29 horních bodů za terénem. Rozdíl není odstraněn ani překreslen na žádoucí výsledek. Dokládá význam správného stanoviště a také potřebu podrobnějšího DEM a terénního ověření v blízkosti svahů. Přesné počty se mohou změnit s daty, výškou modelů nebo polohou špendlíku.

## Výpočet a význam výsledků

- Sférický model Země R = 6371008,8 m. Z geografických souřadnic a zdrojových výšek se tvoří místní ENU souřadnice. Zakřivení Země je zahrnuto shodně v terénu, objektech i testu spojnice. Nejde o geodetický elipsoidový model a neprovádí se transformace DEM na Bpv/WGS84 výškové datum.
- Pro každého kandidáta se porovná úhel k horní špičce s nejvyšším vzorkovaným úhlem terénu na jeho směru. Blízké profily mají krok 20 m, dále 50/100 m a ve vzdálené části 250 m. To není zárukou zachycení každé úzké překážky.
- Rozdíl větší než +5 m v rovině cíle vede k označení **horní bod nad terénním horizontem**, rozdíl menší než −5 m k označení **horní bod zakrytý terénem**, mezilehlý případ **u horizontu – nejisté**. Pětimetrové rozmezí je pracovní tolerance, nikoliv statisticky doložená přesnost DEM. Zakrytí horního bodu ve směru osy není odborný výpočet zákrytu všech možných poloh listů do stran.
- Známe-li pouze výšku překážky AIP, testuje se jen její horní bod; nekonstruuje se náboj a rotor. V panoramatu může být zobrazená šedá svislá značka překážky namísto vymyšleného modelu turbíny. Ostatní neznámé výšky jsou označené jako chybějící.
- Živé glTF modely používají skutečné metry, jsou nakloněné podle sférické svislice a posazené na DEM. Terén je schematická radiální síť, není fotografickým obrazem okolí. Výpočet profilu je jemnější než vzdálená úhlová triangulace terénu; vykreslení nemá přesnost odborného viewshedu.
- Ovlivnění budovami, vegetací, atmosférou, viditelností za počasí, refrakcí, zrakovou rozlišitelností a přesným vertikálním datem není započítané. Blízký svah i rozdíl v DEM mohou změnit výsledek. Mapa výslovně uvádí **teoretický terénní výhled**.

## Data a výkon

Výškové podklady a kredity zůstávají Tilezen/Mapzen Terrarium (EU-DEM / globální zdroje, viz data/sources.json a credits/TERRAIN-ATTRIBUTION.md). Území celé ČR se nestahuje. Z12 je použito do 2 km, z11 do 6 km, z10 do 20 km, z9 dále do zvoleného dosahu; přibližná velikost pixelu v ČR 25–200 m. Stahují se malé ohraničující dlaždicové výřezy, nejvýše čtyři požadavky souběžně. RAM cache drží nejvýše 96 dekódovaných dlaždic. Změna pouhého FOV nepřipravuje znovu terén. Nový bod či scénář ruší předchozí výpočet; chyba DEM nebo NoData nevede k falešné rovné krajině.

Síť terénu je vytvářena podle skutečných výšek, pozorovatel má v místním systému y=1,7 m a jeho terén y=0. Odborná fotovizualizace nebo viewshed zde nevzniká. Neproběhlo veřejné nasazení; ochrana katalogových dat z předchozí změny zůstává zachovaná.

## Testy

Nové testy pokrývají kulovou geometrii a zakřivení, vzdálenosti/azimuty, blokující hřeben, neznámé rozměry, chybějící DEM, více úrovní dlaždic a jejich souběžnost, NoData, nalezení nejbližší hranice oblasti, špendlíkové ovládání, obnovení kamery z URL, skutečnou geometrii radiálního terénu a 3D výpočetní průchod bez GPU. Původní regresní testy katalogu, editoru, terénu a sdílení zůstávají zachované.

Živý WebGL průchod a fyzický telefon nejsou těmito testy nahrazeny. Výsledek nástroje verify:benatky ověřuje numerickou větev na reálných datech, nikoli finální obraz či odbornou přesnost viditelnosti.

## Výseč směru kamery

Přehledová mapa ukazuje modrou průhlednou výseč ze špendlíku, její okraj a přerušovanou osu pohledu. V panoramatu se stejná mapa zmenší do severně orientované mapky. Tlačítko Zvětšit mapu ji vrátí do hlavního přehledu; směr zůstane zakreslený. Otáčení aktualizuje výseč během tažení. Šířka vychází ze skutečného poměru stran perspektivní kamery a jejího FOV; zoom a změna velikosti okna proto odpovídajícím způsobem mění výseč. Zohlední se také půdorysná projekce nakloněné kamery; při zahrnutí svislého směru může tvořit celé okolí. Délka výseče odpovídá zkoumanému dosahu 20/40/60 km.

Výseč je orientační záběr kamery, nikoli plocha skutečné viditelnosti. Nemaskuje oblasti skryté za terénem, budovami nebo vegetací a nenahrazuje výsledky terénního profilu. Polohy ani modelové scénáře nemění.

## Rozhlednová orientace: kterým směrem a na co

Přímo v panoramatu je kompasová stupnice s českými světovými stranami (S, SV, V, JV, J, JZ, Z, SZ), dílky po 5° a číselnými azimuty. Středová značka odpovídá směru kamery. Při rozhlížení, změně FOV nebo rozměrů okna se mění poloha dílků i popisků.

Popisky nad obrazem a jejich spojnice používají tutéž perspektivu, stanoviště 1,7 m a sférické souřadnice jako 3D modely. Uvádějí název oblasti, elektrárny nebo uživatelského objektu, vzdálenost a jasně odlišují ILUSTRACI V OBLASTI, MOJI SIMULACI a EVIDENCI ŘLP. Více modelových turbín stejné oblasti tvoří jeden popisek; počet platí jen pro objekty právě v záběru. Kliknutí na popisek či název natočí kameru k reprezentativnímu objektu. Horní řádek vybírá skupinu nejbližší středu obrazu; nejde o dodatečně ověřenou dominantu nebo obecní centrum.

Zakryté a neznámé objekty se nevydávají za viditelné popisky v obraze. Při porovnání před/po se nezobrazují popisky budoucích objektů na levé, současné straně. Popisky za kamerou mizí, blízké popisky se rozkládají do nepřekrývajících se řádků. Na krátkém displeji zůstává kompas a rolovatelný seznam názvů bez plovoucích spojnic.

První verze pojmenovává objekty ze stávajících dat VTE a oblastí. Kopce, města a jiné krajinné dominanty nejsou domýšlené ani automaticky přiřazené podle názvu oblasti. Terénní a datová omezení výhledu zůstávají stejná.

## Bílá VTE a mapový podklad na terénu

Všechny skutečné 3D modely turbín jsou bílé (včetně základního glTF používaného v Cesium prototypu). Status existující/plánované/vlastní/modelové je dál rozlišen v mapových značkách, popiscích a zdrojových údajích. Barva nezvyšuje velikost modelu, nezmění rozměry ani výsledek viditelnosti.

Panorama nově pokládá náš existující mapový styl OpenFreeMap / OpenStreetMap na skutečný radiální DEM terén. Mapové cesty, sídla, lesy a voda jsou kreslené v mapové textuře; nepředstavují automaticky objemové budovy nebo porosty. Shader používá sklon terénu pro stínování. Texturové UV jsou odvozené z přesných Mercatorových souřadnic a skutečných mezí vyrenderované mapy, takže nejde o náhodný zelený povrch nebo dekorativní obrázek.

MapLibre připraví jeden severně orientovaný mapový obraz 2048 × 2048 px (1024 px na úzkém displeji) jen pro vybraný výřez; canvas se zkopíruje a dočasná mapová instance se uvolní. Podklad se připravuje souběžně s DEM a při otáčení kamery se znovu nestahuje. Časový limit, chyba sítě či zrušení výpočtu uvolní mapovou instanci. Při chybě aplikace viditelně oznámí, že zůstává pouze výškový terén, a nevydává ho za načtený mapový podklad. Kredity OSM/OpenFreeMap zůstávají v patičce a zdrojovém registru.

Vizuální WebGL kontrola dosud není potvrzená; automatické testy kontrolují bílou barvu napříč statusy, sever/jih textury, souřadnicové rohy, zachování skutečné geometrie a uvolnění mapy při úspěchu, chybě i zrušení.


### Porovnání rázu krajiny

Panel výhledu nabízí Dnes (ponechá evidované stávající objekty), S novými VTE (zvolený scénář a vlastní simulace) a Vedle sebe. Kamera, výška očí a měřítko se při přepnutí nemění. Porovnání využívá stávající sdílený stav compare/split v URL. Budoucí objekty ani jejich popisky nejsou v pohledu Dnes vidět. Směrové osvětlení s nižším podílem okolního světla zvýrazňuje skutečné svahy bez násobení výšek. Jde o ilustrační osvětlení. Rovinatý terén zůstává rovinatý. Mapové značky lesa a domů nejsou prostorové objekty; bez ověřených budov a vegetace nelze výsledek vydávat za realistické posouzení krajinného rázu.


### Rozpoznatelné okolí – ortofoto
Výhled používá Ortofoto ČR © ČÚZK, CC BY 4.0, online službu ORTOFOTO_WM v EPSG:3857. Textury se načítají postupně pro prstence 0–1 km, 1–8 km a 8 km až zvolený dosah. Každý má vlastní georeferenci; nejbližší okolí už nesdílí jedinou texturu s horizontem 40 km. Při nedostupnosti ortofota se použije původní mapový styl a odlišná atribuce. Letecký snímek není prostorový model budov/vegetace a nemění výpočet terénní viditelnosti. Datum snímkování závisí na místě; nejde o živý obraz. Licence ověřena 15. 11. 2026: https://geoportal.gov.cz/php/micka/record/basic/CZ-CUZK-ORTOFOTO-R . Služba: https://ags.cuzk.gov.cz/arcgis1/rest/services/ORTOFOTO_WM/MapServer .


Ortofoto i všechny tři úrovně detailu jsou společné pro libovolný špendlík v ČR, nikoli jen vzor Benátky. Přesunout špendlík vrátí přehled a rovnou aktivuje výběr nového stanoviště. Přesun ruší předchozí načítání a přepočítává kandidáty, terén i georeferenci. Scénář uživatele zůstává zachován; samotná nová poloha nezapíná modelové rozmístění. Nedostupnost zdroje je hlášena a nenahrazuje se krajinou jiného místa.


### Oprava náhradní mapy při přesunu
Ortofoto se nově získává přímo přes obrazový export REST ČÚZK v EPSG:3857. Každý čtvercový výřez má vlastní přesný Mercator rozsah a canvas texturu; pro ortofoto se nezakládají pomocné WebGL mapy. Náhradní běžná mapa zůstává při chybě dostupná, ale důvod chyby ortofota je viditelný v panelu i ve zprávě výhledu. Přímý export byl ověřen pro souřadnice ze snímku uživatele 15.11439 E, 49.66159 N.


### Stylizovaná 3D krajina
V panelu Grafika krajiny lze přepnout letecké snímky na stylizovanou 3D krajinu. Režim se sdílí přes graphics=illustrated; zachovává stanoviště, výšku očí, rozměry VTE a směr kamery. Barevně zjednodušené mapy doplňují 3D půdorysy budov a ilustrační stromy v lesích z OpenStreetMap / Overpass API (ODbL). Kontext se dotazuje do přibližně 2 km a je omezen na 2000 obrysů, 1500 budov a 5000 stromů. Použity jsou uzavřené ways; multipolygony a jejich vnitřní otvory zatím nejsou importovány. Výška OSM height v metrech má přednost; podlaží × 3 m a výchozích 8 m jsou viditelně přiznané odhady, nikoliv ověřené rozměry. Stromy 10–35 m podle nastavení jsou ilustrační, jejich jednotlivé polohy nejsou inventarizací. Výsledky viditelnosti se nadále počítají jen z terénu; 3D objekty mohou vizuálně zakrýt turbínu, seznam není posouzením zakrytí stromy nebo budovami. Při chybě kontextu zůstane terén a zobrazí se zpráva. Nejde o fotorealistickou krajinu ani odborné posouzení.

Při nedostupném Overpass slouží jako záloha budovy a lesy z právě načtených vektorových dlaždic OpenFreeMap v okolí do 2 km. Jejich výšky jsou vždy označeny jako generalizované/odhadované; dlaždicové ořezy a neúplnost mohou ovlivnit geometrii. Vnitřní otvory dlaždicových polygonů se zachovávají.
