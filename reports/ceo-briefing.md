# Briefing settimanale — 2026-12-21

## Le 3 cose più importanti questa settimana

1. **Entro domani, martedì 22/12, alle 9:41: chiudi la bozza in `reports/bozze/storia-in-attesa.md`. Aspetta da 28 giorni** (dal 23/11). Se sei d'accordo, basta rispondere alla routine "Storia personale": **"ok al Reel 2, no al Reel 1"**. Il Reel 2, "La mia giornata tipo? Essere migliore di ieri", è adatto a Capodanno. Il Reel 1 racconta la stessa storia dell'articolo del 30/11. Finché la bozza è aperta, la routine non scrive altro.
2. **Entro domenica 27/12: manda un vocale di due minuti su una cosa di lavoro su cui hai cambiato idea nel 2026.** Da lì nascono un articolo, un post e la newsletter del 29–30/12. Sostituisce le "3 cose più importanti del 2026", che ti chiedevo dal 30/11.
3. **Entro lunedì 28/12: aggiorna l'articolo `ai-imprese-campania-dati-da-dove-partire`.** Dice ancora "circa un'impresa su dieci", ma sono dati 2025. I nuovi dati Istat (15/12) dicono **Italia 29,5%, Sud e Isole 23,3%**, solo imprese con almeno 10 addetti ([Statreport](https://www.istat.it/wp-content/uploads/2026/12/Statreport_ICT2026.pdf)). Il 22,5% per la Campania viene da Days to Connect: controllalo nelle tavole Istat prima di scriverlo. Correggi anche il riassunto in `app/blog/page.tsx`, riga 52.

## Stato del sito

✅ **Nessun errore nell'ultimo controllo, del 14/12 alle 22:42 (ora di Roma).** Ha meno di 8 giorni, quindi vale ancora.
- Le 6 pagine chiave rispondono tutte 200. La più lenta è `/sitemap.xml` con 221 ms: niente di lento.
- Sitemap: 46 URL controllati, 0 in errore.
- L'articolo `servizio-clienti-ai-piccole-imprese-caserta-napoli` (18/12) è uscito dopo il controllo. Il build Cloudflare è riuscito, ma la pagina non è ancora stata verificata.
- ⏳ La run di oggi non c'è ancora. La Action parte sempre in ritardo: il 14/12 è partita alle 22:42 invece che alle 05:50. Se domattina manca il commit "Stato del sito - 2026-12-21", lanciala a mano da [Actions](https://github.com/antonioandreozzi/antonio-andreozzi-digital/actions).
- Il curl da qui restituisce 000 perché la rete di questo ambiente è bloccata. Non è un problema del sito.

## Contenuti personali

- **Bozza in attesa: sì, da 28 giorni.** Contiene due reel umani, dai semi 3 e 4.
- **Semi liberi: nel file 2 umani e 0 di lavoro.** Di fatto resta solo il seme 4: il seme 3 è già l'articolo del 30/11, ma risulta ancora `"used": false`. ⚠️ Siamo sotto la soglia di 3 semi e a zero per il lavoro. Nessun seme nuovo dal 23/11.
- **Pubblicati negli ultimi 7 giorni: 0 su 2.** Gli articoli del 14/12 e del 18/12 non sono personali.
- **Routine Mar/Ven:** nessun commit e nessuna pubblicazione in settimana. Non è un guasto: venerdì 18/12 è partita, ma con una bozza aperta può solo ricordartela.
- `reports/creator-articles-report.md` è fermo al 17/11. Le sezioni sui big negli altri report ci sono tutte.

**3 domande per nuove storie** (dalla mappa, puoi rispondere anche a voce e in disordine):
1. Cosa hai smesso di fare?
2. Come è nata la Diagnosi?
3. Quando hai deciso di fare questo lavoro, e cosa facevi prima?

## Titoli della settimana

Sono solo titoli. Dove c'è [ ] va un dato vero tuo. Se un titolo non corrisponde a qualcosa di vero, scartalo.

**Umani**
1. La bugia più comoda che mi sono raccontato per [N] anni (reel)
2. La paura di sbagliare non si toglie. Si porta con sé (post)
3. Se in questi giorni ti senti solo anche a tavola con tutti, questo è per te (reel)
4. Il regalo di [persona] che non si poteva incartare (post, entro il 24/12)
5. Se ricominciassi da capo, questi [N] errori li rifarei (articolo)

**Lavoro**
6. Il posizionamento non è difficile. Te l'hanno spiegato male (reel)
7. Prometti meno nel preventivo: il brand si vede alla consegna (post)
8. I contenuti del 2027 ce li hai già: sono nel telefono della tua attività (carosello)
9. Siete in [N] in bottega e le statistiche sull'AI non vi contano. Da dove partire lo stesso (articolo)
10. Un chatbot che sa dire "non lo so" vale più di uno che risponde a tutto (reel)

## Dal Content Strategy Agent

Entro domani gira il reel "Una vetrina di Google si è spenta. A Natale.": dal 16/12 gli annunci Shopping non si vedono più in Italia. Non dire che li ha bloccati un giudice, perché non è confermato. Entro mercoledì 23/12 aggiorna gli orari delle feste su Google, WhatsApp, sito e bio.

## Dal Competitor Research Agent

La minaccia è **cosimo.dev** (Agropoli): presidia "bot whatsapp negozio Caserta" e pubblica i prezzi, da 1.200 € più IVA. Rispondi aggiungendo al tuo articolo sul chatbot WhatsApp una sezione su cosa fa cambiare il prezzo. Non promettere i 60 milioni per l'AI nelle PMI: sono in un emendamento alla manovra, non ancora approvato nelle fonti lette.

## Dati che non riesco a vedere

Incollali in risposta a questa run:
- prenotazioni di Diagnosi, Progetto e Sistema della settimana;
- traffico GA4 (sessioni e 5 pagine più viste);
- Search Console (click e query principali), confrontando prima del 02/12 e dopo il 18/12: in mezzo c'è stato un aggiornamento di Google;
- iscritti alla newsletter (totale e nuovi);
- contenuti personali pubblicati sui tuoi social e non registrati nel repository, con views e reazioni.

## Una domanda per Antonio

Qual è una cosa sul tuo lavoro (clienti, prezzi, AI, video) che a gennaio 2026 davi per certa e oggi no, e cosa è successo in mezzo?
