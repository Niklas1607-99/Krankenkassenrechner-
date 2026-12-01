# Kassen-Simulator

Eine Unterrichtssimulation zur gesetzlichen Krankenversicherung (GKV) für das Fach Politik und Gesellschaft (FOS, 12. Klasse, Bayern). Sie zeigt, warum eine Krankenversicherung nur mit sehr vielen Beitragszahlern funktioniert und wie sich der Beitragssatz bis 2035 entwickeln könnte.

Die Lehrkraft bedient den Simulator am Beamer. Vor jedem Klick schätzt die Klasse, was passiert.

## Die drei Teile

**1 Warum die Masse?**
Jeder Versicherte zahlt den Durchschnitt von 4.760 € im Jahr. Der Simulator würfelt aus, wer in einem Jahr gesund bleibt und wer teuer wird. Man sieht, ob die Einnahmen reichen:

- in der Klasse (25),
- in der Schule (1.000),
- in einer Großstadt (100.000),
- in der gesamten GKV (74,5 Mio.).

Ein Klick auf „Gentherapie“ fügt einen Fall für 1,9 Mio. € hinzu. In der Klasse sind das 76.000 € pro Kopf, in der GKV etwa 3 Cent.

**2 Zukunft 2035**
Mit drei Reglern lassen sich der Anteil der Menschen ab 67, das Wachstum der Ausgaben und das Wachstum der Löhne einstellen. Dazu kommt die Wahl des Versichertenkreises: wie heute, mit abwandernden Gutverdienern oder mit allen Privatversicherten (Bürgerversicherung). Ein Wasserfalldiagramm zeigt, welcher Faktor den Beitragssatz wie stark verändert. Unten steht, was das für Anna bedeutet, eine Mediengestalterin mit 2.800 € brutto.

**3 Wer zahlt wie viel?**
Der Arbeitnehmeranteil bei fünf Löhnen von 1.150 € bis 12.000 €. Ab der Beitragsbemessungsgrenze von 5.812,50 € steigt der Beitrag nicht mehr, der Anteil am Lohn sinkt.

## Bedienung

| Taste | Wirkung |
|---|---|
| 1, 2, 3 | Teil wechseln |
| Leertaste | ein Jahr simulieren (Teil 1) |
| Z | zehn Jahre simulieren (Teil 1) |
| G | Gentherapie hinzufügen (Teil 1) |
| A | Ergebnis aufdecken (Teil 1) |

Mit dem Haken „Ergebnis erst nach Prognose zeigen“ bleibt das Ergebnis verdeckt, bis man auf „Aufdecken“ klickt oder A drückt. So kann die Klasse vorher schätzen.

Für den Beamer empfiehlt sich der Vollbildmodus (F11).

## Starten

**Lokal:** `index.html`, `kassen-simulator.css` und `kassen-simulator.js` in denselben Ordner legen und `index.html` im Browser öffnen. Es wird nichts installiert, und der Simulator läuft ohne Internet. Nur die Links im Quellenfenster brauchen eine Verbindung.

**Mit GitHub Pages:**

1. Alle Dateien in ein Repository hochladen.
2. Unter *Settings → Pages* bei *Source* „Deploy from a branch“ wählen, dann den Branch `main` und den Ordner `/ (root)`.
3. Nach ein bis zwei Minuten ist der Simulator unter `https://BENUTZERNAME.github.io/REPOSITORY/` erreichbar.

## Dateien

| Datei | Inhalt |
|---|---|
| `index.html` | Aufbau, Texte, Quellenfenster |
| `kassen-simulator.css` | Gestaltung: Farben, Schrift, Layout, Diagrammflächen |
| `kassen-simulator.js` | Zufallsmodell, Berechnungen, Diagramme, Tastensteuerung |
| `README.md` | diese Beschreibung |

## Modellannahmen

Der Simulator ist eine Modellrechnung, keine Prognose. Die Werte orientieren sich an echten Daten, sind aber vereinfacht.

**Teil 1: Kostengruppen pro Jahr**

| Gruppe | Anteil | Kosten |
|---|---|---|
| nur Arzt und Medikamente | 80 % | 1.200 € |
| Krankenhaus, z. B. eine Operation | 15 % | 8.000 € |
| schwere Erkrankung (Herzinfarkt, Krebs) | 4 % | 40.000 € |
| Hochkostenfall, z. B. lange Intensivbehandlung | 1 % | 100.000 € |

Der Durchschnitt liegt bei 4.760 € (GKV 2025: rund 4.700 € pro Versichertem). Das teuerste 1 % verursacht rund ein Fünftel der Kosten, wie in Kassendaten der BARMER. Bis 100.000 Versicherte wird jede Person einzeln ausgelost. Für 74,5 Mio. rechnet der Simulator mit einer Normalverteilung.

**Teil 2: Beitragssatz 2035**

- Start 2026: 17,5 %. Der Zeitraum bis 2035 beträgt 9 Jahre.
- Menschen ab 67 kosten 3,5-mal so viel wie Jüngere. Laut Statistischem Bundesamt sind es ab 65 vier- bis fünfmal so viel, einschließlich Pflege.
- Rentner zahlen Beiträge auf eine halb so hohe Grundlage.
- Anteil ab 67: heute 20 %, Standard 2035: 25 %.
- Standardwerte: Ausgaben pro Kopf +3,5 % im Jahr, Löhne +3,0 % im Jahr.
- Abwanderung: 5 % der Versicherten mit 1,25-facher Beitragsgrundlage und 0,85-fachen Kosten verlassen die GKV.
- Bürgerversicherung: Gut 11 % Versicherte mit diesen Werten kommen hinzu.

Beitragssatz 2035 = 17,5 % × Alterungsfaktor × ((1 + Ausgabenwachstum) ÷ (1 + Lohnwachstum))⁹ × Faktor Versichertenkreis

Mit den Standardwerten ergibt das 20,4 %. Das IGES-Institut erwartet im Auftrag der DAK rund 20 %.

**Teil 3: Arbeitnehmeranteil 2026**

- Arbeitnehmeranteil = min(Bruttolohn; 5.812,50 €) × 8,75 %, also die Hälfte von 17,5 %
- Wechsel in die private Krankenversicherung ab 6.450 € im Monat (77.400 € im Jahr)

Wer die Zahlen anpassen will, findet sie oben in den jeweiligen Abschnitten von `kassen-simulator.js`:

- `CAT` und `SIZES` für Teil 1,
- `K_OLD`, `R_OLD`, `A0` und `YRS` für Teil 2,
- `BBG`, `rate` und `ppl` für Teil 3.

Die Standardwerte der Regler stehen in `index.html` bei den Feldern `sAlt`, `sGc` und `sGw`.

## Quellen

Letzter Aufruf aller Links: 30.11.2026

- Bundesgesundheitsministerium: [Finanzentwicklung der GKV im 1.–4. Quartal 2025](https://www.bundesgesundheitsministerium.de/ministerium/meldungen/finanzentwicklung-gkv-2025) (10.03.2026)
- Bundesgesundheitsministerium: [Kennzahlen der GKV](https://www.bundesgesundheitsministerium.de/fileadmin/Dateien/3_Downloads/Statistiken/GKV/Kennzahlen_Daten/KF2025Bund_Dezember_2025.pdf)
- BARMER Institut für Gesundheitssystemforschung: [Gesundheitswesen aktuell 2021](https://www.bifg.de/media/dl/gesundheitswesen-aktuell/2021/GWA%202021%20Wende.pdf) (Hochkostenfälle, Risikopool)
- Ärzte Zeitung: [Welche GKV-Versicherten sind extrem teuer?](https://www.aerztezeitung.de/Politik/Welche-GKV-Versicherten-sind-extrem-teuer-410359.html) (Studie Kinzigtal)
- Deutsches Ärzteblatt: [Zolgensma vor Marktstart in Deutschland](https://www.aerzteblatt.de/nachrichten/113060/Zolgensma-vor-Marktstart-in-Deutschland) (20.05.2020)
- Statistisches Bundesamt: [Krankheitskosten im Jahr 2024 um 7,6 % gestiegen](https://www.destatis.de/DE/Presse/Pressemitteilungen/2026/10/PD26_359_236.html) (08.10.2026)
- Statistisches Bundesamt: [Bevölkerungsvorausberechnung](https://www.destatis.de/DE/Themen/Gesellschaft-Umwelt/Bevoelkerung/Bevoelkerungsvorausberechnung/_inhalt.html) (16. koordinierte, 11.12.2025)
- Pharmazeutische Zeitung: [DAK-Prognose – Sozialabgaben steuern auf Rekordhoch zu](https://www.pharmazeutische-zeitung.de/sozialabgaben-steuern-auf-rekordhoch-zu-152670/) (IGES, Januar 2026)
- Bertelsmann Stiftung: [Duales System kostet GKV-Mitglieder bis zu 145 Euro pro Jahr](https://www.bertelsmann-stiftung.de/en/themen/aktuelle-meldungen/2020/februar/duales-system-kostet-mitglieder-der-gesetzlichen-krankenversicherung-bis-zu-145-euro-pro-jahr) (Studie IGES, Februar 2020)
- Bundesregierung: [Rechengrößen in der Sozialversicherung 2026](https://www.bundesregierung.de/breg-de/aktuelles/beitragsgemessungsgrenzen-2386514)
- Bundesgesundheitsministerium: [Beiträge](https://www.bundesgesundheitsministerium.de/beitraege/seite.html) (Beitragssätze 2026)
- AOK: [Zusatzbeiträge – Daten und Analysen](https://www.aok.de/pp/gg/daten-und-analysen/zusatzbeitraege/)
- PKV-Verband: [Branchenzahlen 2025](https://www.pkv.de/verband/presse/pressemitteilungen/pkv-branchenzahlen-private-krankenversicherung-auch-2025-mit-stabilem-wachstum/) (04.02.2026)
