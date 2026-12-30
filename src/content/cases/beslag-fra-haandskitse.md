---
title: Fra håndskitse til arbejdstegning og DXF
metaDescription: Eksempel på case – et smedeværksted fik en håndskitse af et bukket beslag omsat til arbejdstegning, udfoldning og laserklar DXF.
summary: En skitse på et stykke pap er udgangspunktet for 40 bukkede beslag i stål.
customer: Smedeværksted
industry: Smedeværksted
service: filklargoering
year: 2026
example: true
featured: true
order: 1
challenge: Værkstedet skulle levere 40 bukkede beslag i 3 mm stål, men havde kun en håndskitse med mål fra kunden. Laserleverandøren ville have DXF-filer, og der var ingen tegning at kontrollere emnerne efter.
solution: Jeg modellerede beslaget som pladedel med værkstedets egen bukkeradius og K-faktor, lavede en arbejdstegning med kritiske mål og tolerancer og leverede en ren DXF-udfoldning med lag til skæring og bukkelinjer.
result: Værkstedet får en fil til laserskæring, en udfoldning til kantpressen og en tegning med kontrolmål til de færdige beslag.
facts:
  - label: Leveret
    value: Arbejdstegning (PDF), udfoldning (DXF), 3D-model (STEP)
  - label: Materiale
    value: S235JR, t=3 mm
before:
  src: /images/cases/beslag-skitse.svg
  alt: Skitse af beslaget med de vigtigste mål
  spec: 4:3, 1600×1200 px, JPG – rigtigt foto af kundens skitse (med tilladelse)
  motif: Håndtegnet skitse med mål, fotograferet ovenfra på en værkstedsbænk
  prompt: "Top-down photo of a rough hand sketch of an L-shaped bent steel bracket with holes, drawn in blue ballpoint pen on a piece of brown cardboard, handwritten dimensions in millimetres, lying on a scratched steel workbench, a tape measure next to it, natural light, realistic, slightly worn look"
after:
  src: /images/cases/beslag-dxf.svg
  alt: Udfoldning med huller og stiplet bukkelinje
  spec: 4:3, 1600×1200 px, PNG – eksport af den færdige tegning (anonymisér kundedata)
  motif: Den færdige ProCAD-arbejdstegning med sidebillede, udfoldning og tegningshoved
  prompt: "Clean technical CAD drawing sheet of an L-shaped bent steel bracket with side view, flat pattern with dashed orange bend line, dimension arrows and a title block, black lines on white, precise and minimal, flat vector style, high resolution"
---


## Sådan forløb det

Skitsen kom ind om formiddagen. Efter et kort opkald om materiale, bukkeradius og hvilke huller der skulle passe til en eksisterende konstruktion, var prisen aftalt. Tegning og filer blev leveret næste morgen.
