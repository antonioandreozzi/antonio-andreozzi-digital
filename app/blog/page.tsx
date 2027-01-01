import type { Metadata } from 'next'
import Footer from '@/components/layout/Footer'
import PageHeader from '@/components/shared/PageHeader'
import BlogGrid, { type BlogPost } from '@/components/shared/BlogGrid'

export const metadata: Metadata = {
  title: 'Blog',
  description:
    'Articoli su brand, marketing, intelligenza artificiale e comunicazione. Niente tattiche del mese — solo riflessioni utili per chi costruisce qualcosa di duraturo.',
}

const posts: BlogPost[] = [
  {
    date: '1 Gennaio 2027',
    tag: 'Voce',
    title: 'Nei vocali sei brillante, nei post sembri un altro: come trovare la propria voce da imprenditore',
    excerpt: 'Al telefono e nei vocali sei chiaro e diretto, poi scrivi un post e parli come un verbale. Perché succede e quattro passaggi per trovare la propria voce senza inventarti un personaggio.',
    slug: 'trovare-la-propria-voce-imprenditore-napoli-caserta',
  },
  {
    date: '28 Dicembre 2026',
    tag: 'Personali',
    title: 'Ci hanno cresciuti duri. Di quell’educazione, nel lavoro, non tengo niente',
    excerpt: '«Prima il dovere, poi il piacere» e «i soldi non crescono sugli alberi»: perché per chi fa impresa non sono buoni insegnamenti. Le quattro cose che ho lasciato andare, e cosa ho messo al loro posto.',
    slug: 'cresciuti-duri-educazione-lavoro',
  },
  {
    date: '28 Dicembre 2026',
    tag: 'AI',
    title: 'Assistente AI al telefono del ristorante: quello che nessuno ti dice prima di attivarlo',
    excerpt: 'Un assistente telefonico AI può salvare le prenotazioni del sabato sera, ma va progettato come un nuovo cameriere. Sei cose da sapere prima: dall’obbligo di dire che è un’AI ai casi limite come le allergie.',
    slug: 'assistente-telefonico-ai-ristorante-napoli-caserta',
  },
  {
    date: '28 Dicembre 2026',
    tag: 'AI',
    title: 'Nessuno guarda questo numero in Search Console. Da dicembre dice quanti clic ti porta l’AI di Google',
    excerpt: 'Dal 1° dicembre Search Console mostra i clic che arrivano da AI Overviews e AI Mode. Dove trovarli, come leggerli e perché misurano il valore residuo delle tue pagine: quello che resta dopo il riassunto dell’AI.',
    slug: 'clic-ai-overviews-search-console-pmi',
  },
  {
    date: '28 Dicembre 2026',
    tag: 'Brand',
    title: 'Prima del sito, dell’app e dell’e-commerce: costruisci l’identità',
    excerpt: 'Ogni strumento digitale è una catena di piccole decisioni, e quelle che non prendi tu le prende il template. Cos’è davvero l’identità digitale di un’impresa e le cinque decisioni da scrivere prima di qualsiasi preventivo.',
    slug: 'identita-digitale-impresa-caserta-napoli',
  },
  {
    date: '28 Dicembre 2026',
    tag: 'App & Digital',
    title: '3 errori da evitare se a gennaio rifai il sito della tua attività',
    excerpt: 'Il sito è l’unico dipendente che parla con tutti i tuoi clienti e che quasi nessuno ha mai formato. Tre errori da evitare quando lo rifai: partire dalla grafica, demolire invece di ristrutturare, progettarlo dalla scrivania invece che dal telefono del cliente.',
    slug: 'rifare-sito-web-errori-pmi-caserta-napoli',
  },
  {
    date: '28 Dicembre 2026',
    tag: 'Personali',
    title: '6 lezioni da 2 anni di lavoro da solo',
    excerpt: 'Un’azienda ti regala strutture che non noti finché non le perdi: un capo, dei testimoni, dei colleghi, un criterio. Lavorare da solo vuol dire ricostruirle una per una, dentro una persona sola.',
    slug: 'lezioni-lavorare-da-solo',
  },
  {
    date: '28 Dicembre 2026',
    tag: 'Brand',
    title: 'Rebranding aziendale: prima di cambiare il logo, chiediti cosa è cambiato davvero',
    excerpt: 'A gennaio viene voglia di rifare logo, colori e insegna, ma un marchio nuovo può cancellare anni di riconoscibilità. Quando il rebranding ha senso, quando è solo stanchezza del titolare e come farlo senza perdere i clienti che ti riconoscono.',
    slug: 'rebranding-aziendale-pmi-caserta-napoli',
  },
  {
    date: '25 Dicembre 2026',
    tag: 'App & Digital',
    title: 'Quanto costa davvero un’app per la tua impresa (e come non buttare i soldi)',
    excerpt: 'Per la stessa «app semplice» le guide italiane indicano cifre che vanno da 800 a 48.000 euro. Cosa c’è dentro un preventivo, i costi che arrivano dopo il lancio e le quattro domande da farsi prima di spendere.',
    slug: 'quanto-costa-app-pmi-caserta-napoli',
  },
  {
    date: '23 Dicembre 2026',
    tag: 'Personali',
    title: 'La cosa su cui ho cambiato idea nel 2026: non si scrive dopo aver capito',
    excerpt: 'A gennaio ero convinto che si dovesse scrivere solo dopo aver capito. A dicembre penso il contrario: il pensiero diventa chiaro mentre cerchi le parole, e vale anche per le decisioni di un’impresa.',
    slug: 'cambiato-idea-2026-scrivere-per-capire',
  },
  {
    date: '23 Dicembre 2026',
    tag: 'Personali',
    title: 'Se ricominciassi da capo, questi 3 errori li rifarei',
    excerpt: 'Ci sono errori che si pagano come una multa e altri che si pagano come una retta. Tre dei miei, dal primo progetto fallito al confronto con gli altri, li rifarei tutti.',
    slug: 'errori-che-rifarei',
  },
  {
    date: '22 Dicembre 2026',
    tag: 'Personali',
    title: 'Le lezioni del mio 2026: due cose che nessuno mi aveva detto',
    excerpt: 'A fine anno si fanno elenchi lunghi. Io ho tenuto solo le due lezioni che hanno cambiato davvero il modo in cui lavoro: scrivere per capire cosa penso, e smettere di nascondere le cadute.',
    slug: 'lezioni-del-mio-2026',
  },
  {
    date: '21 Dicembre 2026',
    tag: 'E-commerce',
    title: 'Come aprire un e-commerce a Caserta e Napoli che vende davvero (e non si limita a esistere)',
    excerpt: 'Dal 16 dicembre Google ha spento gli annunci Shopping in Italia, e chi viveva solo di quelli ha perso la strada. Le decisioni da prendere prima di aprire uno shop online: a chi vendi, quanto ti resta su un ordine, quali canali sono davvero tuoi.',
    slug: 'aprire-ecommerce-caserta-napoli',
  },
  {
    date: '18 Dicembre 2026',
    tag: 'Brand',
    title: 'Servizio clienti e AI nelle piccole imprese: il tuo vantaggio è che risponde una persona',
    excerpt: 'Nel 2026 l\'uso dell\'AI nelle imprese italiane è quasi raddoppiato, e intanto le grandi aziende pubblicizzano il fatto che al telefono risponde un essere umano. Dove l\'intelligenza artificiale aiuta il servizio clienti di una piccola impresa, dove deve restare una persona e come trasformarlo in una promessa di brand.',
    slug: 'servizio-clienti-ai-piccole-imprese-caserta-napoli',
  },
  {
    date: '14 Dicembre 2026',
    tag: 'Posizionamento',
    title: 'Budget marketing 2027: dove mettere i soldi se sei una PMI (e la riga che quasi nessuno scrive)',
    excerpt: 'Una PMI raramente sbaglia il budget di marketing perché spende troppo o troppo poco: lo sbaglia perché lo distribuisce su cose che non si parlano. Un metodo in quattro voci per il 2027, cosa togliere e la riga che decide se tutto il resto funzionerà.',
    slug: 'budget-marketing-2027-pmi-caserta-napoli',
  },
  {
    date: '11 Dicembre 2026',
    tag: 'Content Strategy',
    title: 'Come costruire un pubblico fedele partendo da zero (quando i follower non bastano più)',
    excerpt: 'Un post organico raggiunge ormai una piccola parte di chi ti segue: il follower è una possibilità, il pubblico fedele è una relazione. Un sistema in quattro mosse per passare dall\'uno all\'altro, partendo da quello che a Caserta e Napoli si sa già fare al bancone.',
    slug: 'costruire-pubblico-fedele-caserta-napoli',
  },
  {
    date: '7 Dicembre 2026',
    tag: 'Brand',
    title: 'Marketing natalizio per piccole imprese: a Natale non vince chi urla di più, vince chi ha un rituale',
    excerpt: 'Questo Natale il cliente ha meno margine e sceglie con più attenzione: taglia dove tutto è uguale e spende dove sente un legame. Perché un rituale di brand che si ripete ogni anno vale più di dieci offerte urlate.',
    slug: 'marketing-natalizio-piccole-imprese-caserta-napoli',
  },
  {
    date: '4 Dicembre 2026',
    tag: 'Posizionamento',
    title: 'Da freelancer a brand: il salto mentale che cambia tutto',
    excerpt: 'Il freelancer risponde alla domanda “cosa sai fare?”, il brand a un\'altra: “come vedi il problema che ho?”. I tre spostamenti per smettere di vendere ore, il passaparola di Napoli e Caserta visto da vicino e un lavoro di una mattina per preparare il listino del 2027.',
    slug: 'da-freelancer-a-brand-napoli-caserta',
  },
  {
    date: '1 Dicembre 2026',
    tag: 'AI',
    title: 'AI nelle imprese della Campania: cosa dicono i dati (e da dove partire)',
    excerpt: 'In Campania usa l\'intelligenza artificiale circa un\'impresa su dieci, ma il numero che conta è un altro: senza strumenti digitali di base la probabilità di usarla è del 4,8%, con tutti e cinque sale al 75,5%. Quattro fonti lette con calma e il primo passo concreto, quello noioso.',
    slug: 'ai-imprese-campania-dati-da-dove-partire',
  },
  {
    date: '30 Novembre 2026',
    tag: 'Personali',
    title: 'Se ti senti indietro rispetto agli altri, leggi questo',
    excerpt: 'C\'è stato un periodo in cui ogni traguardo degli altri diventava il metro per misurare il mio. Cosa ho capito sul confronto, cosa mi hanno insegnato Seneca e Frankl, e il modo di leggere che mi ha cambiato: diventare il personaggio, e portarlo con me per settimane.',
    slug: 'sentirsi-indietro-rispetto-agli-altri',
  },
  {
    date: '30 Novembre 2026',
    tag: 'Posizionamento',
    title: 'Sistema di marketing per PMI: come costruirne uno che lavora anche quando chiudi per le feste',
    excerpt: 'Avere strumenti nuovi, AI compresa, non significa avere un sistema: spesso vuol dire solo più cose da tenere accese a mano. I quattro pezzi che lavorano senza di te, cosa non va mai automatizzato e un piano di cinque giorni da fare prima del 2027.',
    slug: 'sistema-marketing-pmi-caserta-napoli',
  },
  {
    date: '27 Novembre 2026',
    tag: 'App & Digital',
    title: 'Sito web o app: cosa serve davvero alla tua impresa (e la domanda da farti prima di spendere un euro)',
    excerpt: 'Sito e app non sono due gradini della stessa scala: il primo serve a farsi trovare, il secondo a farsi usare da chi ti conosce già. Tre condizioni per capire se un\'app ha senso, la via di mezzo della web app e tre scenari tra Caserta e Napoli.',
    slug: 'sito-web-o-app-pmi-caserta-napoli',
  },
  {
    date: '23 Novembre 2026',
    tag: 'Personali',
    title: 'Le frasi che sentivo da bambino e che decidono ancora come lavoro',
    excerpt: '«I soldi non crescono sugli alberi» e «Trovati un posto fisso»: due frasi di casa che hanno accompagnato le mie scelte di lavoro. Come riconoscere i copioni dell\'infanzia e decidere quali tenere.',
    slug: 'frasi-infanzia-soldi-lavoro-imprenditore',
  },
  {
    date: '23 Novembre 2026',
    tag: 'Personali',
    title: 'Il periodo in cui non sapevo più cosa stavo facendo',
    excerpt: 'Dopo il mio primo progetto fallito, per qualche mese la mattina restavo a letto a rimandare. Cosa mi ha fatto ripartire, e perché oggi penso che fermarsi faccia parte del lavoro.',
    slug: 'sentirsi-perso-nel-lavoro-imprenditore',
  },
  {
    date: '23 Novembre 2026',
    tag: 'Content Strategy',
    title: 'Short video per aziende a Caserta e Napoli: come iniziare col telefono, partendo dalle domande che i clienti fanno sempre',
    excerpt: 'Il primo video di una PMI non è un balletto né una produzione da troupe: è la risposta alla domanda che senti dieci volte al giorno. Un metodo semplice per iniziare con gli short video a Caserta e Napoli, trattandoli come un pezzo del brand e non come un trend.',
    slug: 'short-video-aziende-caserta-napoli',
  },
  {
    date: '20 Novembre 2026',
    tag: 'Content Strategy',
    title: 'Piano editoriale mensile: come pianificare un mese di contenuti in 3 ore, senza diventare schiavo del calendario',
    excerpt: 'Quasi tutti i calendari editoriali muoiono alla seconda settimana perché partono dai post invece che dalle fondamenta. Un sistema in tre ore per costruire il piano del mese, pensato per PMI e professionisti di Napoli e Caserta.',
    slug: 'piano-editoriale-mensile-pmi-napoli-caserta',
  },
  {
    date: '16 Novembre 2026',
    tag: 'AI',
    title: 'Chatbot WhatsApp per ristoranti, studi e negozi a Napoli e Caserta: quali conversazioni automatizzare e quali no',
    excerpt: 'Un chatbot non è un risponditore automatico più sveglio: è la prima voce del tuo brand che molti clienti sentono. Quali conversazioni affidargli, quali lasciare sempre a una persona e cosa chiedere al fornitore prima di firmare.',
    slug: 'chatbot-whatsapp-ristoranti-studi-negozi-napoli-caserta',
  },
  {
    date: '16 Novembre 2026',
    tag: 'Voce',
    title: 'Copywriting per PMI: come scrivere testi che vendono senza sembrare un venditore',
    excerpt: 'I testi della maggior parte delle PMI non sono scritti male: sono scritti come quelli di tutti. Perché le formule persuasive non bastano e da quali materiali partire per parole che vendono togliendo dubbi, non aggiungendo pressione.',
    slug: 'copywriting-pmi-caserta-napoli-testi-che-vendono',
  },
  {
    date: '13 Novembre 2026',
    tag: 'Brand',
    title: 'Regali aziendali di Natale: quello che regali dice chi sei',
    excerpt: 'Un panettone con il logo non è un regalo, è una ricevuta. Quattro domande per scegliere regali e auguri di Natale coerenti con il tuo brand, e trasformare un gesto di fine anno in un sistema.',
    slug: 'regali-aziendali-natale-brand-caserta-napoli',
  },
  {
    date: '9 Novembre 2026',
    tag: 'Posizionamento',
    title: 'Diagnosi di brand: prima di decidere il budget del 2027, scopri cosa ti sta fermando',
    excerpt: 'Prima di firmare un altro preventivo, conviene sapere cosa stai curando. Cinque domande per capire se il blocco della tua impresa sta nel posizionamento, nel messaggio, nell\'offerta o nel sistema.',
    slug: 'diagnosi-brand-pmi-caserta-napoli',
  },
  {
    date: '6 Novembre 2026',
    tag: 'AI',
    title: 'Farsi citare da ChatGPT: quando il cliente chiede all\'AI, cosa sa dire di te?',
    excerpt: 'Farsi citare dalle risposte dell\'AI è già un prodotto in vendita, ma nessun trucco tecnico può descrivere al posto tuo un\'impresa che non ha scelto chi è. Cosa dicono i dati, cosa resta incerto e il sistema da costruire comunque.',
    slug: 'farsi-citare-chatgpt-ai-mode-brand-caserta-napoli',
  },
  {
    date: '2 Novembre 2026',
    tag: 'E-commerce',
    title: 'Il tuo e-commerce non vende. Forse il sito non c\'entra.',
    excerpt: 'Rifare il sito è la soluzione più ovvia e spesso la più costosa. Come distinguere un problema tecnico da un problema di brand, prima di spendere altri soldi.',
    slug: 'ecommerce-non-vende-brand-caserta-napoli',
  },
  {
    date: '30 Ottobre 2026',
    tag: 'Posizionamento',
    title: 'Black Friday per piccole imprese: perché lo sconto è una scelta di posizionamento',
    excerpt: 'Ogni sconto è una frase che il tuo brand pronuncia davanti a tutti. Tre posture e quattro domande per decidere il tuo Black Friday senza svendere quello che hai costruito.',
    slug: 'black-friday-piccole-imprese-caserta-napoli',
  },
  {
    date: '28 Ottobre 2026',
    tag: 'Brand',
    title: 'Come progettare un\'identità verbale — e perché serve davvero',
    excerpt: 'Il logo dura un decennio. Le parole che la tua azienda usa durano per sempre. Dizionario di brand, parole-firma, parole-veleno, tono di voce, sintassi: guida completa all\'identità verbale.',
    slug: 'identita-verbale-brand-come-progettarla',
  },
  {
    date: '22 Ottobre 2026',
    tag: 'Content Strategy',
    title: 'Ho smesso di pubblicare ogni giorno. I risultati sono migliorati.',
    excerpt: 'Pubblicare tanto non è la risposta. I dati del 2026 dimostrano che chi costruisce un brand duraturo pubblica meno — e con più intenzione. Il filtro che uso prima di ogni contenuto.',
    slug: 'cosa-pubblicare-social-qualita-vs-quantita-napoli-caserta',
  },
  {
    date: '20 Ottobre 2026',
    tag: 'Content Strategy',
    title: 'La storia di come hai iniziato vende più di qualsiasi promozione',
    excerpt: 'Le PMI di Caserta e Napoli hanno già le storie giuste. Il problema è che non le raccontano. Guida pratica allo storytelling per imprenditori campani.',
    slug: 'storytelling-pmi-caserta-napoli-come-raccontare-azienda',
  },
  {
    date: '6 Ottobre 2026',
    tag: 'Voce',
    title: 'Il tone of voice non è un documento, è un comportamento',
    excerpt: 'Il tone of voice aziendale non si definisce in un PDF e si dimentica. È un comportamento coerente che costruisce fiducia nel tempo. Guida per PMI a Caserta e Napoli.',
    slug: 'tone-of-voice-aziendale-napoli-caserta',
  },
  {
    date: '1 Ottobre 2026',
    tag: 'AI',
    title: 'AI e marketing locale: come usarla per trovare clienti nella tua provincia',
    excerpt: 'Come usare l\'AI per trovare clienti a Caserta, Napoli e in Campania. Cinque strumenti pratici per PMI e freelancer senza budget da multinazionale.',
    slug: 'ai-trovare-clienti-caserta-napoli',
  },
  {
    date: '28 Settembre 2026',
    tag: 'AI',
    title: 'Automazioni per freelancer: cosa delegare all\'AI e cosa no',
    excerpt: 'Guida pratica per freelancer e PMI a Napoli e Caserta: cosa delegare all\'AI, cosa tenere per sé, e il test in 3 domande per decidere.',
    slug: 'automazioni-ai-freelancer-napoli-caserta',
  },
  {
    date: '24 Settembre 2026',
    tag: 'AI',
    title: 'Come creare contenuti con l\'AI senza sembrare un robot',
    excerpt: 'Come usare l\'AI per creare contenuti autentici senza perdere la tua voce. Metodi pratici per PMI e freelancer a Napoli e Caserta.',
    slug: 'creare-contenuti-ai-senza-sembrare-robot',
  },
  {
    date: '21 Settembre 2026',
    tag: 'AI',
    title: 'Intelligenza artificiale nel marketing: come la uso senza perdere la voce',
    excerpt: "Come uso l'AI nel marketing quotidiano a Napoli e Caserta senza diventare generico. Metodi concreti per PMI e professionisti campani.",
    slug: 'intelligenza-artificiale-marketing-napoli-voce-autentica',
  },
  {
    date: '17 Settembre 2026',
    tag: 'AI',
    title: 'AI per PMI a Caserta e Napoli: gli strumenti che uso davvero',
    excerpt: 'Intelligenza artificiale per le PMI a Caserta e Napoli: gli strumenti che uso davvero con i miei clienti, senza tecnicismi e senza hype.',
    slug: 'ai-per-pmi-caserta-napoli',
  },
  {
    date: '14 Settembre 2026',
    tag: 'Brand',
    title: 'Perché il tuo brand non viene ricordato (e come cambiarlo)',
    excerpt: 'Il tuo brand esiste ma nessuno lo ricorda? Ecco i 4 motivi reali che vedo ogni giorno tra le PMI di Caserta e Napoli, e come risolverli.',
    slug: 'perche-brand-non-viene-ricordato-caserta-napoli',
  },
  {
    date: '7 Settembre 2026',
    tag: 'Brand',
    title: 'Come costruire un messaggio di brand chiaro in 7 giorni',
    excerpt: 'Se la tua PMI a Napoli o Caserta non sa come comunicare il proprio valore, questo metodo in 7 giorni ti porta dalla confusione alla chiarezza.',
    slug: 'come-costruire-messaggio-brand-chiaro-napoli-caserta',
  },
  {
    date: '3 Settembre 2026',
    tag: 'Brand',
    title: 'Brand identity Caserta: identità vs immagine per le PMI',
    excerpt: 'Molte PMI di Caserta e Napoli confondono identità e immagine aziendale. Ecco la distinzione che cambia tutto per il tuo brand.',
    slug: 'brand-identity-caserta-identita-vs-immagine',
  },
  {
    date: '31 Agosto 2026',
    tag: 'Brand',
    title: 'Posizionamento di marca: come smettere di competere sul prezzo a Caserta e Napoli',
    excerpt: 'Come costruire un posizionamento di marca che ti differenzia a Caserta e Napoli senza competere sul prezzo. Guida per PMI campane.',
    slug: 'posizionamento-di-marca-caserta-napoli',
  },
  {
    date: '27 Agosto 2026',
    tag: 'Brand',
    title: 'Personal brand a Napoli: da dove partire davvero',
    excerpt: 'Costruire un personal brand a Napoli e in Campania: gli errori da evitare, da dove iniziare e come farlo funzionare per freelancer e imprenditori del Sud.',
    slug: 'personal-brand-napoli-imprenditori',
  },
  {
    date: '24 Agosto 2026',
    tag: 'Brand',
    title: 'Consulente brand Caserta: costruire un brand che dura',
    excerpt: 'Sei un imprenditore a Caserta o Napoli? Ecco cosa fa davvero un consulente brand per PMI e come costruire un brand riconoscibile senza sprecare budget.',
    slug: 'consulente-brand-caserta-napoli',
  },
]

export default function Blog() {
  return (
    <>
      <main id="main-content">
        <PageHeader
          kicker="Blog"
          title="Riflessioni su brand,"
          titleAccent="marketing e identità."
          subtitle="Niente tattiche del mese. Solo analisi, strumenti e punti di vista per chi vuole costruire qualcosa che duri."
        />

        <section className="section-padding" style={{ background: 'var(--bg-surface)' }}>
          <div className="container-site">
            <BlogGrid posts={posts} />
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
