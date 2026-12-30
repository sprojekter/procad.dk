# 3. ProCADs designsystem

`src/styles/global.css` indeholder de fælles CSS-variabler. Redigér begge temaer dér. Siden følger systemet, indtil brugeren selv vælger et tema.

## Farver

| Variabel | Lyst | Mørkt | Brug |
|---|---|---|---|
| `--c-ink` | #131517 | #F4F4F5 | Overskrifter og primærknap |
| `--c-body` | #31363C | #D4D4D8 | Brødtekst |
| `--c-muted` | #545D65 | #AAB3BB | Hjælpetekst |
| `--c-paper` | #F6F7F8 | #101214 | Sidebaggrund |
| `--c-white` | #FFFFFF | #191C1F | Kort og formularer |
| `--c-hero` | #F7F8F9 | #121517 | Tegneflade |
| `--c-line` | #E1E4E6 | #2D3338 | Skillelinjer |
| `--c-field` | #82888E | #747E87 | Kant på felter |
| `--c-orange` | #FF7621 | #FF7621 | Tilbudsknap, målstreger og små markeringer |
| `--c-focus` | #AF4600 | #FF7621 | Tastaturfokus |

Brug mørk tekst (`--c-on-accent`) på orange knapper. Modellens tal står med tekstfarven for det aktuelle tema.

## Typografi og layout

Inter Variable bruges til overskrifter, navigation og brødtekst. JetBrains Mono bruges til målangivelser og tekniske detaljer. Begge skrifter hentes lokalt.

- Forsidens titel følger `--fs-display` med op til 78 px. Undersidernes titel følger `--fs-h1` med op til 60 px. Sektionsoverskrifter følger `--fs-h2`. Brødtekst er som udgangspunkt 17 px.
- `--wrap` er 84 rem. `--gutter` giver 18–64 px i siderne, og `--section-y` giver 44–84 px lodret ved 16 px grundstørrelse.
- Hjørner følger `--r-sm`, `--r-md`, `--r-lg` og `--r-xl` på 6, 9, 14 og 18 px.
- Under 64 rem ligger navigationen i en menu i toppen. Mobilbjælken nederst giver adgang til telefon og tilbud, når der er brug for genvejene.

## Interaktion

Beslaget kan vises som 3D-model, tegning og udfoldning. Visningsknapperne giver et alternativ til at trække med mus eller finger. Ved `prefers-reduced-motion` skifter modellen direkte mellem de valgte vinkler. Et lokalt billede med mål viser emnet, mens modellen indlæses, og hvis WebGL 2 eller JavaScript mangler.
