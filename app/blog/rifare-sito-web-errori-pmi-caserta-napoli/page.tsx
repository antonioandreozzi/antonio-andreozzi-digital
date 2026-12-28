import type { Metadata } from 'next'
import Footer from '@/components/layout/Footer'

export const metadata: Metadata = {
  title: 'Rifare il sito web: 3 errori da evitare per una PMI',
  description: 'Rifare il sito web a gennaio? Tre errori che costano clienti e visite: partire dalla grafica, demolire invece di ristrutturare, progettarlo per te.',
  keywords: ['rifare il sito web', 'restyling sito web', 'nuovo sito aziendale', 'errori sito web PMI', 'redirect 301 nuovo sito', 'sito web piccole imprese', 'sito web Caserta Napoli'],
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
              3 errori da evitare se a gennaio rifai il sito della tua attività
            </h1>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontFamily: 'var(--font-inter)', letterSpacing: '0.06em' }}>
              28 Dicembre 2026 · 9 min di lettura
            </p>
          </div>
        </section>

        <section style={{ background: 'var(--bg-surface)', padding: 'clamp(60px, 8vw, 100px) 0' }}>
          <div className="container-site article-prose" style={{ maxWidth: '760px' }}>
            <p>
              A gennaio molti titolari decidono di rifare il sito web per lo stesso motivo per cui si iscrivono in palestra: l&apos;anno nuovo chiede un gesto visibile. E come in palestra, il gesto in sé conta poco. Conta quello che succede a febbraio, quando l&apos;entusiasmo è finito e il sito nuovo deve cominciare a lavorare.
            </p>
            <p>
              Il sito della tua attività è un dipendente strano. Parla con tutti i tuoi clienti, a qualsiasi ora, spesso prima di te. Eppure è l&apos;unico dipendente che quasi nessun imprenditore ha mai formato davvero. Gli si cambia la divisa ogni tanto, e lo si lascia parlare con le stesse parole di prima.
            </p>
            <p>
              Per questo articolo ho passato del tempo a leggere chi, negli Stati Uniti, studia da decenni come le persone usano i siti e come i siti vendono: ricercatori di usabilità, strateghi del contenuto, consulenti di marketing. Ho preso le loro idee migliori e le ho fatte passare dal filtro di quello che vedo nelle piccole imprese italiane. Ne sono uscite tre trappole in cui si cade quasi sempre quando si rifà un sito. Nessuna è tecnica. Tutte e tre costano clienti.
            </p>

            <h2>Errore 1: scegliere il sito nuovo guardando altri siti</h2>
            <p>
              Quasi tutti i progetti cominciano allo stesso modo. Il titolare mostra al web designer tre o quattro siti che gli piacciono, magari di aziende di un altro settore o di un altro paese. «Vorrei qualcosa così.» È un punto di partenza comprensibile e quasi sempre sbagliato, per una ragione semplice: un sito costruito guardando altri siti è un&apos;imitazione al quadrato. Copi la forma di qualcuno che, con buona probabilità, aveva già copiato la forma di qualcun altro.
            </p>
            <p>
              Jeffrey Zeldman, uno dei padri del web design moderno americano, l&apos;ha detto in due righe nel 2008: il contenuto precede il design, e il design in assenza di contenuto non è design, è decorazione. È una frase che chi fa siti cita spesso e applica poco. Perché la grafica si vede subito e si approva in una riunione. Le parole richiedono di sapere cosa vuoi dire, e questo è un lavoro più faticoso.
            </p>
            <h3>I dieci secondi che decidono tutto</h3>
            <p>
              Il punto non è estetico, è di tempo. Jakob Nielsen, il ricercatore che più di ogni altro ha misurato il comportamento delle persone sul web, ha osservato che gli utenti lasciano spesso una pagina entro 10-20 secondi, e che i primi dieci secondi sono quelli critici: se in quel tempo la pagina non comunica il suo valore, la persona se ne va. In dieci secondi nessuno apprezza un&apos;animazione. Legge un titolo, forse due righe, e decide.
            </p>
            <p>
              Donald Miller, il consulente americano che ha creato il metodo StoryBrand, ha trasformato questa idea in un test brutale che chiama «grunt test», il test del grugnito: un uomo delle caverne che guarda il tuo sito per pochi secondi deve riuscire a capire tre cose. Cosa offri. In che modo migliora la sua vita. Come fa ad averlo. Se la tua home page non supera il test del grugnito, nessuna palette di colori la salverà.
            </p>
            <p>
              <strong>Il rimedio è invertire l&apos;ordine: prima le parole, poi la forma.</strong> Prima di aprire qualsiasi programma di grafica, scrivi su un foglio le tre risposte di Miller con la tua voce, non con quella di un&apos;agenzia. Poi le domande che ti fanno i clienti, la tua promessa, il motivo per cui qualcuno dovrebbe scegliere te. Quando quel foglio è pronto, il web designer non deve più indovinare. Deve dare forma a qualcosa che esiste già. È lo stesso principio di cui ho scritto parlando di <a href="/blog/come-costruire-messaggio-brand-chiaro-napoli-caserta/">come costruire un messaggio di brand chiaro</a>: la chiarezza viene prima della bellezza, sempre.
            </p>

            <h2>Errore 2: demolire il sito vecchio invece di ristrutturarlo</h2>
            <p>
              Il secondo errore nasce da un sentimento più che da un ragionamento. Il sito vecchio non piace più, sembra datato, un po&apos; imbarazzante. E allora si butta tutto e si ricomincia da zero, come se fosse una pagina bianca.
            </p>
            <p>
              Il sito vecchio non è una pagina bianca. È un archivio di prove. Sa cose che tu non sai: quali pagine visitano davvero i tuoi clienti, con quali parole ti cercano su Google, da quali link arrivano le persone, quali indirizzi sono salvati nei preferiti o condivisi su WhatsApp da anni. Se colleghi il sito a Google Search Console, lo strumento gratuito di Google, puoi vedere le ricerche con cui la gente ti trova. Spesso scopri che i clienti ti descrivono con parole diverse dalle tue. È una delle informazioni più preziose che un&apos;impresa possa avere, e la si butta insieme al vecchio design.
            </p>
            <h3>Cosa dice Google quando cambi tutto</h3>
            <p>
              C&apos;è poi un rischio molto concreto. Quando un sito cambia struttura e indirizzi delle pagine, Google deve ricapirlo da capo. La stessa guida ufficiale di Google per i cambi di sito avverte che, con qualsiasi cambiamento significativo, il posizionamento può oscillare mentre il sito viene di nuovo esplorato e indicizzato, e che per un sito di medie dimensioni possono servire alcune settimane, o più, prima che i nuovi indirizzi compaiano. Raccomanda di mappare ogni vecchio indirizzo su quello nuovo e di usare reindirizzamenti permanenti, i cosiddetti redirect 301, mantenendoli in generale per almeno un anno.
            </p>
            <p>
              Detto in parole semplici: se il nuovo sito cambia gli indirizzi delle pagine e nessuno collega i vecchi ai nuovi, chi cerca la tua pagina «prezzi» o «menu» trova un errore. E Google, per un po&apos;, smette di mandarti persone che prima arrivavano da sole. Su Entrepreneur, il titolare di un&apos;agenzia di design di Chicago racconta l&apos;esempio di un restyling da 80.000 dollari dopo il quale il traffico organico è calato del 43 per cento in novanta giorni, anche per indirizzi cambiati senza reindirizzamenti. È un caso citato da chi vende progetti web, quindi va preso come avvertimento più che come statistica. Ma il meccanismo è reale, e colpisce ancora di più un piccolo sito, che ha poche pagine e non può permettersi di perderne nessuna.
            </p>
            <h3>Le persone non amano il cambiamento</h3>
            <p>
              Il Nielsen Norman Group, il centro di ricerca sull&apos;usabilità fondato da Nielsen, lo dice in modo netto in un articolo sui redesign: alle persone il cambiamento non piace, e i clienti resistono a un design nuovo anche quando è chiaramente migliore. Per questo consiglia di procedere per piccoli passi quando bastano, e di riservare il rifacimento totale ai casi in cui i dati lo giustificano: una tecnologia così vecchia da impedire le modifiche necessarie, una struttura ingarbugliata, risultati gravemente bassi.
            </p>
            <p>
              Noi italiani abbiamo una parola per questo approccio, e una tradizione intera: il restauro. La scuola italiana del restauro ragiona da decenni per intervento minimo, rispetto di ciò che è riconoscibile e possibilità di tornare indietro. Non si abbatte un palazzo perché l&apos;intonaco è scrostato. Si capisce cosa regge, cosa va consolidato e cosa si può rifare. È la stessa logica di cui ho scritto a proposito del <a href="/blog/rebranding-aziendale-pmi-caserta-napoli/">rebranding aziendale</a>: prima di cambiare, chiediti cosa i tuoi clienti riconoscono già.
            </p>
            <p>
              <strong>Il rimedio, prima di qualsiasi preventivo, è fare l&apos;inventario.</strong> Quali pagine portano visite, con quali ricerche ti trovano, quali indirizzi vanno mantenuti o reindirizzati. Chiedi per iscritto a chi farà il sito come gestirà i redirect. Se la risposta è vaga, la tua visibilità su Google dipende dalla fortuna.
            </p>

            <h2>Errore 3: progettarlo per chi lo paga, non per chi lo interroga</h2>
            <p>
              Il terzo errore è il più sottile, perché riguarda il punto di vista. Il titolare guarda il sito dalla scrivania, su uno schermo grande, con calma, sapendo già tutto della sua attività. Il cliente lo interroga dal marciapiede, dal telefono, con una domanda precisa e un minuto di pazienza.
            </p>
            <p>
              Interroga, non legge. È questa la differenza che cambia tutto. Un sito non viene sfogliato come una brochure: viene usato come uno sportello. La persona arriva con una domanda, spesso molto concreta, e se non trova la risposta va allo sportello accanto.
            </p>
            <h3>Il telefono non è un dettaglio</h3>
            <p>
              Anche Google ragiona così. Dal 5 luglio 2024 esplora e indicizza i siti usando solo la versione per smartphone del suo motore, e ha avvertito che un sito il cui contenuto non è accessibile da un dispositivo mobile non sarà più indicizzabile. Non basta quindi che il sito nuovo «si veda bene anche sul telefono». Va pensato prima di tutto per il telefono, e poi adattato allo schermo grande. Rivedere le bozze solo sul computer della scrivania vuol dire approvare un sito che quasi nessun cliente vedrà mai così.
            </p>
            <h3>Le domande che preferiresti evitare</h3>
            <p>
              Poi c&apos;è il contenuto. Marcus Sheridan, un imprenditore americano che ha costruito il suo metodo pubblicando online le risposte a ogni domanda dei clienti della sua azienda di piscine, ha osservato che cinque tipi di contenuto funzionano meglio di tutti gli altri. Li chiama i «Big 5»: costi e prezzi, problemi, confronti, recensioni, i migliori della categoria. Sono esattamente gli argomenti che i siti delle piccole imprese evitano. Il prezzo «dipende». I problemi non si nominano. I concorrenti non esistono.
            </p>
            <p>
              Ma il cliente quelle domande se le fa comunque. Se non trova la risposta da te, la cerca da qualcun altro, che a quel punto diventa la sua fonte di fiducia. Non serve pubblicare il listino completo, se il tuo lavoro non lo consente. Serve dire da cosa dipende il prezzo, quali sono le fasce, cosa conviene sapere prima di scegliere. <strong>Un sito che risponde alle domande scomode vale più di un sito bello che le schiva.</strong>
            </p>

            <h2>Rifare il sito web a Caserta, Napoli e in Campania: cosa ti chiedono davvero</h2>
            <p>
              Nelle province di Caserta e Napoli molte decisioni d&apos;acquisto passano ancora dal passaparola e da un messaggio su WhatsApp. Il sito, qui, ha spesso un compito preciso: confermare quello che qualcuno ha già sentito dire di te, e rendere facile il passo successivo.
            </p>
            <p>
              Pensa a un&apos;officina di Marcianise. Uno scenario immaginario, ma realistico. Chi arriva sul suo sito ha quasi sempre una di quattro domande: lavorate sulla mia auto? Più o meno quanto costa? Quando posso portarla? Come vi contatto subito? Se il sito nuovo apre con una grande foto di repertorio e una frase generica sulla «passione per i motori», ha speso il suo spazio migliore per non rispondere a nessuna delle quattro.
            </p>
            <p>
              Oppure pensa a un ristorante nel centro di Napoli. Chi lo cerca la sera vuole il menu leggibile dal telefono, non un PDF da scaricare, gli orari, il modo di prenotare e magari sapere se c&apos;è un tavolo all&apos;aperto. Tutto il resto, la storia della famiglia e la filosofia della cucina, conta moltissimo. Ma conta dopo, per chi è già interessato.
            </p>
            <p>
              E c&apos;è un dettaglio che qui fa spesso la differenza: la coerenza tra il sito e il profilo dell&apos;attività su Google. Orari, telefono, indirizzo, nome. Se il sito nuovo dice una cosa e il profilo Google un&apos;altra, il cliente non sa a chi credere. E di solito sceglie chi non lo fa dubitare.
            </p>

            <h2>Prima di rifare il sito, rifai le domande</h2>
            <p>
              I tre errori hanno una radice comune. Trattano il sito come un oggetto da rinnovare, mentre è una conversazione da migliorare. Si sceglie la forma prima delle parole, si butta l&apos;archivio prima di leggerlo, si progetta dalla scrivania invece che dal marciapiede.
            </p>
            <p>
              Se a gennaio decidi di rifare il sito web della tua attività, ti propongo un ordine diverso da quello abituale. Prima scrivi cosa vuoi dire e a chi. Poi leggi quello che il sito vecchio ti sta già raccontando. Poi immagina il tuo cliente con il telefono in mano e una domanda precisa. Solo a quel punto chiama chi lo disegnerà. Gli porterai qualcosa che vale più di qualsiasi sito di riferimento: un&apos;idea chiara di chi sei.
            </p>
            <p>
              Un sito nuovo si costruisce in qualche settimana. Un sito che lavora per te si costruisce prima, sul foglio, con le domande giuste.
            </p>

            <p style={{ marginTop: '3rem', paddingTop: '2rem', borderTop: '1px solid var(--border)', color: 'var(--text-muted)', fontSize: '0.9rem', fontFamily: 'var(--font-inter)', fontWeight: 300 }}>
              Se stai per rifare il sito e vuoi arrivare dal web designer con parole, priorità e messaggio già chiari, il punto di partenza è la{' '}
              <a href="/diagnosi" style={{ color: 'var(--accent)', textDecoration: 'none' }}>Diagnosi</a>
              .
            </p>
          </div>
        </section>

        <section style={{ background: 'var(--bg-void)', borderTop: '1px solid var(--border)', padding: 'clamp(60px, 8vw, 100px) 0' }}>
          <div className="container-site" style={{ maxWidth: '760px', textAlign: 'center' }}>
            <p className="font-display" style={{ fontSize: 'clamp(1.5rem, 3vw, 2.5rem)', fontWeight: 300, color: 'var(--text-primary)', marginBottom: '1.5rem' }}>
              Stai pensando di rifare il sito della tua attività?
            </p>
            <p style={{ fontSize: '1rem', color: 'var(--text-muted)', fontFamily: 'var(--font-inter)', fontWeight: 300, maxWidth: '480px', margin: '0 auto 2rem' }}>
              Se hai un&apos;impresa a Caserta, Napoli o in Campania e vuoi un sito che parli davvero con i tuoi clienti, scrivimi.
            </p>
            <a href="/lavora-con-me" className="cta-primary">Parliamo →</a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
