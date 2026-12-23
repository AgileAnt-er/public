# Countdown

Zelfstandige Nederlandstalige quiz voor één gedeeld scherm. Open index.html vanuit de uitgepakte map. Je hebt geen server, account, installatie of internet nodig. Zie [handleiding](HANDLEIDING.md) en [spelregels](SPELREGELS.md).

## Hosting

De uitgepakte bestanden kunnen ook samen in de hoofdmap van een statische website zoals GitHub Pages staan. Gebruik daarvoor een afzonderlijke repository met alleen de quizbestanden. Behoud de map woordenboek met de bronvermelding. Gebruik de lokale map voor offline spelen. De gehoste en lokale versie delen geen spelstanden.

## Woorden

Nederlandse woordenlijst © OpenTaal, gefilterd en genormaliseerd voor dit spel, onder de Revised BSD License. Zie [bron](https://github.com/OpenTaal/opentaal-wordlist), [licentie en makers](woordenboek/LICENSE.txt) en [versie](woordenboek/datetimeversion.txt). De selectie is geen volledig woordenboek. Sommige geldige samenstellingen ontbreken en sommige afkortingen kunnen door de filtering komen.

## Onderhoud van de bronmap

- index.html laadt klassieke JavaScript-bestanden. app.js regelt schermen, klok, lokale opslag en geluid.
- rules.js, words.js en numbers.js behandelen de spelregels, woordcontrole en rekensolver.
- calculation.js controleert de afzonderlijke rekenstappen. rekenveld.js verzorgt de invoer en de weergave van de beschikbare getallen.
- data.js bevat de spelwoorden en finaleopgaven. Bouw het desgewenst opnieuw met Python en het originele OpenTaal-bestand via `python woordenboek/build.py pad/naar/wordlist.txt`.
- De ontwikkelmap bevat tests voor Node.js via `node --test tests/*.test.js` en een lokale browsertest met Python, Playwright en Edge via `python tests/ui.py`. Voor spelen zijn die hulpmiddelen en tests overbodig.
