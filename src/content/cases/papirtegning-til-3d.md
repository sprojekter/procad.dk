---
title: Fra papirtegning til 3D-model
metaDescription: Eksempel på case – en maskinfabrik fik en gammel papirtegning af en reservedel konverteret til 3D-model, arbejdstegning og STEP til CNC.
summary: En slidt reservedel skal fremstilles igen ud fra en gammel tegning med håndskrevne rettelser.
customer: Maskinfabrik
industry: Maskinfabrik
service: 3d-modellering
year: 2026
example: true
featured: true
order: 2
challenge: Tegningen var fra 1990'erne, delvist ulæselig og med håndskrevne rettelser. Ingen vidste, om rettelserne var blevet produceret. Underleverandøren skulle bruge en STEP-fil til CNC-fræsning.
solution: Jeg sammenholdt tegningen med mål fra en eksisterende del, afklarede de tvivlsomme mål med fabrikkens montør og modellerede delen i 3D. Derefter lavede jeg en ny arbejdstegning efter gældende ISO-standarder.
result: Maskinfabrikken kan sende STEP-filen til CNC-fræsning og bruge den opdaterede tegning ved næste genbestilling.
facts:
  - label: Leveret
    value: 3D-model (STEP), arbejdstegning (PDF/DWG)
  - label: Udgangspunkt
    value: Papirtegning + opmålt emne
before:
  src: /images/cases/flange-papir.svg
  alt: Papirtegning af en flange med håndskrevne rettelser
  spec: 4:3, 1600×1200 px, JPG – scanning eller foto af den gamle tegning
  motif: Den gamle tegning, gerne med synlige rettelser og slid
  prompt: "Photo of an old yellowed paper engineering drawing of a machined steel flange part, faded blueprint lines, handwritten pencil corrections and coffee stain, folded creases, lying on a desk, warm side light, realistic, documentary style"
after:
  src: /images/cases/flange-model.svg
  alt: 3D-visning af flangen med otte bolthuller
  spec: 4:3, 1600×1200 px, PNG – skærmbillede/render af 3D-modellen
  motif: Ren grå 3D-model af delen på hvid baggrund, evt. med snit
  prompt: "Clean studio render of a grey machined steel flange part with bolt holes and a keyway, isometric view, soft shadow on white background, subtle orange highlight edge, technical product visualization, high detail"
---
