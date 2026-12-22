import type { Metadata } from 'next'
import Footer from '@/components/layout/Footer'

export const metadata: Metadata = {
  title: 'Le lezioni del mio 2026: due cose che ho capito',
  description: 'Il bilancio del mio 2026 in due lezioni: perché scrivere ti costringe a capire cosa pensi, e perché le crepe dicono di te più delle vetrine.',
  keywords: ['lezioni del mio 2026', 'bilancio di fine anno', 'cosa ho imparato nel 2026', 'raccontare i fallimenti', 'scrivere per pensare', 'personal brand imprenditore', 'vulnerabilità e brand'],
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
                Personali
              </span>
            </div>
            <h1 className="font-display" style={{ fontSize: 'clamp(2rem, 5vw, 3.8rem)', fontWeight: 300, lineHeight: 1.1, color: 'var(--text-primary)', marginBottom: '1.5rem' }}>
              Le lezioni del mio 2026: due cose che nessuno mi aveva detto
            </h1>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontFamily: 'var(--font-inter)', letterSpacing: '0.06em' }}>
              22 Dicembre 2026 · 5 min di lettura
            </p>
          </div>
        </section>

        <section style={{ background: 'var(--bg-surface)', padding: 'clamp(60px, 8vw, 100px) 0' }}>
          <div className="container-site article-prose" style={{ maxWidth: '760px' }}>
            <p>
              Il 2026 mi ha insegnato due cose. Le ho capite tardi, come si capiscono quasi sempre le cose importanti: dopo averle fatte.
            </p>
            <p>
              A fine anno si fanno elenchi. Dieci lezioni, ventisei, trentasei: più è lungo, più sembra che l&apos;anno sia stato pieno. Io ho provato a fare il conto in un altro modo. Mi sono chiesto quali idee hanno cambiato davvero il modo in cui lavoro, non quali mi sono piaciute o quali ho sottolineato. Ne sono rimaste due.
            </p>
            <p>
              Non perché l&apos;anno sia stato povero. Una lezione, per meritarsi il nome, deve lasciare un segno nei gesti, non solo nei pensieri. Il resto sono appunti, e gli appunti si dimenticano in fretta.
            </p>

            <h2>Prima lezione: non sai cosa pensi finché non provi a scriverlo</h2>
            <p>
              Ad agosto ho aperto questo blog. Il primo articolo è uscito il 24 e parlava di cosa serve per <a href="/blog/consulente-brand-caserta-napoli/">costruire un brand che dura</a>. Da allora ne sono usciti più di trenta.
            </p>
            <p>
              Credevo che scrivere servisse a mettere in ordine quello che sapevo. Ho scoperto che serve a verificare se lo so.
            </p>
            <p>
              Una convinzione, finché resta in testa, somiglia a una casa vista dalla strada: la facciata è in ordine, le finestre sono al loro posto, sembra abitabile. Scrivere significa entrare. Aprire le stanze una per una. Accorgersi che in alcune manca il pavimento.
            </p>
            <p>
              Ci sono idee che ripetevo da anni, a voce, con sicurezza. Sulla pagina hanno chiesto una cosa che la conversazione non chiede quasi mai: il passo successivo. A voce puoi dire “il posizionamento conta” e chi ti ascolta annuisce, magari per cortesia. La pagina non annuisce. Ti guarda in silenzio e aspetta. Perché? Per chi? Cosa cambia lunedì mattina per chi ha un negozio a Caserta?
            </p>
            <p>
              La pagina è un interlocutore che non si lascia sedurre dal tono di voce.
            </p>
            <p>
              C&apos;è poi il tempo. Scrivere ogni settimana toglie il lusso di aspettare l&apos;ispirazione, che è spesso un modo elegante di rimandare. La scadenza ti obbliga a decidere cosa pensi oggi, con quello che sai oggi. È scomodo. Ed è proprio lì che ho capito che il pensiero non viene prima della scrittura, come un oggetto pronto da impacchettare. Il pensiero si forma scrivendo, come un sentiero che esiste solo perché qualcuno ci cammina.
            </p>
            <p>
              Questa lezione vale per chiunque abbia un&apos;impresa, anche per chi non scriverà mai una riga in pubblico. Prova a mettere su un foglio, in dieci righe, perché un cliente dovrebbe scegliere te e non un altro. Se ti blocchi, la scrittura non c&apos;entra. È che quella risposta non l&apos;hai ancora data a te stesso. Ne ho parlato a proposito di <a href="/blog/come-costruire-messaggio-brand-chiaro-napoli-caserta/">come costruire un messaggio di brand chiaro</a>: la chiarezza non è uno stile, è una conquista.
            </p>
            <blockquote>
              Quello che non riesci a scrivere in modo semplice, di solito non l&apos;hai ancora capito fino in fondo.
            </blockquote>

            <h2>Seconda lezione: le crepe dicono di te più delle vetrine</h2>
            <p>
              A novembre ho fatto una cosa che rimandavo da molto. Ho scritto di me. Del <a href="/blog/sentirsi-perso-nel-lavoro-imprenditore/">periodo dopo il mio primo progetto fallito</a>, quando la sveglia suonava e io restavo a letto a fissare il soffitto. Delle frasi che sentivo in casa da bambino. Della sensazione di essere indietro rispetto agli altri.
            </p>
            <p>
              Il mio mestiere ha a che fare con l&apos;immagine, e chi lavora con l&apos;immagine ha una tentazione precisa: mostrare solo la vetrina. I lavori riusciti, le frasi sicure, le superfici lisce. Per molto tempo ho pensato anch&apos;io che l&apos;autorevolezza fosse fatta così, senza segni.
            </p>
            <p>
              Poi ho capito una cosa quasi fisica. Su una superficie perfettamente liscia la mano scivola. Non c&apos;è niente a cui aggrapparsi. È nelle crepe che si fa presa.
            </p>
            <p>
              Qui al Sud, di un progetto chiuso si parla a bassa voce, al bar, cambiando argomento appena si può. Il fallimento diventa una specie di segreto di famiglia. Ma tacere una caduta non la cancella. La trasforma in un&apos;ombra che continua a decidere al posto tuo, ogni volta che c&apos;è da rischiare di nuovo.
            </p>
            <p>
              Raccontarla, però, non è confessarsi e non è esibirsi. C&apos;è una differenza sottile tra la vulnerabilità come spettacolo e la vulnerabilità come testimonianza. La prima chiede compassione, o vende la risalita come fosse un prodotto. La seconda dice soltanto: questo è il materiale di cui è fatto il mio modo di guardare le cose. Chi non ha mai sbagliato può darti istruzioni. Chi ha sbagliato, e l&apos;ha capito, può darti un criterio.
            </p>
            <p>
              Per un&apos;impresa vale lo stesso. Le persone non si fidano di chi sembra perfetto: si fidano di chi è riconoscibile. Ed è difficile riconoscere qualcuno che non ha mai mostrato un punto debole. È uno dei motivi per cui penso che <a href="/blog/storytelling-pmi-caserta-napoli-come-raccontare-azienda/">la storia di come hai iniziato</a> valga più di qualsiasi promozione, anche quando, anzi soprattutto quando, non è stata una storia lineare.
            </p>

            <h2>Il filo che lega le due lezioni</h2>
            <p>
              Rileggendole una accanto all&apos;altra, mi sono accorto che dicono la stessa cosa da due lati diversi.
            </p>
            <p>
              Scrivere ti toglie il nascondiglio della vaghezza. Raccontarti ti toglie quello della perfezione. In tutti e due i casi perdi un riparo e guadagni una forma. Diventi qualcuno di preciso, con dei contorni, e quindi qualcuno che si può scegliere o non scegliere.
            </p>
            <p>
              Credo sia questo, in fondo, il lavoro sul brand: non aggiungere strati, ma toglierli. Togliere le frasi che potrebbe dire chiunque, le pose prese in prestito, i silenzi che proteggono e intanto ti rendono invisibile. Quello che resta, quando hai tolto abbastanza, è un&apos;identità. Non è sempre comoda. Però è tua.
            </p>
            <blockquote>
              Un brand non nasce da ciò che aggiungi. Nasce da ciò che smetti di nascondere.
            </blockquote>

            <h2>Il tuo bilancio, in due domande</h2>
            <p>
              Non ti chiedo un elenco di propositi. Ti lascio due domande, le stesse che hanno prodotto queste due lezioni.
            </p>
            <p>
              La prima: quale idea sul tuo lavoro ripeti da anni senza averla mai scritta? Prova a scriverla per intero, con il perché e il per chi. Scoprirai se è una convinzione o un&apos;abitudine verbale.
            </p>
            <p>
              La seconda: quale caduta stai tenendo nascosta? Non ti chiedo di raccontarla in pubblico. Chiediti solo cosa smetterebbe di decidere per te se un giorno la guardassi in faccia.
            </p>
            <p>
              Non so ancora quali lezioni mi porterà il 2027. So come le riconoscerò: dal fatto che mi avranno costretto, ancora una volta, a uscire allo scoperto.
            </p>

            <p style={{ marginTop: '3rem', paddingTop: '2rem', borderTop: '1px solid var(--border)', color: 'var(--text-muted)', fontSize: '0.9rem', fontFamily: 'var(--font-inter)', fontWeight: 300 }}>
              Se vuoi fare il bilancio del tuo brand prima di entrare nel 2027, il punto di partenza è la{' '}
              <a href="/diagnosi" style={{ color: 'var(--accent)', textDecoration: 'none' }}>Diagnosi</a>
              .
            </p>
          </div>
        </section>

        <section style={{ background: 'var(--bg-void)', borderTop: '1px solid var(--border)', padding: 'clamp(60px, 8vw, 100px) 0' }}>
          <div className="container-site" style={{ maxWidth: '760px', textAlign: 'center' }}>
            <p className="font-display" style={{ fontSize: 'clamp(1.5rem, 3vw, 2.5rem)', fontWeight: 300, color: 'var(--text-primary)', marginBottom: '1.5rem' }}>
              Vuoi costruire un brand che smetta di nascondersi?
            </p>
            <p style={{ fontSize: '1rem', color: 'var(--text-muted)', fontFamily: 'var(--font-inter)', fontWeight: 300, maxWidth: '480px', margin: '0 auto 2rem' }}>
              Se hai un&apos;impresa a Caserta, Napoli o in Campania e vuoi lavorare sulla tua identità di brand, scrivimi.
            </p>
            <a href="/lavora-con-me" className="cta-primary">Parliamo →</a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
