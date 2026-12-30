# 9. UX-gennemgang af ProCAD

Den vigtigste opgave for en besøgende er at finde ud af, om ProCAD kan hjælpe, og hvad der skal sendes for at få en pris. Gennemgangen bygger på sidernes indhold, kildekode og test i Chrome. Der er endnu ingen målinger af effekten på henvendelser.

## Fund og valg

| Prioritet | Hvad kunne stå i vejen? | Hvad er ændret? |
|---|---|---|
| Høj | Et svar fra en ekstern filupload kunne blive tolket som succes uden bekræftelse. | Ved filupload gennem FormSubmit registreres henvendelsen først ved retur til takkesiden. Ved fejl i en formular med direkte serversvar kan kunden rette og prøve igen med sit materiale bevaret. |
| Høj | Forskellige tilbudsknapper på samme side kunne føre til hver sin kladde. | Kontakt og ydelser har ét fælles mål for knapperne på siden. Første trin kræver kun en fil, en beskrivelse eller et link. Næste trin opsummerer opgaven og beder om kontaktoplysninger. |
| Høj | Udfyldningsfelter og tilfældige billeder gjorde pris og leverance svære at vurdere. | Prissiden har fire typiske opgaver, der vælger den relevante ydelse på forhånd. Seks illustrationer viser tre eksempler fra udgangspunkt til leverance. |
| Mellem | Den interaktive model var forbeholdt større skærme. | På både mobil og computer kan besøgende sammenligne et beslag som model, tegning og udfoldning. Den statiske version viser samme emne. |
| Mellem | Menu, cookies og kontaktknapper optog meget plads på mobil. | Menuen er i toppen. Handlingsbjælken viger for formularen. Cookiebanneret åbner kun automatisk, når sporing er konfigureret. |
| Mellem | Besøgende skulle gennemlæse spørgsmål for at finde et bestemt filformat eller vilkår. | FAQ har søgning, emnefiltre og en genvej til at nulstille en tom søgning. |

## Kontrol af den lokale version

- `npm run check` og `npm run build` med Node 24. Alle 19 sider blev bygget. Vite advarer om størrelsen på 3D-modulet, som er ca. 134 kB komprimeret med gzip. Det hentes efter sideindlæsning på forsiden med WebGL 2 og uden datasparetilstand.
- De 19 sider blev testet i Chrome ved 320, 390, 768, 1024 og 1440 px. Ingen manglende lokale billeder, brudte interne sidestier eller vandret overløb i de kontrollerede visninger.
- axe-core fandt ingen automatiske overtrædelser ved 390 og 1440 px i begge temaer. Modellens indstillinger, tilbudsformularens trin og fejl, mobilmenuen og cookieindstillingerne blev også testet åbne. En automatisk test kan ikke vurdere hele oplevelsen med skærmlæser eller på en fysisk telefon.
- En separat bygning under `/procad/` blev testet med simuleret Google Tag Manager. Afvisning, tilvalg og tilbagetrækning blev gennemgået.
- FormSubmit og PHP-svar blev simuleret lokalt. Der er ikke sendt e-mail eller kundeoplysninger.

## Gentag ved ændringer

1. Åbn forsiden på mobil. Drej beslaget, vælg Tegning og Udfoldet, og justér vinklen. Kontrollér også siden med reduceret bevægelse og uden JavaScript.
2. Åbn menuen med tastatur, gå til en ydelse og brug Tilbage. Kontrollér fokusrækkefølgen og luk med Escape.
3. Vælg et priseksempel. Kontrollér den valgte ydelse, tilføj og fjern en fil, og prøv en for stor fil. Gå tilbage fra trin to og kontrollér beskrivelsen.
4. Vælg Ring mig op uden at udfylde telefon. Følg fejllinket, ret feltet og kontrollér opsummeringen.
5. Kontrollér modtager, mail med vedhæftning og takkeside i det valgte driftsmiljø med aftalte testdata. Den lokale standard peger på en midlertidig FormSubmit-modtager.

## Inden udgivelse

Bekræft firmaoplysninger, priser, vilkår og svartid. De tre cases er markeret som eksempler. Godkend eller erstat de midlertidige fotos. Gennemgå leverandører, opbevaring og cookies, inden datoerne sættes i politikkerne. Se også [ejerens tjekliste](08-det-skal-ejeren-levere.md).
