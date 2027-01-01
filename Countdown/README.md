# Countdown

[Speel Countdown online](https://agileant-er.github.io/public/Countdown/) met twee of drie ploegen op één scherm. Bekijk de [handleiding](HANDLEIDING.md) en de [spelregels](SPELREGELS.md).

## Marimba Countdown

Alternatieve klokmuziek in vier lengtes. Download de gewenste mp3 en kies het bestand via **Instellingen → Klokopname**.

[30 seconden](Marimba-Countdown-30s.mp3) · [45 seconden](Marimba-Countdown-45s.mp3) · [60 seconden](Marimba-Countdown-60s.mp3) · [90 seconden](Marimba-Countdown-90s.mp3)

Een eigen opname geldt voor alle rondes. Kies **Gebruik de vier klokopnames** om de oorspronkelijke muziek per klokduur te herstellen.

## Conundrums

finales.js bevat de selectie uit de ranglijst met Gebruik boven 64, zonder grens op Woordspel. De 1.643 antwoorden zijn gegroepeerd in 1.622 lettersets. Bij gedeelde lettersets verschijnt de hoogst gerangschikte aanwijzing. Alle geldige oplossingen uit de meegeleverde woordenlijst tellen mee. De trekking start met een nieuwe reeks na deze update.

Gebruik is afgeleid van de Nederlandse frequenties van [wordfreq 3.1.1](https://github.com/rspeer/wordfreq), Robyn Speer, large_nl. De bewerkte frequentiedata vallen onder [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).

## Hosting

De uitgepakte bestanden kunnen ook samen in de hoofdmap van een statische website zoals GitHub Pages staan. Gebruik daarvoor een afzonderlijke repository met alleen de quizbestanden. Behoud de map woordenboek met de bronvermelding. Gebruik de lokale map voor offline spelen. De gehoste en lokale versie delen geen spelstanden.

## Automatische trekking

draw.js gebruikt de [Nederlandse Scrabble-verdeling](https://www.scrabblehelper.nl/scrabble-letters) zonder blanco’s. A, E, I, O en U zijn klinkers. Y geldt als medeklinker. IJ gebruikt twee kaarten.

## Woorden

Nederlandse woordenlijst © OpenTaal, gefilterd en genormaliseerd voor dit spel, onder de Revised BSD License. Zie [bron](https://github.com/OpenTaal/opentaal-wordlist), [licentie en makers](woordenboek/LICENSE.txt) en [versie](woordenboek/datetimeversion.txt). De selectie is geen volledig woordenboek. Sommige geldige samenstellingen ontbreken en sommige afkortingen kunnen door de filtering komen.

## Onderhoud van de bronmap

- index.html laadt klassieke JavaScript-bestanden. app.js regelt schermen, klok, lokale opslag en geluid.
- rules.js, words.js en numbers.js behandelen de spelregels, woordcontrole en rekensolver.
- calculation.js controleert de afzonderlijke rekenstappen. rekenveld.js verzorgt de invoer en de weergave van de beschikbare getallen.
- data.js bevat de spelwoorden. Bouw het desgewenst opnieuw met Python en het originele OpenTaal-bestand via `python woordenboek/build.py pad/naar/wordlist.txt`.
- De ontwikkelmap bevat tests voor Node.js via `node --test tests/*.test.js` en een lokale browsertest met Python, Playwright en Edge via `python tests/ui.py`. Voor spelen zijn die hulpmiddelen en tests overbodig.
