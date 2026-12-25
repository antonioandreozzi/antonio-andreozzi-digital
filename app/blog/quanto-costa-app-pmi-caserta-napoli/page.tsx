import type { Metadata } from 'next'
import Footer from '@/components/layout/Footer'

export const metadata: Metadata = {
  title: 'Quanto costa un\'app per una PMI: prezzi e costi nascosti',
  description: 'Quanto costa un\'app per una PMI? Perché i prezzi vanno da 800 a 48.000 euro, i costi di manutenzione e le domande da farsi prima del preventivo.',
  keywords: ['quanto costa un\'app', 'costo sviluppo app', 'prezzo app PMI', 'costo manutenzione app', 'app piccole imprese Campania', 'sviluppo app Napoli Caserta', 'web app PMI'],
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
                App &amp; Digital
              </span>
            </div>
            <h1 className="font-display" style={{ fontSize: 'clamp(2rem, 5vw, 3.8rem)', fontWeight: 300, lineHeight: 1.1, color: 'var(--text-primary)', marginBottom: '1.5rem' }}>
              Quanto costa davvero un&apos;app per la tua impresa (e come non buttare i soldi)
            </h1>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontFamily: 'var(--font-inter)', letterSpacing: '0.06em' }}>
              25 Dicembre 2026 · 9 min di lettura
            </p>
          </div>
        </section>

        <section style={{ background: 'var(--bg-surface)', padding: 'clamp(60px, 8vw, 100px) 0' }}>
          <div className="container-site article-prose" style={{ maxWidth: '760px' }}>
            <p>
              Ottocento euro. Oppure quarantottomila. Sono gli estremi che ho trovato cercando quanto costa un&apos;app semplice, su due guide italiane aggiornate al 2026. Non per due prodotti diversi: per la stessa categoria, «app semplice». Una delle due parte da 800 euro, l&apos;altra arriva fino a 48.000. In mezzo c&apos;è una distanza che non si spiega con la bravura o l&apos;avidità di qualcuno. Si spiega con il fatto che le due guide non stanno parlando della stessa cosa.
            </p>
            <p>
              Se sei il titolare di una piccola impresa e ti stai chiedendo quanto costa un&apos;app per la tua attività, questa forbice è la prima cosa da capire. Non perché ti serva il numero giusto: il numero giusto non esiste finché non hai deciso cosa deve fare l&apos;app, per chi, e quante volte. Ti serve perché ti mostra dove si perdono i soldi. Quasi mai nello sviluppo in sé. Quasi sempre nelle decisioni non prese prima di chiedere il preventivo.
            </p>
            <p>
              In questo articolo provo a smontare il prezzo di un&apos;app nelle sue parti, come farei con un cliente seduto davanti a me. Cosa c&apos;è dentro un preventivo, cosa resta fuori, quali costi arrivano dopo, e quali domande farti per non comprare la cosa sbagliata a un prezzo onesto. Che è il modo più comune di sprecare un investimento.
            </p>
            <h2>Quanto costa un&apos;app: perché le cifre online non tornano</h2>
            <p>
              Partiamo dai numeri, con le loro fonti. Una guida di uno sviluppatore italiano, aggiornata al 2026, indica per un&apos;app semplice una fascia tra 800 e 2.500 euro, per una di media complessità tra 2.500 e 6.000, e per un&apos;app mobile nativa di media complessità tra 3.000 e 10.000 euro. Un&apos;altra guida, pubblicata da una software house, ragiona per ore di lavoro: un&apos;app semplice da 5 a 10 schermate richiederebbe tra 150 e 400 ore, che con tariffe tra 40 e 120 euro l&apos;ora fanno tra 6.000 e 48.000 euro. Per un&apos;app media si sale tra 16.000 e 120.000.
            </p>
            <p>
              Chi ha ragione? Probabilmente tutte e due, per il proprio cliente tipo. Guardando meglio, nella prima guida la categoria «app semplice» comprende anche cose come un catalogo o una pagina con un modulo di contatto: oggetti che molti chiamerebbero sito, non app. Nella seconda, «semplice» vuol dire un&apos;app vera, da pubblicare negli store, con un prodotto minimo ma completo. Stessa parola, due mondi.
            </p>
            <p>
              <strong>La parola «app» oggi copre tutto: dal sito che si apre bene sul telefono al software che gestisce prenotazioni, pagamenti e notifiche.</strong> Ed è per questo che, quando un imprenditore mi chiede quanto costa un&apos;app, la risposta onesta è un&apos;altra domanda. Quale app?
            </p>
            <blockquote>
              Un preventivo non è il prezzo di un&apos;app. È il prezzo di una serie di decisioni, alcune delle quali nessuno ti ha chiesto di prendere.
            </blockquote>
            <h2>Il preventivo è un riassunto di decisioni</h2>
            <p>
              Quando ricevi un preventivo per lo sviluppo di un&apos;app, stai leggendo il riassunto di scelte fatte da qualcun altro al posto tuo, a volte in buona fede, a volte no. Conviene conoscerle, perché ognuna sposta il costo in modo netto.
            </p>
            <h3>Nativa, multipiattaforma o web app</h3>
            <p>
              La prima scelta è tecnica, ma ha conseguenze economiche dirette. Un&apos;app nativa si costruisce separatamente per iPhone e per Android. Un&apos;app multipiattaforma si scrive una volta sola e gira su entrambi, con qualche compromesso. Una web app progressiva, di cui ho parlato nell&apos;articolo su <a href="/blog/sito-web-o-app-pmi-caserta-napoli/">sito web o app per una PMI</a>, è un sito che si comporta come un&apos;app: si aggiunge alla schermata del telefono, non passa dagli store, e per molte piccole imprese fa già tutto quello che serve. Passare da una all&apos;altra può cambiare il conto in modo sensibile, e non sempre la soluzione più costosa è quella che ti serve.
            </p>
            <h3>Le schermate e, soprattutto, le funzioni</h3>
            <p>
              Il numero di schermate è la misura più usata, ma inganna. Una schermata con un elenco di prodotti costa poco. Una schermata che permette di prenotare, pagare, ricevere una conferma e spostare l&apos;appuntamento costa molto di più, perché dietro c&apos;è logica, ci sono casi limite, ci sono errori da gestire. Ogni «e magari anche…» detto in riunione è una voce del preventivo.
            </p>
            <h3>Quello che non si vede: dati, gestione, integrazioni</h3>
            <p>
              Quasi ogni app vera ha bisogno di un posto dove salvare i dati, di un pannello da cui tu o i tuoi collaboratori aggiornate orari, prodotti e prezzi, e spesso di un collegamento con strumenti che già usi: il gestionale, il registratore di cassa, il calendario, il sistema di pagamento. È la parte che il cliente non vede e che il titolare tende a sottovalutare. È anche quella dove si nascondono le sorprese.
            </p>
            <h3>Il design, che non è decorazione</h3>
            <p>
              Infine c&apos;è il modo in cui l&apos;app si presenta e si usa. Qui il discorso si incrocia con il mio lavoro. Un&apos;app che non somiglia al tuo brand, che parla con parole diverse da quelle che usi in negozio, che ha un tono freddo quando tu sei caldo, costa come una fatta bene ma rende meno. Non è un dettaglio estetico. È il punto in cui la tecnologia diventa riconoscibile oppure no.
            </p>
            <h2>Il costo che non c&apos;è nel preventivo</h2>
            <p>
              Ecco la parte di cui si parla meno, e che secondo me pesa di più sulla decisione. Un&apos;app non si compra: si mantiene.
            </p>
            <p>
              La stessa software house citata prima stima la manutenzione tra il 25 e il 50 per cento del costo di sviluppo nel primo anno, e tra il 15 e il 20 per cento negli anni successivi. Sono stime di un&apos;azienda che vende sviluppo, quindi prendile come ordine di grandezza e non come legge. Ma l&apos;ordine di grandezza è chiaro: se un&apos;app ti costa 20.000 euro, è ragionevole mettere in conto alcune migliaia di euro ogni anno solo per tenerla in vita.
            </p>
            <p>
              Tenerla in vita vuol dire cose molto concrete. Apple e Google aggiornano i loro sistemi operativi ogni anno, e un&apos;app che non viene aggiornata prima o poi smette di funzionare bene, o sparisce dagli store. Ci sono server da pagare, bug da correggere, piccole modifiche che chiederai perché nel frattempo la tua attività è cambiata.
            </p>
            <p>
              Poi ci sono i costi degli store, più piccoli ma ricorrenti. Per pubblicare su App Store serve l&apos;iscrizione all&apos;Apple Developer Program, che costa 99 dollari l&apos;anno, o l&apos;equivalente in valuta locale. Google Play chiede una quota di registrazione una tantum di 25 dollari. Non sono cifre che cambiano una decisione, ma ti dicono una cosa: l&apos;app ha un abbonamento, anche quando nessuno lo chiama così.
            </p>
            <h3>A chi appartiene, alla fine</h3>
            <p>
              C&apos;è un&apos;ultima voce che non ha un prezzo ma può costare più di tutte. A chi appartengono il codice, i dati dei clienti e gli account negli store? Se l&apos;account sviluppatore è intestato all&apos;agenzia e non a te, il giorno in cui smetti di lavorare con loro potresti scoprire che l&apos;app, con le sue recensioni e i suoi utenti, non è tua. Chiedilo per iscritto, prima di firmare. Un fornitore serio risponde senza imbarazzo.
            </p>
            <h2>Quanto costa un&apos;app per una PMI di Caserta e Napoli: tre scenari</h2>
            <p>
              Proviamo a calare il discorso sulla realtà che conosco meglio, quella delle piccole imprese tra Caserta, Napoli e il resto della Campania. Sono scenari immaginari, costruiti per mostrare il ragionamento, non casi reali.
            </p>
            <p>
              <strong>Pensa a una pasticceria di Caserta</strong> che vuole un&apos;app per gli ordini delle torte. L&apos;idea è sensata: le torte si ordinano con anticipo, ci sono gusti, misure, scritte, date di ritiro. Ma quante volte all&apos;anno lo stesso cliente ordina una torta? Tre, forse quattro: compleanni, una ricorrenza, le feste. Nessuno scarica un&apos;app per usarla quattro volte l&apos;anno. Qui probabilmente basta un buon modulo d&apos;ordine sul sito o un canale WhatsApp gestito con metodo, e i soldi dell&apos;app si spendono meglio sulle fotografie, sui testi e sul modo in cui la pasticceria si racconta.
            </p>
            <p>
              <strong>Pensa a uno studio di fisioterapia nell&apos;area nord di Napoli</strong>, con pazienti che tornano due volte a settimana per mesi. Qui la frequenza c&apos;è, e c&apos;è un gesto ripetuto da semplificare: prenotare, spostare, ricevere un promemoria. Ma prima di commissionare un&apos;app da zero conviene guardare i software di prenotazione già esistenti per il settore, che spesso includono un&apos;app per i pazienti. Pagare un canone mensile per uno strumento pronto può costare molto meno, nel tempo, che sviluppare e mantenere un prodotto proprietario.
            </p>
            <p>
              <strong>Pensa a un negozio di abbigliamento del centro di Caserta</strong> che vuole una carta fedeltà digitale. Qui la web app può essere la scelta giusta: si apre da un link o da un QR code alla cassa, si salva sulla schermata del telefono, non richiede di passare dagli store. Costa meno, si aggiorna più facilmente, e risolve il problema vero, che non è avere un&apos;app ma dare ai clienti abituali un motivo per sentirsi riconosciuti.
            </p>
            <p>
              In nessuno dei tre casi la domanda decisiva è tecnica. È sempre la stessa: quanto spesso il tuo cliente avrebbe un motivo per aprirla? In un territorio dove molte relazioni commerciali passano ancora dalla voce, dal passaparola, da un messaggio su WhatsApp, un&apos;app che si mette in mezzo a quella relazione senza renderla più semplice è un costo, non un investimento.
            </p>
            <h2>Come non buttare i soldi: cosa decidere prima di chiedere un preventivo</h2>
            <p>
              Se stai mettendo l&apos;app nel <a href="/blog/budget-marketing-2027-pmi-caserta-napoli/">budget del 2027</a>, ti propongo un ordine diverso da quello abituale. Prima di contattare chiunque sviluppi app, rispondi per iscritto a quattro domande.
            </p>
            <p>
              La prima: <strong>cosa farà il cliente con l&apos;app che oggi non può fare, o fa con fatica?</strong> Se la risposta è «vedere i nostri prodotti» o «conoscerci meglio», ti serve un sito migliore, non un&apos;app.
            </p>
            <p>
              La seconda: <strong>quante volte al mese la aprirebbe?</strong> Sii severo. Pensa al tuo cliente più affezionato, non a quello ideale. Se la risposta è meno di una, l&apos;app rischia di diventare un&apos;icona dimenticata in fondo al telefono.
            </p>
            <p>
              La terza: <strong>chi la terrà viva?</strong> Un&apos;app con orari sbagliati, prodotti esauriti e promozioni scadute fa più danni di nessuna app. Qualcuno nella tua impresa deve avere il tempo e la voglia di aggiornarla, e questo tempo ha un costo anche se non compare in fattura.
            </p>
            <p>
              La quarta: <strong>quanto puoi spendere in tre anni, non al lancio?</strong> Somma sviluppo, manutenzione, store, server e il tempo interno. Se il totale ti spaventa, meglio scoprirlo adesso che al secondo anno, quando l&apos;app c&apos;è ma non hai più il budget per farla funzionare.
            </p>
            <p>
              Con queste risposte in mano, i preventivi diventano confrontabili. Puoi chiedere a due fornitori di quotare la stessa cosa, invece di ricevere due proposte che descrivono due app diverse con lo stesso nome. E puoi accorgerti, a volte, che la soluzione più economica è anche la più giusta: una web app ben fatta, uno strumento già esistente, o un lavoro sul brand che rende inutile la tecnologia che pensavi di dover comprare.
            </p>
            <h2>Quanto costa davvero un&apos;app lo decide chi sei</h2>
            <p>
              Torno alla forbice dell&apos;inizio, ottocento o quarantottomila euro. Non è il segno di un mercato impazzito. È il segno che la domanda «quanto costa un&apos;app?» arriva troppo presto. Viene prima di sapere cosa deve fare, per chi, con quale voce e per quanti anni.
            </p>
            <p>
              Le imprese che spendono bene in tecnologia non sono quelle che trovano il preventivo più basso. Sono quelle che arrivano dal fornitore sapendo già chi sono, cosa promettono ai clienti e quale gesto vogliono rendere più semplice. A quel punto l&apos;app smette di essere un acquisto d&apos;impulso e diventa un pezzo del sistema. Oppure si scopre che non serve, e anche quella è una risposta che vale dei soldi.
            </p>
            <p>
              Il costo di sviluppo di un&apos;app si negozia. Il costo di un&apos;app che nessuno apre, invece, si paga per intero.
            </p>

            <p style={{ marginTop: '3rem', paddingTop: '2rem', borderTop: '1px solid var(--border)', color: 'var(--text-muted)', fontSize: '0.9rem', fontFamily: 'var(--font-inter)', fontWeight: 300 }}>
              Se vuoi capire se alla tua impresa serve davvero un&apos;app, o se il problema sta prima della tecnologia, il punto di partenza è la{' '}
              <a href="/diagnosi" style={{ color: 'var(--accent)', textDecoration: 'none' }}>Diagnosi</a>
              .
            </p>
          </div>
        </section>

        <section style={{ background: 'var(--bg-void)', borderTop: '1px solid var(--border)', padding: 'clamp(60px, 8vw, 100px) 0' }}>
          <div className="container-site" style={{ maxWidth: '760px', textAlign: 'center' }}>
            <p className="font-display" style={{ fontSize: 'clamp(1.5rem, 3vw, 2.5rem)', fontWeight: 300, color: 'var(--text-primary)', marginBottom: '1.5rem' }}>
              Stai pensando a un&apos;app per la tua attività?
            </p>
            <p style={{ fontSize: '1rem', color: 'var(--text-muted)', fontFamily: 'var(--font-inter)', fontWeight: 300, maxWidth: '480px', margin: '0 auto 2rem' }}>
              Se hai un&apos;impresa a Caserta, Napoli o in Campania e vuoi capire quale strumento digitale ti serve davvero, scrivimi.
            </p>
            <a href="/lavora-con-me" className="cta-primary">Parliamo →</a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
