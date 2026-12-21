import type { Metadata } from 'next'
import Footer from '@/components/layout/Footer'

export const metadata: Metadata = {
  title: 'Aprire un e-commerce a Caserta e Napoli: da dove partire',
  description: 'Aprire un e-commerce a Caserta o Napoli: a chi vendere, il conto su un ordine, sito o marketplace, le regole 2026 e la lezione di Google Shopping.',
  keywords: ['aprire un e-commerce', 'e-commerce Caserta', 'e-commerce Napoli', 'vendere online PMI', 'creare e-commerce Campania', 'e-commerce piccole imprese', 'Google Shopping sospeso Italia'],
}

export default function ArticoloBlog() {
  return (
    <>
      <main id="main-content">
        <section style={{ paddingTop: 'clamp(120px, 14vw, 180px)', paddingBottom: 'clamp(40px, 6vw, 70px)', background: 'var(--bg-void)', borderBottom: '1px solid var(--border)' }}>
          <div className="container-site" style={{ maxWidth: '760px' }}>
            <div className="flex items-center gap-3 mb-6">
              <span style={{ display: 'block', width: '24px', height: '1px', background: 'var(--accent)' }} />
              <span style={{ fontSize: '0.65rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--accent)', fontWeight: 500, fontFamily: 'var(--font-inter)' }}>
                E-commerce
              </span>
            </div>
            <h1 className="font-display" style={{ fontSize: 'clamp(2rem, 5vw, 3.8rem)', fontWeight: 300, lineHeight: 1.1, color: 'var(--text-primary)', marginBottom: '1.5rem' }}>
              Come aprire un e-commerce a Caserta e Napoli che vende davvero (e non si limita a esistere)
            </h1>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontFamily: 'var(--font-inter)', letterSpacing: '0.06em' }}>
              21 Dicembre 2026 · 10 min di lettura
            </p>
          </div>
        </section>

        <section style={{ background: 'var(--bg-surface)', padding: 'clamp(60px, 8vw, 100px) 0' }}>
          <div className="container-site article-prose" style={{ maxWidth: '760px' }}>
            <p>
              Un negozio online è fatto di due pezzi: la stanza e la strada. La stanza è lo shop, con le foto, i prezzi, il carrello. La strada è il modo in cui le persone ci arrivano. Chi decide di aprire un e-commerce, a Caserta, a Napoli o altrove, di solito dedica quasi tutta l&apos;attenzione alla stanza: la piattaforma, il preventivo, i colori. Poi la inaugura e scopre che davanti non passa nessuno.
            </p>
            <p>
              Dal 16 dicembre abbiamo un esempio molto concreto di quanto conti la strada. Google ha sospeso in Italia gli annunci Shopping, quelle schede con foto e prezzo che comparivano in cima ai risultati quando cercavi un prodotto. In piena stagione dei regali, con circa due settimane di preavviso. Chi portava clienti al proprio shop soprattutto da lì ha trovato la via chiusa, e la sua stanza era perfetta come il giorno prima.
            </p>
            <p>
              In questo articolo parto da questo fatto per rispondere a una domanda pratica: come si apre un e-commerce che vende davvero, quando sei una piccola impresa e i soldi per sbagliare sono pochi. Procedo nell&apos;ordine in cui prenderei le decisioni. La piattaforma arriva quasi per ultima.
            </p>

            <h2>Cosa insegna lo stop di Google Shopping a chi deve ancora aprire</h2>
            <p>
              Prima i fatti, perché su questa notizia gira parecchia confusione. Secondo quanto riportano Engage e QuiFinanza, lo stop riguarda gli annunci Shopping a pagamento mostrati agli utenti italiani su Ricerca, Immagini e Lens. Restano attivi gli annunci di testo, le campagne su YouTube e Display e le schede prodotto gratuite. A Engage un portavoce di Google ha parlato di una risposta a un procedimento giudiziario. Non è noto chi lo abbia avviato, né se ci sia già stata una decisione di un giudice. Google definisce la sospensione temporanea e lavora a una nuova versione per l&apos;Europa, attesa a gennaio 2027, ma una data di ritorno per l&apos;Italia al momento non c&apos;è.
            </p>
            <p>
              Potrebbe risolversi tutto in poche settimane. La lezione resta: <strong>una strada che non è tua può chiudere senza chiederti il permesso.</strong> Vale per Google, per Instagram che cambia il modo di mostrare i post, per un marketplace che rivede commissioni e regole.
            </p>
            <p>
              Questo non significa evitarle. Una piccola impresa ha bisogno di strade già trafficate, soprattutto all&apos;inizio. Significa sapere, prima di aprire, quali sono in affitto e quali ti appartengono: chi ti cerca per nome, i clienti che hanno accettato di ricevere le tue email, chi ti ha già comprato in negozio e tornerebbe volentieri.
            </p>
            <blockquote>
              Se domani chiude il canale da cui arrivano i tuoi clienti, quanti di loro saprebbero ritrovarti da soli?
            </blockquote>

            <h2>Prima decisione: chi compra da te senza averti mai visto?</h2>
            <p>
              In negozio le persone entrano perché ci passano davanti, perché le ha mandate un&apos;amica, perché ti conoscono da vent&apos;anni. Online niente di tutto questo si trasferisce in automatico. Devi decidere a chi vendi, e per una piccola impresa le risposte sensate sono soprattutto due.
            </p>
            <h3>I clienti che hai già, ma lontani</h3>
            <p>
              C&apos;è chi ti ha conosciuto in vacanza, chi si è trasferito a Bologna per lavoro, chi abita a quaranta minuti e il sabato non ha voglia di mettersi in macchina. Queste persone non vanno convinte. Hanno solo bisogno di un modo comodo per comprare di nuovo. È il pubblico più facile da servire, e spesso il più trascurato, perché non sembra abbastanza ambizioso.
            </p>
            <h3>Gli sconosciuti che cercano una cosa precisa</h3>
            <p>
              Qui il lavoro è diverso. Uno sconosciuto ti confronta con chiunque, e se quello che vendi si trova identico altrove, vince chi costa meno o consegna prima. Difficilmente sarai tu. Con gli sconosciuti funziona ciò che ha un motivo per essere cercato: una lavorazione particolare, una misura difficile da trovare, una selezione fatta con criterio, una competenza che si vede.
            </p>
            <p>
              La scelta tra i due cambia tutto quello che viene dopo: i prodotti da mettere online, le parole da usare, il budget. Se parti dai clienti che hai già, un catalogo piccolo e una buona lista di contatti possono bastare per cominciare. Se punti agli sconosciuti, devi mettere in conto tempo e denaro per farti trovare. Tenere insieme tutti e due dal primo giorno, con le risorse di una piccola impresa, è il modo più comune per non servire bene nessuno.
            </p>

            <h2>Seconda decisione: il conto su un solo ordine</h2>
            <p>
              Prima di chiedere un preventivo per il sito, prendi un foglio e fai il conto su un ordine. Uno solo. È l&apos;esercizio meno affascinante di tutti, e può farti risparmiare più di qualsiasi altro.
            </p>
            <p>
              Faccio un esempio con numeri inventati, che servono solo a mostrare il ragionamento. Vendi un prodotto a 30 euro al netto dell&apos;IVA. Produrlo o acquistarlo ti costa 12. Scatola, imballo e corriere fanno 7. Il pagamento elettronico si prende circa 1 euro. Restano 10 euro. Se per portare quel cliente sul sito ne spendi 6 in pubblicità, te ne restano 4. Da quei 4 devono uscire il canone della piattaforma, i resi e il tempo di chi prepara il pacco.
            </p>
            <p>
              Adesso aggiungi il classico codice di benvenuto del 10%. Sono 3 euro in meno. Te ne resta uno.
            </p>
            <p>
              Con questo conto davanti, molte decisioni si prendono da sole. Capisci se ha più senso vendere il pezzo singolo o una confezione da tre. Capisci da quale importo puoi offrire la spedizione. Capisci soprattutto che <strong>il secondo ordine dello stesso cliente vale molto più del primo</strong>, perché quei 6 euro di pubblicità non li paghi di nuovo. È il motivo per cui un e-commerce ha bisogno di un&apos;identità che si ricordi: chi non si ricorda di te, lo devi ricomprare ogni volta.
            </p>
            <p>
              Se il conto non torna sulla carta, nessun sito lo farà tornare online. Meglio saperlo adesso, quando correggere costa una gomma e una matita.
            </p>

            <h2>Terza decisione: sito tuo, marketplace o tutti e due?</h2>
            <p>
              Nel report <em>Imprese e ICT</em> pubblicato il 15 dicembre, l&apos;Istat rileva che il 20,8% delle imprese italiane con almeno dieci addetti ha venduto online nel 2025. Il 13,3% lo ha fatto attraverso il proprio sito, l&apos;11,9% passando da piattaforme e marketplace. Le due strade sono quasi alla pari. Un&apos;avvertenza: la rilevazione non comprende le attività con meno di dieci addetti, quindi se sei in tre in bottega quel dato non parla di te.
            </p>
            <p>
              Il <strong>marketplace</strong> è un centro commerciale molto affollato. La gente c&apos;è già, ma il cliente ricorda il nome del centro commerciale e raramente il tuo. Paghi una commissione, segui le regole di un altro e il rapporto con chi compra passa quasi tutto da loro. È utile per capire se un prodotto interessa a chi non ti conosce.
            </p>
            <p>
              Il <strong>sito tuo</strong> è una bottega di proprietà in una via dove, all&apos;inizio, non passa nessuno. Costa più fatica farla conoscere, però quello che costruisci resta: i contatti, le recensioni, il modo in cui ti racconti, il nome che le persone cercano.
            </p>
            <p>
              Per una piccola impresa può avere senso usare entrambi con ruoli diversi: il marketplace per farsi scoprire con pochi articoli, il sito per il catalogo che ti rappresenta e per i clienti che tornano. L&apos;errore è affidare tutto alla prima strada perché è comoda, e accorgersi dopo tre anni di avere molti ordini e nessun cliente.
            </p>
            <h3>E la piattaforma? Shopify o WooCommerce?</h3>
            <p>
              È la domanda che di solito viene fatta per prima. Semplificando: Shopify è un servizio in abbonamento, paghi un canone e gran parte della manutenzione tecnica è compresa. WooCommerce è un&apos;estensione di WordPress, ti lascia più libertà, ma qualcuno deve occuparsi di hosting, aggiornamenti e sicurezza. Se nessuno in azienda ha voglia di pensarci, la prima è spesso la scelta più tranquilla. Se hai già un sito WordPress curato e una persona di fiducia che lo segue, la seconda ha senso.
            </p>
            <p>
              Sui costi, prendi con cautela le cifre che trovi in giro. Un&apos;agenzia italiana, per fare un esempio, indica online tra 3.000 e 5.000 euro per un progetto base, più le spese ogni anno e la promozione. Altri preventivi saranno molto diversi. La domanda utile da fare a chi te lo prepara è: quanto mi resta per far arrivare le persone, dopo aver pagato il sito? Se la risposta è zero, stai comprando una stanza senza strada.
            </p>

            <h2>Le regole da conoscere prima di accettare il primo ordine</h2>
            <p>
              Questa è la parte che salta fuori sempre tardi, quindi la metto qui. Non sono un commercialista né un avvocato, e il tuo caso va verificato con chi lo è. Ma almeno queste tre cose devi averle sul tavolo.
            </p>
            <p>
              <strong>Le pratiche di avvio.</strong> Per vendere online in modo abituale servono in genere partita IVA, iscrizione al Registro delle imprese e una SCIA da presentare allo sportello SUAP del Comune. Se vendi alimenti ci sono requisiti ulteriori. Se hai già un negozio, o sei un artigiano che vende ciò che produce, gli adempimenti possono cambiare: chiedi al commercialista prima, non dopo.
            </p>
            <p>
              <strong>Il recesso.</strong> Chi compra a distanza da consumatore ha, salvo eccezioni, almeno 14 giorni per ripensarci. Dal 19 giugno 2026 c&apos;è una novità, l&apos;articolo 54-bis del Codice del consumo: chi vende online ai consumatori deve offrire sul sito una funzione di recesso ben visibile, con una conferma e una ricevuta per il cliente. Le guide che ho consultato indicano che vale anche per i piccoli venditori. Se ti propongono un e-commerce, chiedi se è già compresa.
            </p>
            <p>
              <strong>Le condizioni scritte bene.</strong> Spedizioni, tempi, resi, contatti. Sono obblighi, e sono anche brand. Una pagina dei resi scritta in modo chiaro, con il tono che useresti al banco, tranquillizza più di dieci promesse sulla qualità.
            </p>

            <h2>Aprire un e-commerce a Caserta e Napoli: il vantaggio di avere una porta vera</h2>
            <p>
              Chi nasce solo online deve costruirsi la fiducia da zero. Tante imprese della Campania partono da un&apos;altra posizione: hanno un indirizzo, un&apos;insegna, una faccia, clienti che le nominano a cena. Sarebbe un peccato aprire uno shop che nasconde tutto questo dietro foto da catalogo.
            </p>
            <p>
              Pensa a una torrefazione di Napoli. Potrebbe mettere online trenta miscele e combattere sul prezzo al chilo con la grande distribuzione. Oppure potrebbe partire da tre, pensate per chi è cresciuto qui e oggi vive a Torino o a Monaco, con una pagina che spiega come preparare la moka a chi ha dimenticato come faceva sua nonna. Il primo è un listino. Il secondo è un motivo per ordinare, e per riordinare quando il pacco finisce.
            </p>
            <p>
              Pensa a un laboratorio di San Leucio che lavora la seta, o a un negozio di abiti da cerimonia dell&apos;agro aversano. Per loro lo shop può anche non essere il luogo dell&apos;acquisto completo. Può servire a prenotare una prova, a ordinare un campione, a scegliere da casa e ritirare in sede. Anche questo è commercio elettronico, e toglie di mezzo una parte dei resi e delle spedizioni.
            </p>
            <p>
              Poi c&apos;è la strada che possiedi già, e passa dalla tua cassa. Ogni persona che compra in negozio può sapere che da domani potrà riordinare online. Basta dirglielo, con un biglietto nel sacchetto, e chiederle il permesso di scriverle. Un&apos;impresa di quartiere con qualche centinaio di clienti affezionati parte con un pubblico che uno shop nato ieri deve comprarsi un clic alla volta.
            </p>
            <p>
              Una cautela sola: la provenienza aiuta, da sola non basta. Ne ho scritto nell&apos;articolo su <a href="/blog/ecommerce-non-vende-brand-caserta-napoli/">perché un e-commerce non vende anche quando il sito funziona</a>, che ti consiglio soprattutto se lo shop ce l&apos;hai già.
            </p>

            <h2>Un percorso di novanta giorni, senza fretta</h2>
            <p>
              Gennaio è un buon mese per cominciare, perché le feste sono finite e hai ancora fresco in mente cosa ti hanno chiesto i clienti. Ecco come dividerei il tempo.
            </p>
            <p>
              <strong>Primo mese, sulla carta.</strong> Scrivi a chi vendi, in una frase. Fai il conto su un ordine per i cinque prodotti che hanno più senso online. Raccogli le domande che ti fanno al banco e su WhatsApp: saranno le tue schede prodotto. Senti il commercialista.
            </p>
            <p>
              <strong>Secondo mese, in piccolo.</strong> Vendi a distanza a una decina di clienti che ti conoscono già, anche solo prendendo l&apos;ordine al telefono, in regola con fatture e scontrini. Prepara i pacchi, spediscili, chiedi com&apos;è andata. Scoprirai quale scatola si rompe, quanto tempo ci vuole davvero, quale informazione mancava. Sono errori che costano poco con dieci persone e moltissimo con duecento.
            </p>
            <p>
              <strong>Terzo mese, online.</strong> Adesso scegli la piattaforma, sapendo cosa ti serve. Apri con pochi prodotti raccontati bene, almeno due strade per arrivarci e una di queste tua. E decidi già ora chi risponderà ai messaggi, chi farà i pacchi e in quali giorni.
            </p>
            <p>
              Quest&apos;ultimo punto sembra un dettaglio, ed è spesso ciò che fa morire i progetti buoni. Un e-commerce è un secondo negozio: se nessuno ha le chiavi, resta chiuso anche con le luci accese. Per capire come si incastra con il resto della tua comunicazione, può esserti utile il ragionamento sul <a href="/blog/sistema-marketing-pmi-caserta-napoli/">sistema di marketing per una PMI</a>.
            </p>

            <h2>Esistere online costa poco. Essere scelti è un&apos;altra cosa</h2>
            <p>
              Oggi si può avere uno shop funzionante in un fine settimana. Proprio per questo averlo non dice più niente di te. Aprire un e-commerce a Caserta, a Napoli o in qualsiasi altra provincia ha senso quando sai chi deve arrivarci, da quale strada, quanto ti resta su ogni ordine e perché quella persona dovrebbe tornare.
            </p>
            <p>
              Lo stop di Google Shopping passerà, in un modo o nell&apos;altro. Arriverà un&apos;altra regola, un altro algoritmo, un&apos;altra strada chiusa per lavori. Chi avrà costruito solo la stanza ricomincerà da capo. Chi avrà costruito un nome che le persone cercano da sole cambierà percorso, e i suoi clienti con lui.
            </p>
            <p>
              Prima di chiedere quanto costa il sito, quindi, prova a rispondere a questo: se lo shop aprisse domani mattina, chi sarebbero le prime dieci persone a comprare? Se sai scriverne i nomi, sei più avanti di quanto pensi.
            </p>

            <p style={{ marginTop: '3rem', paddingTop: '2rem', borderTop: '1px solid var(--border)', color: 'var(--text-muted)', fontSize: '0.9rem', fontFamily: 'var(--font-inter)', fontWeight: 300 }}>
              Se vuoi capire se la tua impresa è pronta per vendere online, e da quale strada conviene partire, il punto di partenza è la{' '}
              <a href="/diagnosi" style={{ color: 'var(--accent)', textDecoration: 'none' }}>Diagnosi</a>
              .
            </p>
          </div>
        </section>

        <section style={{ background: 'var(--bg-void)', borderTop: '1px solid var(--border)', padding: 'clamp(60px, 8vw, 100px) 0' }}>
          <div className="container-site" style={{ maxWidth: '760px', textAlign: 'center' }}>
            <p className="font-display" style={{ fontSize: 'clamp(1.5rem, 3vw, 2.5rem)', fontWeight: 300, color: 'var(--text-primary)', marginBottom: '1.5rem' }}>
              Il tuo shop ha una stanza. Ha anche una strada?
            </p>
            <p style={{ fontSize: '1rem', color: 'var(--text-muted)', fontFamily: 'var(--font-inter)', fontWeight: 300, maxWidth: '480px', margin: '0 auto 2rem' }}>
              Se hai un&apos;impresa a Caserta, Napoli o in Campania e vuoi lavorare sul tuo e-commerce prima ancora di aprirlo, scrivimi.
            </p>
            <a href="/lavora-con-me" className="cta-primary">Parliamo →</a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
