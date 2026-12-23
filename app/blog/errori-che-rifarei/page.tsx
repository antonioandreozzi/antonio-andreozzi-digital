import type { Metadata } from 'next'
import Footer from '@/components/layout/Footer'

export const metadata: Metadata = {
  title: 'Se ricominciassi da capo, questi 3 errori li rifarei',
  description: 'Lanciare i primi progetti, fermarmi dopo il fallimento, paragonarmi agli altri: tre errori che rifarei, e perché alcuni sbagli sono una retta.',
  keywords: ['errori che rifarei', 'se ricominciassi da capo', 'imparare dagli errori', 'fallimento imprenditore', 'paragonarsi agli altri', 'crescita personale imprenditore', 'raccontare gli errori brand'],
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
              Se ricominciassi da capo, questi 3 errori li rifarei
            </h1>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontFamily: 'var(--font-inter)', letterSpacing: '0.06em' }}>
              23 Dicembre 2026 · 5 min di lettura
            </p>
          </div>
        </section>

        <section style={{ background: 'var(--bg-surface)', padding: 'clamp(60px, 8vw, 100px) 0' }}>
          <div className="container-site article-prose" style={{ maxWidth: '760px' }}>
            <p>
              Se ricominciassi da capo, rifarei tre errori. Non tutti. Tre.
            </p>
            <p>
              Esistono errori che si pagano come una multa: soldi persi, tempo perso, e alla fine non resta niente, solo il fastidio. E ne esistono altri che si pagano come una retta. Costano lo stesso, a volte di più, ma alla fine qualcosa ti resta in mano: un modo diverso di guardare, una porta che hai capito di non voler più aprire, una strada che prima non vedevi.
            </p>
            <p>
              Per molto tempo mi sono sembrati tutti multe. Oggi, guardandoli da lontano, ne riconosco almeno tre che erano rette. Te li racconto non per farti credere che sbagliare sia bello, perché non lo è. Ma perché credo che il modo in cui leggi i tuoi errori decida molto di quello che farai dopo.
            </p>

            <h2>Primo errore: lanciare i miei primi progetti</h2>
            <p>
              Ci ho messo entusiasmo, idee, soldi e tanto tempo. Sono andati male, prima uno e poi l&apos;altro. Se guardo solo il conto, è difficile chiamarli in un altro modo che errori.
            </p>
            <p>
              Eppure li rifarei. Un&apos;idea, finché resta nella tua testa, ha sempre ragione. Non incontra clienti che non arrivano, fornitori che non rispettano i tempi, mercati che non hanno letto il tuo piano. In testa tutto torna. È solo quando la porti fuori che scopri cosa vale, e soprattutto cosa vale per te.
            </p>
            <p>
              Quei progetti mi hanno insegnato una cosa che nessun libro avrebbe potuto insegnarmi: cosa non volevo più fare. Detto così sembra poco. È moltissimo. La maggior parte delle persone passa la vita a cercare la propria strada guardando avanti. A me l&apos;hanno indicata i cartelli che ho trovato sbarrati.
            </p>
            <blockquote>
              A volte la direzione giusta non la trovi cercandola. La trovi esaurendo quelle sbagliate.
            </blockquote>

            <h2>Secondo errore: fermarmi dopo il fallimento</h2>
            <p>
              Dopo la chiusura del primo progetto mi sono fermato. Non per scelta. La sveglia suonava, la spegnevo, restavo a letto e rimandavo. Ne ho scritto per esteso in <a href="/blog/sentirsi-perso-nel-lavoro-imprenditore/">il periodo in cui non sapevo più cosa stavo facendo</a>. Allora lo vivevo come un fallimento sopra il fallimento: non solo avevo perso, ma non riuscivo nemmeno a rialzarmi.
            </p>
            <p>
              Oggi penso a quei mesi in un altro modo, e mi viene in mente una parola che nelle campagne si usa da secoli: maggese. È il campo lasciato a riposo per una stagione. A guardarlo da fuori sembra abbandonato, improduttivo, quasi una vergogna per chi lo possiede. In realtà sta facendo un lavoro che non si vede: si rigenera, per poter dare frutto di nuovo.
            </p>
            <p>
              Non voglio romanticizzare quel periodo. Non lo sapevo, mentre lo vivevo, e non era una scelta saggia: era uno stallo. Ma è proprio da lì che ho capito cosa non volevo più fare, ed è lì che sono tornato a Seneca e al <em>De brevitate vitae</em>, all&apos;idea che il tempo non ci manca, siamo noi a lasciarlo scivolare via. Da quello stallo sono ripartito con passi piccoli. Senza lo stallo, non so se avrei sentito il bisogno di quei passi.
            </p>
            <p>
              Lo rifarei. Con una sola cosa in più, se potessi: sapere già allora che fermarsi può far parte del lavoro.
            </p>

            <h2>Terzo errore: paragonarmi agli altri</h2>
            <p>
              C&apos;è stato un periodo in cui ogni traguardo degli altri diventava il metro per misurare il mio. Più misuravo, più mi sentivo indietro. L&apos;ho raccontato in <a href="/blog/sentirsi-indietro-rispetto-agli-altri/">se ti senti indietro rispetto agli altri, leggi questo</a>.
            </p>
            <p>
              Il confronto è un errore classico, uno di quelli che tutti ti dicono di evitare. Ed è vero: fa male, e misura con un metro che non hai scelto tu. Ma se lo guardi bene, il confronto è anche una mappa. Una mappa scritta in una lingua che non ti piace, che però indica con precisione cosa desideri e cosa temi.
            </p>
            <p>
              Per me quella mappa ha portato da una parte sola: verso il lavoro su me stesso. Le letture di filosofi e psicologi, Seneca e Viktor Frankl prima di tutti. E un&apos;abitudine che porto ancora con me: mettere un mattoncino al giorno, anno dopo anno, guardando la mia strada e non quella degli altri.
            </p>
            <p>
              Se non mi fossi sentito indietro, forse non avrei cercato niente. Avrei continuato a camminare senza chiedermi verso dove.
            </p>

            <h2>Cosa hanno in comune questi tre errori</h2>
            <p>
              Rileggendoli, mi accorgo che nessuno dei tre è stato un errore di calcolo. Non ho sbagliato un numero, una data, un preventivo. Sono stati errori di passaggio: momenti in cui ho dovuto attraversare qualcosa di scomodo per arrivare dall&apos;altra parte.
            </p>
            <p>
              Ed è forse questo il criterio per distinguere una multa da una retta. La multa nasce dalla distrazione: non c&apos;era niente da imparare, bastava fare attenzione. La retta nasce dall&apos;esposizione: ti sei messo in una situazione in cui potevi sbagliare, e hai sbagliato, e quello sbaglio ti ha cambiato.
            </p>
            <p>
              Gli errori che rifarei hanno tutti la stessa forma. Mi hanno costretto a uscire dalla teoria.
            </p>

            <h2>E per un&apos;impresa?</h2>
            <p>
              Vale lo stesso per i brand. Molte imprese, soprattutto qui al Sud, dove di un progetto andato male si parla a bassa voce, nascondono i propri errori come fossero difetti di fabbrica. Il sito racconta solo successi, i social solo traguardi. Ma i clienti non si fidano di chi sembra non aver mai sbagliato. Si fidano di chi sa spiegare cosa ha imparato.
            </p>
            <p>
              Un ristorante che racconta perché ha tolto un piatto dal menu, un artigiano che spiega perché ha smesso di usare un materiale, uno studio che dice con onestà quali lavori non accetta più e perché: sono tutti modi di trasformare un errore in identità. È una delle ragioni per cui penso che <a href="/blog/storytelling-pmi-caserta-napoli-come-raccontare-azienda/">la storia di come hai iniziato</a> valga più di qualsiasi promozione.
            </p>

            <h2>La domanda che ti lascio</h2>
            <p>
              Non ti chiedo quali errori eviteresti. È la domanda che si fanno tutti, e porta quasi sempre a una lista di rimpianti.
            </p>
            <p>
              Ti chiedo il contrario: quale errore rifaresti? Quale sbaglio, che a suo tempo ti è sembrato una multa, oggi riconosci come una retta pagata per diventare chi sei?
            </p>
            <p>
              Se trovi la risposta, hai trovato anche un pezzo della tua storia. E forse del tuo brand.
            </p>

            <p style={{ marginTop: '3rem', paddingTop: '2rem', borderTop: '1px solid var(--border)', color: 'var(--text-muted)', fontSize: '0.9rem', fontFamily: 'var(--font-inter)', fontWeight: 300 }}>
              Se vuoi capire quali errori del tuo brand possono diventare parte della sua identità, il punto di partenza è la{' '}
              <a href="/diagnosi" style={{ color: 'var(--accent)', textDecoration: 'none' }}>Diagnosi</a>
              .
            </p>
          </div>
        </section>

        <section style={{ background: 'var(--bg-void)', borderTop: '1px solid var(--border)', padding: 'clamp(60px, 8vw, 100px) 0' }}>
          <div className="container-site" style={{ maxWidth: '760px', textAlign: 'center' }}>
            <p className="font-display" style={{ fontSize: 'clamp(1.5rem, 3vw, 2.5rem)', fontWeight: 300, color: 'var(--text-primary)', marginBottom: '1.5rem' }}>
              Vuoi trasformare la tua storia, errori compresi, in un brand riconoscibile?
            </p>
            <p style={{ fontSize: '1rem', color: 'var(--text-muted)', fontFamily: 'var(--font-inter)', fontWeight: 300, maxWidth: '480px', margin: '0 auto 2rem' }}>
              Se hai un&apos;impresa a Caserta, Napoli o in Campania e vuoi lavorare sulla storia e l’identità del tuo brand, scrivimi.
            </p>
            <a href="/lavora-con-me" className="cta-primary">Parliamo →</a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
