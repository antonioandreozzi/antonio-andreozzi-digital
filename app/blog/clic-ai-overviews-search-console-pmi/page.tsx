import type { Metadata } from 'next'
import Footer from '@/components/layout/Footer'

export const metadata: Metadata = {
  title: 'Clic da AI Overviews in Search Console: guida per PMI',
  description: 'Dal 1° dicembre Search Console mostra i clic che ti portano AI Overviews e AI Mode. Dove trovarli, come leggerli e cosa dicono delle tue pagine.',
  keywords: ['clic da AI Overviews', 'Search Console AI Overviews', 'report IA generativa Search Console', 'AI Mode Search Console', 'traffico da AI PMI', 'SEO e intelligenza artificiale', 'Search Console PMI Caserta Napoli'],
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
                AI
              </span>
            </div>
            <h1 className="font-display" style={{ fontSize: 'clamp(2rem, 5vw, 3.8rem)', fontWeight: 300, lineHeight: 1.1, color: 'var(--text-primary)', marginBottom: '1.5rem' }}>
              Nessuno guarda questo numero in Search Console. Da dicembre dice quanti clic ti porta l&apos;AI di Google
            </h1>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontFamily: 'var(--font-inter)', letterSpacing: '0.06em' }}>
              28 Dicembre 2026 · 8 min di lettura
            </p>
          </div>
        </section>

        <section style={{ background: 'var(--bg-surface)', padding: 'clamp(60px, 8vw, 100px) 0' }}>
          <div className="container-site article-prose" style={{ maxWidth: '760px' }}>
            <p>
              Otto contro quindici. Nel 2025 il Pew Research Center, uno dei più autorevoli istituti di ricerca americani, ha osservato per un mese il comportamento di 900 adulti statunitensi su Google. Quando nella pagina compariva un riassunto generato dall&apos;intelligenza artificiale, le persone cliccavano su un risultato tradizionale nell&apos;8 per cento delle visite. Senza riassunto, nel 15 per cento. Sui link dentro il riassunto stesso cliccava circa una persona su cento.
            </p>
            <p>
              Per anni quella perdita è stata invisibile a chi ha un sito. Sapevi che qualcosa stava cambiando, ma non potevi vederlo nei tuoi dati. Dal 1° dicembre 2026 non è più così: Google ha aggiunto a Search Console i clic e il CTR che arrivano da AI Overviews e AI Mode. È un numero nuovo, sta in un report che quasi nessun titolare di piccola impresa apre, e secondo me dice una cosa più interessante di quanto sembri. Non solo quanto traffico ti porta l&apos;AI. Ma quanto vale una tua pagina dopo che l&apos;AI l&apos;ha già riassunta.
            </p>
            <p>
              In questo articolo ti spiego dove trovare i clic da AI Overviews in Search Console, come leggerli senza farti ingannare, e perché li considero il primo vero termometro di una domanda che ogni impresa dovrà farsi nei prossimi anni: cosa resta da scoprire su di te, quando la risposta breve l&apos;ha già data qualcun altro?
            </p>

            <h2>Cosa è cambiato in Search Console dal 1° dicembre</h2>
            <p>
              Partiamo dai fatti, con le loro date. A giugno 2026 Google ha introdotto in Search Console dei report dedicati alle funzioni di intelligenza artificiale generativa della ricerca, cioè AI Overviews, i riassunti che compaiono in cima ai risultati, e AI Mode, la modalità di ricerca conversazionale. All&apos;inizio quei report mostravano solo le impressioni: quante volte un link al tuo sito era comparso dentro una risposta dell&apos;AI.
            </p>
            <p>
              Il 1° dicembre, con un annuncio sul blog ufficiale Google Search Central, sono arrivati anche i clic e il CTR medio, cioè il rapporto tra clic e impressioni. I dati si possono suddividere per pagina, paese, dispositivo e data. Nello stesso annuncio Google ha presentato una scheda che raggruppa le ricerche simili che portano al tuo sito attraverso l&apos;AI, con una quota di impressioni mostrata per fasce di venti punti percentuali. Questa parte è in distribuzione graduale e non tutti la vedono ancora. Il 9 dicembre gli stessi dati sono stati resi disponibili anche attraverso l&apos;API di Search Console, per chi usa strumenti di analisi collegati.
            </p>
            <h3>I limiti da conoscere prima di leggerlo</h3>
            <p>
              Il report ha confini precisi, e conviene saperli prima di trarre conclusioni. AI Overviews e AI Mode sono conteggiati insieme, senza un dato separato per ciascuno. Non vedi le singole ricerche, ma solo gruppi di ricerche simili, per ragioni di privacy. Sono esclusi l&apos;app Gemini e gli esperimenti di Search Labs. E, come scrive la guida di Google, il report può non comparire affatto se il sito non ha ricevuto abbastanza impressioni nelle funzioni di AI generativa.
            </p>
            <p>
              Un ultimo dettaglio, utile se usi Google Analytics 4: il canale «AI Assistant», introdotto per il traffico da ChatGPT, Gemini e simili, non comprende AI Overviews e AI Mode. Quei clic, in Analytics, si confondono con la normale ricerca organica. È uno dei motivi per cui il report di Search Console è, per ora, il posto più pulito dove guardarli.
            </p>

            <h2>Il clic che sopravvive al riassunto</h2>
            <p>
              Qui il discorso smette di essere tecnico. Pensa a cosa succede quando qualcuno fa una domanda su Google e riceve una risposta dell&apos;intelligenza artificiale. Ha già letto una sintesi. Ha già avuto, in parte, quello che cercava. Se dopo clicca comunque sul tuo sito, non lo fa per curiosità generica. Lo fa perché la sintesi non gli è bastata.
            </p>
            <p>
              Già prima dell&apos;AI le ricerche senza clic erano tante: secondo uno studio di SparkToro, la società di ricerca fondata da Rand Fishkin, nel 2024 quasi sei ricerche su dieci su Google, negli Stati Uniti e in Europa, si chiudevano senza nessun clic. I riassunti dell&apos;AI spingono ancora di più in quella direzione. Il clic che resta, quindi, è un clic sopravvissuto. È passato attraverso un filtro che prima non c&apos;era.
            </p>
            <blockquote>
              Un clic dall&apos;AI non misura quanto sei visibile. Misura quanto vale la tua pagina dopo che è già stata riassunta.
            </blockquote>
            <p>
              È questa l&apos;idea che voglio proporti, e che chiamo il <strong>valore residuo di una pagina</strong>: ciò che resta da scoprire su di te dopo che l&apos;AI ha detto la sua. Una pagina che contiene solo informazioni generiche, quelle che si trovano ovunque, ha un valore residuo vicino allo zero: il riassunto la sostituisce completamente. Una pagina che contiene qualcosa che solo tu puoi offrire, un punto di vista, un prezzo vero, un metodo, un modo di prenotare, una storia, conserva un motivo per essere aperta.
            </p>
            <p>
              Il CTR delle tue pagine nel report sull&apos;AI generativa è, per la prima volta, una misura indiretta di quel valore residuo. Se una pagina compare spesso nelle risposte dell&apos;AI ma quasi nessuno ci clicca, l&apos;AI la sta usando come fonte e la sta rendendo superflua. Se invece una pagina ha poche impressioni ma un buon rapporto di clic, sta offrendo qualcosa che il riassunto non può dare.
            </p>

            <h2>Metriche di vanità e metriche che decidono</h2>
            <p>
              Eric Ries, l&apos;imprenditore americano autore di «The Lean Startup», ha reso popolare una distinzione che vale per ogni impresa: quella tra metriche di vanità e metriche azionabili. Le prime fanno sentire bene, crescono in modo rassicurante, ma non ti dicono cosa fare. Le seconde collegano un numero a una decisione.
            </p>
            <p>
              Le impressioni nelle risposte dell&apos;AI, prese da sole, rischiano di diventare la nuova metrica di vanità. «Siamo comparsi diecimila volte nelle AI Overviews» suona bene in una riunione. Ma comparire come fonte di una risposta che nessuno approfondisce è una visibilità che lavora per Google, non per te. I clic, letti pagina per pagina e confrontati con le impressioni, sono invece una metrica che decide: ti dicono quali pagine hanno un motivo di esistere anche nell&apos;era dei riassunti, e quali vanno ripensate.
            </p>
            <p>
              Ne avevo parlato in un altro modo nell&apos;articolo su <a href="/blog/farsi-citare-chatgpt-ai-mode-brand-caserta-napoli/">come farsi citare da ChatGPT e da AI Mode</a>: essere citati è il primo passo. Essere scelti dopo la citazione è il passo che porta clienti. Adesso, almeno per Google, quel secondo passo si può misurare.
            </p>

            <h2>Come leggere i clic da AI Overviews in Search Console in quindici minuti al mese</h2>
            <p>
              Non serve diventare analisti. Basta un piccolo rituale mensile, sempre uguale.
            </p>
            <p>
              <strong>Primo: verifica se il report c&apos;è.</strong> Entra in Search Console e cerca, tra i report sulle prestazioni, quello dedicato all&apos;intelligenza artificiale generativa. Se non compare, probabilmente il tuo sito non ha ancora abbastanza impressioni nelle risposte dell&apos;AI. Anche questa è un&apos;informazione: per ora l&apos;AI di Google non ti usa come fonte, e il lavoro da fare è prima di tutto di contenuto.
            </p>
            <p>
              <strong>Secondo: guarda la scheda delle pagine.</strong> Ordina le pagine per impressioni e affianca i clic. Cerca due tipi di pagine: quelle molto viste e poco cliccate, e quelle poco viste ma con un buon rapporto di clic. Le prime sono pagine che l&apos;AI usa e rende superflue. Le seconde sono pagine con valore residuo alto, da cui imparare.
            </p>
            <p>
              <strong>Terzo: per ogni pagina molto vista e poco cliccata, fatti una domanda sola.</strong> Cosa c&apos;è qui che un riassunto non può dare? Se la risposta è «niente», la pagina va arricchita con quello che solo tu sai: esperienza concreta, prezzi o fasce di prezzo, esempi, il modo in cui lavori, un passo successivo chiaro.
            </p>
            <p>
              <strong>Quarto: confronta nel tempo, non nel giorno.</strong> I dati più recenti possono essere provvisori, e le piccole imprese hanno numeri piccoli, che oscillano molto. Guarda l&apos;andamento su tre mesi, non il singolo picco.
            </p>
            <p>
              Se stai pensando di rifare il sito nei prossimi mesi, questo report va guardato prima, non dopo: è una delle prove da conservare di cui ho parlato nell&apos;articolo sugli <a href="/blog/rifare-sito-web-errori-pmi-caserta-napoli/">errori da evitare quando rifai il sito</a>.
            </p>

            <h2>Cosa significa per una PMI di Caserta, Napoli e della Campania</h2>
            <p>
              Per molte piccole imprese della nostra zona la prima scoperta sarà che il report non c&apos;è. È normale, e non è un dramma. Vuol dire che le risposte dell&apos;AI di Google, per le ricerche che contano per te, si costruiscono ancora con altre fonti. È un segnale utile, non una condanna.
            </p>
            <p>
              Per chi invece il report ce l&apos;ha, il ragionamento sul valore residuo diventa molto concreto. Pensa a uno studio dentistico di Caserta, scenario immaginario, con una pagina che spiega cos&apos;è un impianto. È esattamente il tipo di contenuto che l&apos;AI riassume bene: definizione, fasi, tempi medi. Probabilmente comparirà spesso come fonte e verrà cliccata poco. La stessa pagina, arricchita con come lavora quello studio, quanto dura la prima visita, da cosa dipende il costo e come si prenota, offre qualcosa che il riassunto non può dare. Chi clicca, a quel punto, è qualcuno che sta scegliendo.
            </p>
            <p>
              Oppure pensa a un B&amp;B nel centro storico di Napoli con una guida a «cosa vedere in un giorno». L&apos;AI ha già mille fonti per rispondere a quella domanda. Il valore residuo di quella pagina sta tutto in ciò che solo chi vive lì può raccontare: il percorso che consiglia davvero ai suoi ospiti, l&apos;orario in cui un posto è meno affollato, il bar dove fa colazione lui. È il genere di informazione locale e personale che un riassunto non sostituisce.
            </p>
            <p>
              In un territorio dove la fiducia passa ancora molto dalle persone, questa è una buona notizia. Il valore residuo è fatto proprio di ciò che le piccole imprese hanno e le grandi no: conoscenza locale, voce riconoscibile, esperienza diretta.
            </p>

            <h2>Il numero che nessuno guarda è una domanda su chi sei</h2>
            <p>
              I clic da AI Overviews in Search Console sono un dato tecnico, con limiti precisi e numeri spesso piccoli. Ma dietro c&apos;è una domanda che riguarda il brand più che la SEO. Quando una macchina può riassumere in poche righe quello che dici, cosa resta di te che valga un clic?
            </p>
            <p>
              Le imprese che risponderanno bene non saranno quelle che producono più contenuti. Saranno quelle che mettono nelle loro pagine ciò che non si può riassumere senza perderlo: un punto di vista, una prova, un modo di lavorare, una voce. Il resto lo farà l&apos;AI, gratis e meglio.
            </p>
            <p>
              Apri quel report una volta al mese. Non per contare i clic. Per capire quali pagine parlano davvero di te.
            </p>

            <p style={{ marginTop: '3rem', paddingTop: '2rem', borderTop: '1px solid var(--border)', color: 'var(--text-muted)', fontSize: '0.9rem', fontFamily: 'var(--font-inter)', fontWeight: 300 }}>
              Se vuoi capire cosa rende le tue pagine insostituibili, anche quando l&apos;AI le ha già riassunte, il punto di partenza è la{' '}
              <a href="/diagnosi" style={{ color: 'var(--accent)', textDecoration: 'none' }}>Diagnosi</a>
              .
            </p>
          </div>
        </section>

        <section style={{ background: 'var(--bg-void)', borderTop: '1px solid var(--border)', padding: 'clamp(60px, 8vw, 100px) 0' }}>
          <div className="container-site" style={{ maxWidth: '760px', textAlign: 'center' }}>
            <p className="font-display" style={{ fontSize: 'clamp(1.5rem, 3vw, 2.5rem)', fontWeight: 300, color: 'var(--text-primary)', marginBottom: '1.5rem' }}>
              Le tue pagine valgono un clic anche dopo il riassunto dell&apos;AI?
            </p>
            <p style={{ fontSize: '1rem', color: 'var(--text-muted)', fontFamily: 'var(--font-inter)', fontWeight: 300, maxWidth: '480px', margin: '0 auto 2rem' }}>
              Se hai un&apos;impresa a Caserta, Napoli o in Campania e vuoi lavorare su contenuti che l&apos;AI non può sostituire, scrivimi.
            </p>
            <a href="/lavora-con-me" className="cta-primary">Parliamo →</a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
