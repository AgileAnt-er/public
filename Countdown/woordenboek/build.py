"""Run python woordenboek/build.py [path/to/wordlist.txt] to regenerate data.js."""
from collections import defaultdict
from pathlib import Path
import json
import sys
import unicodedata

folder = Path(__file__).parent
source = Path(sys.argv[1]) if len(sys.argv)>1 else folder / "wordlist.txt"
# Source: https://github.com/OpenTaal/opentaal-wordlist (see LICENSE.txt).
exclude = set("""ab bh br bv cc cd cg cl cm cv dc dj dl dm hd hg hl ic id kg km lp mg ml mm
mp ms nm ns nv ov pc pg pr sf sm tb tl tv ub ud uv vj vo vp vu wc wo btw dvd gsm gps vzw
sms cao vmbo hbo vwo mbo omg usb pdf html bpm
hz khz mhz gb mb kb kw""".split())
puzzles = """
aardappel aardkorst appelboom badkamers belasting bioscopen bloemkool bloemstuk
boekentas boterkoek brandweer chocolade deurklink feestzaal fietsband hardlopen
hoofdstad ijsblokje kaasplank kabelbaan kerstboom kleurboek knuffelen koffiepot
kookplaat lantaarns nachtlamp olifantje olijfolie ondergoed ontbijten regenboog
regenwoud rekenwerk reuzenrad rijbewijs rookworst schatkist schildpad schoolbus
schooltas slaaplied slaapmuts sleutelen smeltkaas sneeuwpop speelveld sportclub
spruitjes stuurwiel tafelblad tandpasta tegelwerk theelepel treinreis trompetje
vleermuis vliegtuig waterfles winkelkar woonkamer zakdoekje zaklampen zandloper
zeehelden zeilschip zonnebril zwembaden zwembroek
""".split()
original_count = len(puzzles)
puzzles += """
appelcake appelflap appelkoek appelsien appeltjes autoalarm autobrand autobusje
autocross autodelen autofocus autokaart autolicht automarkt automaten autonomie
autoradio autoroute autosalon autostoel autostuur autowegen badgasten badhokjes
badhuizen badjassen badkledij badlakens badmatten badminton badpakken badplaats
bakbanaan bakpannen bakplaten bakpoeder bakstenen bakvormen balgevoel baljurken
ballenbak ballerina balletles ballonnen balpennen balsamico bankkaart bankkluis
bankrover banksaldo bedankjes bedenksel bedevaart bedlampje bedlinnen bedoeling
bedrading bedwingen beenbreuk bergketen berglucht bergmeren bergtocht bierfeest
bierfiets biervaten bladgroen bladzijde bloemblad bloemknop bloemperk bloemtuil
boekenbon boeketten boektitel boomgaard boomkruin bosbessen bosmaaier bospaadje
bosvrucht brandbaar brandgeur brandhout brandkast brandmerk brandstof brandtrap
brandwond brooddeeg brooddoos broodmand buitenbad dagbladen dagboeken dagdromen
dagelijks dagreisje dagtarief dansfeest dansgroep danspasje dansvloer deuralarm
dierendag dorpskerk droomauto droombaan droomhuis droomreis drukkerij drukknoop
eetkamers eetstokje eettafels fietsbrug fietshelm fietslamp fietsmand fietspomp
fietsslot fietswiel filmavond filmploeg filmprijs filmtitel fruitbier fruitboom
fruitmand fruitpers geldstraf geldzaken glasbreuk glasvezel grasgroen grondstof
grondverf haarkleur haarspeld haarspray handelaar handgreep handjevol handmatig
handmixer handstand handtasje hoofdband hoofddoek hoofdgang hoofdlamp hoofdluis
hoofdmenu hoofdpijn hoofdstuk hoofdzaak huisadres huisfeest huiskamer huisstijl
huisvlieg jaarkaart jaarlijks jaarmarkt kaartspel kaasmarkt kaasstolp kaastaart
kameraden kamerdeur kattenbak kattenkop kattenoog kerstfilm kerstlied kerstmuts
kerststuk keukenmes keukenrol kinderbed klokgelui klokradio koekenpan koffiebar
koffiedik koffiekan koffiekop koudegolf landkaart landschap lichtbron lichtjaar
lichtshow luchtdruk luchtfoto luchtpijp luchtpomp luchtruim maandblad maandloon
maanlicht maanraket melkgebit melkrobot nachtclub nachtdier nachthemd nachtrust
nachtwerk ooghoogte ooglenzen oogopslag oogwimper papiertje postcodes postkaart
postkoets postzegel regenpijp regenwolk regenworm reisgroep reisroute schoolbel
schooljuf sneeuwbal sneeuwbui sneeuwman sneeuwuil sneeuwval speelbord speeldoos
speelfilm speelgeld speelhoek speeltijd sportheld sportkamp sportpark sportster
stadsduif stadsmuur stadspark sterretje stoelpoot straatkat taartpunt taartvorm
tafeldoek tafellamp tafelwijn tafelzout tandsteen theeketel theekopje theepauze
theezakje tijdelijk tijdeloos tijdsdruk tijdsnood tijdwinst tuinbonen tuinbroek
tuinfeest tuinieren tuinpoort tuinslang tuintafel visburger visgraten vishaakje
vishengel vissenkom vissticks viswinkel voetnoten voettocht voetzolen vogelspin
vogelzaad vuurproef vuursteen vuurtoren vuurvlieg waterdamp waterhoos watermerk
waterpark waterpeil waterpret waterstof waterverf waterzooi wegenhulp weggooien
wegpiraat wegrennen wegwijzer werkbroek werkgever werkgroep werknemer werkwoord
windmolen windstoot windvlaag winterjas woordspel zandstorm zandtaart zeebanket
zeedieren zeehonden zeekreeft zeeniveau zeeotters zeerovers zeeschelp zeeziekte
zonnebank zonnemelk zonneslag zonwering zwemcoach zwempoten zwemstijl zwemvlies
zwemwater
""".split()

def plain(w):
    return "".join(c for c in unicodedata.normalize("NFD", w) if not unicodedata.combining(c))

words = {}
for w in source.read_text(encoding="utf-8").splitlines():
    if not w.isalpha() or not w.islower() or len(w)>9 or w in exclude:
        continue
    key = plain(w)
    if not key.isascii() or (len(w)==1 and key!="u"):
        continue
    if key not in words or w==key:
        words[key] = w

groups = defaultdict(list)
for key in words:
    if len(key)==9:
        groups["".join(sorted(key))].append(key)
answers = list(dict.fromkeys(w for w in puzzles if w in words and len(w)==9 and len(groups["".join(sorted(w))])==1))
assert answers[:original_count] == puzzles[:original_count] and len(answers) >= 300
print(len(words), len(answers), answers)
result = "// Nederlandse woordenlijst © OpenTaal, gefilterd voor dit spel. Zie woordenboek/LICENSE.txt.\n"
result += "window.quizLexicon = " + json.dumps(" ".join(words.values()),ensure_ascii=False) + ";\n"
result += "window.quizPuzzles = " + json.dumps(answers) + ";\n"
(folder.parent / "data.js").write_text(result, encoding="utf-8")
