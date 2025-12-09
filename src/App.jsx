import React, { useState } from "react";
import { motion } from "framer-motion";
import "./index.css";

// Reveal wrapper (animazione on-scroll)
const Reveal = ({ children, delay = 0, y = 24 }) => (
  <motion.div
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.25 }}
    transition={{ duration: 0.6, delay, ease: "easeOut" }}
  >
    {children}
  </motion.div>
);

function App() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Join waitlist:", email);
    setEmail("");
  };

  return (
    <div className="min-h-screen flex flex-col bg-cream text-ink">
      <Header />
      <main className="flex-1">
        <Hero onSubmit={handleSubmit} email={email} setEmail={setEmail} />
        <StorySection />
        <PhasesSection />
        <AISection />
        <TimelineSection />
        <CallToAction
          onSubmit={handleSubmit}
          email={email}
          setEmail={setEmail}
        />
      </main>
      <Footer />
    </div>
  );
}

/* -----------------------------------------------------
 * HEADER
 * ---------------------------------------------------*/
function Header() {
  return (
    <header className="sticky top-0 z-30 backdrop-blur bg-cream/80 border-b border-ink/5">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-2xl bg-wine/90 flex items-center justify-center shadow-soft">
            <span className="text-cream text-xs font-semibold tracking-wide">
              P
            </span>
          </div>
          <div>
            <div className="font-serif text-lg tracking-tight">
              Prologue
            </div>
            <div className="text-[11px] text-ink/60">
              Dating, lentamente.
            </div>
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-6 text-xs md:text-sm text-ink/70">
          {[
            { href: "#story", label: "Perché Prologue" },
            { href: "#phases", label: "Il percorso" },
            { href: "#ai", label: "IA relazionale" },
            { href: "#timeline", label: "Per chi è" },
          ].map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative group"
            >
              <span className="group-hover:text-ink transition-colors">
                {item.label}
              </span>
              <span className="absolute left-0 -bottom-1 h-[1px] w-0 bg-ink group-hover:w-full transition-all" />
            </a>
          ))}
        </nav>

        <a
          href="#join"
          className="text-xs md:text-sm px-3 py-1.5 rounded-full border border-ink/15 bg-ink text-cream hover:bg-night hover:-translate-y-[1px] hover:shadow-soft transition-all"
        >
          Join the waitlist
        </a>
      </div>
    </header>
  );
}

/* -----------------------------------------------------
 * HERO NUOVO
 * ---------------------------------------------------*/
function Hero({ onSubmit, email, setEmail }) {
  return (
    <section className="hero-gradient text-cream overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 py-20 md:py-28 grid md:grid-cols-2 gap-12 items-center">
        
        {/* TESTO SINISTRA */}
        <Reveal y={40}>
          <div>
            <p className="text-[11px] uppercase tracking-[0.25em] text-sage/70 mb-4">
              APP DI INCONTRI EPISTOLARI
            </p>

            <h1 className="font-serif text-4xl md:text-5xl lg:text-[3.3rem] leading-tight mb-5">
              Le storie che valgono la pena
              <br />
              cominciano dalle{" "}
              <span className="text-sage">parole</span>,
              <br />
              non dalle foto.
            </h1>

            <p className="text-sm md:text-[15px] text-cream/85 mb-6 max-w-xl leading-relaxed">
              Prologue è l’app di dating che riscrive l’inizio delle relazioni:
              15 giorni di messaggi senza immagini, una foto live solo quando ha
              senso e un’IA relazionale che protegge il ritmo emotivo invece di
              gamificarlo.
            </p>

            {/* FORM */}
            <form
              onSubmit={onSubmit}
              className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center mb-3"
              id="join"
            >
              <input
                type="email"
                required
                placeholder="La tua email per la lista d’attesa"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 px-3 py-2 rounded-full bg-cream/10 border border-cream/25 text-sm placeholder:text-cream/60 focus:outline-none focus:ring-2 focus:ring-sage/60"
              />
              <button
                type="submit"
                className="px-4 py-2 rounded-full bg-sage text-ink text-sm font-medium hover:bg-sage/90 hover:-translate-y-[1px] hover:shadow-soft transition-all"
              >
                Entra nel Prologue
              </button>
            </form>

            <p className="text-[11px] text-cream/65">
              Nessun spam. Solo un invito quando saremo pronti.
            </p>
          </div>
        </Reveal>

        {/* LETTERA DESTRA */}
        <Reveal y={40} delay={0.1}>
          <div className="relative">
            <motion.div
              initial={{ opacity: 0, y: 30, rotate: -3 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              whileHover={{ scale: 1.02, y: -4 }}
              className="bg-cream/95 text-ink rounded-3xl shadow-soft p-6 md:p-7 max-w-md ml-auto border border-ink/5 cursor-default"
            >
              <p className="text-[11px] uppercase tracking-[0.25em] text-ink/40 mb-4">
                ESEMPIO DI SCAMBIO
              </p>

              <p className="text-sm leading-relaxed mb-4">
                “È strano dirlo, ma mi sento più tranquillo a parlare con te
                così, solo con le parole. Non devo pensare a come vengo in foto,
                solo a cosa voglio davvero raccontarti.”
              </p>

              <div className="flex items-center justify-between text-[11px] text-ink/60">
                <span>Giorno 9 · Prologo in corso</span>
                <span className="px-2 py-1 rounded-full bg-sage/15 text-sage/90">
                  Nessuna foto ancora
                </span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40, y: 20 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
              whileHover={{ scale: 1.03, y: -2 }}
              className="absolute -right-4 bottom-6 md:-right-10 md:bottom-10"
            >
              <div className="bg-wine text-cream text-xs rounded-2xl px-4 py-3 shadow-soft w-56">
                <p className="font-semibold mb-1">
                  Prima vi conoscete, poi vi vedete.
                </p>
                <p className="text-[11px] text-cream/85">
                  La finestra foto live si apre solo dopo 15 giorni di scambi
                  reciproci.
                </p>
              </div>
            </motion.div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
/* -----------------------------------------------------
 * STORY SECTION – PERCHÉ PROLOGUE
 * ---------------------------------------------------*/
function StorySection() {
  return (
    <section id="story" className="py-14 md:py-20">
      <div className="max-w-5xl mx-auto px-4 grid md:grid-cols-[1.1fr,0.9fr] gap-10 items-start">
        <Reveal y={28}>
          <div>
            <h2 className="font-serif text-2xl md:text-3xl mb-3">
              Antidoto allo swipe.  
              Ritorno alla relazione epistolare.
            </h2>
            <p className="text-sm md:text-[15px] text-ink/80 mb-4 leading-relaxed">
              Il dating di oggi è fatto di fretta, estetica e algoritmi costruiti
              per generare volume. Molti match, poche storie. Tante chat, poca
              connessione. Prologue nasce come antidoto: rallenta dove tutto
              corre, protegge dove tutto espone.
            </p>
            <p className="text-sm md:text-[15px] text-ink/80 mb-4 leading-relaxed">
              Qui non si parte da una galleria fotografica, ma da una
              compatibilità emotiva e narrativa. Si inizia scrivendo, si continua
              conoscendosi, solo dopo ci si vede. Il volto arriva quando c&apos;è
              già un terreno emotivo su cui può poggiare.
            </p>
            <p className="text-sm md:text-[15px] text-ink/80 leading-relaxed">
              Prologue non ti promette incontri rapidi. Ti offre la possibilità
              di cominciare una storia che abbia senso. Un prologo che valga la
              pena di diventare capitolo uno.
            </p>
          </div>
        </Reveal>

        <Reveal y={28} delay={0.1}>
          <div className="bg-white/80 border border-ink/5 rounded-3xl p-6 shadow-soft hover:shadow-xl hover:-translate-y-1 hover:scale-[1.01] transition-all cursor-default">
            <h3 className="text-sm font-semibold text-ink mb-3">
              In tre idee, cos’è Prologue
            </h3>
            <ul className="space-y-3 text-sm text-ink/80">
              <li>
                <span className="font-semibold text-ink">
                  1 · Le relazioni non iniziano a colpi di swipe
                </span>
                <br />
                ma da un primo capitolo condiviso, scritto con calma.
              </li>
              <li>
                <span className="font-semibold text-ink">
                  2 · La storia la scrivete voi, parola per parola
                </span>
                <br />
                senza performance estetica, senza algoritmi che spingono
                al consumo.
              </li>
              <li>
                <span className="font-semibold text-ink">
                  3 · Il volto arriva dopo
                </span>
                <br />
                come nella vita: l’immagine non è il filtro iniziale, ma
                una rivelazione reciproca.
              </li>
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* -----------------------------------------------------
 * PHASES SECTION – TIMELINE MODERNA
 * ---------------------------------------------------*/
function PhasesSection() {
  const phases = [
    {
      tag: "Fase 0",
      title: "Il Prologo",
      badge: "Chi sei quando nessuno ti vede",
      body: "Un questionario psicologico serio ma semplice e l’aiuto dell’IA per tradurre tutto in una bio che ti rappresenta davvero. Non devi piacere: devi solo essere sincero.",
    },
    {
      tag: "Fase 1",
      title: "15 giorni di parole",
      badge: "Relazione epistolare",
      body: "Due persone, nessuna foto. Solo messaggi. Il tempo sufficiente perché la curiosità diventi legame, senza performance estetica e senza ansia da immagine.",
    },
    {
      tag: "Fase 2",
      title: "Foto live reciproca",
      badge: "Rivelazione, non selezione",
      body: "Dopo 15 giorni si apre una finestra di 10 minuti per una foto live da entrambe le parti. Niente upload, niente filtri: è un gesto di fiducia, non un esame.",
    },
    {
      tag: "Fase 3",
      title: "I 7 giorni dopo",
      badge: "Stabilità emotiva",
      body: "La conversazione continua, più consapevole. L’IA osserva il ritmo emotivo: entusiasmi, silenzi, cambi di tono. Serve a capire se questo legame sta davvero prendendo forma.",
    },
    {
      tag: "Scelta finale",
      title: "Fuori dall’app",
      badge: "Capitolo uno",
      body: "Se entrambi lo vogliono, si sblocca lo scambio dei contatti. Prologue non nasce per tenerti dentro il più a lungo possibile, ma per accompagnarti fuori con qualcuno che conta.",
    },
  ];

  return (
    <section id="phases" className="py-16 md:py-20 bg-night text-cream">
      <div className="max-w-5xl mx-auto px-4">
        <Reveal y={26}>
          <div className="mb-10">
            <p className="text-[11px] uppercase tracking-[0.25em] text-sage/70 mb-2">
              IL VIAGGIO
            </p>
            <h2 className="font-serif text-2xl md:text-3xl mb-2">
              Un percorso in tre atti (più uno).
            </h2>
            <p className="text-sm md:text-[15px] text-cream/80 max-w-2xl leading-relaxed">
              Prologue non è una lista di funzioni ma un arco narrativo: si comincia
              dal Prologo, si attraversano 15 giorni di parole, si arriva alla foto
              live, si verifica la continuità e, se ha senso, si esce dall’app
              insieme.
            </p>
          </div>
        </Reveal>

        <div className="relative mt-6">
          {/* Linea verticale */}
          <div className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-cream/30 via-cream/10 to-cream/0 pointer-events-none" />

          <div className="space-y-6">
            {phases.map((phase, index) => (
              <PhaseStep
                key={phase.title}
                index={index}
                {...phase}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function PhaseStep({ index, tag, title, badge, body }) {
  const stepNumber = index + 1;

  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.55, delay: index * 0.05, ease: "easeOut" }}
      className="relative pl-10 py-5 group cursor-default"
    >
      {/* Puntino sulla linea */}
      <div className="absolute left-3 top-6 w-3 h-3 rounded-full bg-sage/90 shadow-soft group-hover:scale-110 transition-transform" />

      {/* Card contenuto */}
      <div className="relative overflow-hidden rounded-3xl border border-cream/10 bg-white/5 group-hover:bg-white/8 px-5 py-5 md:px-6 md:py-6 transition-all duration-300 transform group-hover:-translate-y-1 group-hover:shadow-2xl">
        {/* Numero grande di sfondo */}
        <div className="pointer-events-none absolute -right-1 -top-6 text-6xl md:text-7xl font-serif text-cream/5 leading-none">
          {stepNumber}
        </div>

        <div className="flex flex-col gap-2 relative z-10">
          <div className="flex items-center justify-between gap-3">
            <p className="text-[10px] uppercase tracking-[0.22em] text-sage/70">
              {tag}
            </p>
            <span className="inline-flex items-center rounded-full border border-cream/15 bg-cream/5 px-3 py-1 text-[11px] text-cream/85">
              {badge}
            </span>
          </div>

          <h3 className="font-serif text-lg md:text-xl mt-1">
            {title}
          </h3>
          <p className="text-sm md:text-[15px] text-cream/85 leading-relaxed">
            {body}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

/* -----------------------------------------------------
 * IA SECTION
 * ---------------------------------------------------*/
function AISection() {
  return (
    <section id="ai" className="py-14 md:py-20">
      <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-[1.1fr,0.9fr] gap-8 items-start">
        <Reveal y={26}>
          <div>
            <h2 className="font-serif text-2xl md:text-3xl mb-3">
              IA relazionale: una regia invisibile, non un algoritmo che decide.
            </h2>
            <p className="text-sm md:text-[15px] text-ink/80 mb-4 leading-relaxed">
              In Prologue l’Intelligenza Artificiale non serve a mostrarti più
              profili possibili, ma a proteggere il ritmo emotivo delle
              conversazioni. Analizza pattern, non frasi; si prende cura di
              silenzi, sbilanciamenti, segnali di fatica o di entusiasmo.
            </p>
            <p className="text-sm md:text-[15px] text-ink/80 mb-4 leading-relaxed">
              Non scrive al posto tuo, non inventa personaggi, non finge.
              Ti aiuta a raccontarti meglio, a non sparire, a non invadere.
              È una presenza discreta che crea le condizioni per incontri più
              umani, non più performanti.
            </p>
            <p className="text-sm md:text-[15px] text-ink/80 leading-relaxed">
              È il pilastro invisibile che rende possibile un dating più lento,
              sicuro e intenzionale.
            </p>
          </div>
        </Reveal>

        <Reveal y={26} delay={0.1}>
          <div className="bg-white/85 border border-ink/5 rounded-3xl p-6 shadow-soft hover:shadow-xl hover:-translate-y-1 hover:scale-[1.01] transition-all cursor-default">
            <h3 className="text-sm font-semibold text-ink mb-3">
              Cosa fa concretamente l’IA di Prologue
            </h3>
            <ul className="space-y-3 text-sm text-ink/80">
              <li>• Genera una bio autentica partendo dal questionario emotivo.</li>
              <li>• Suggerisce temi quando la conversazione si blocca.</li>
              <li>• Rileva ghosting e chiude le chat con grazia, senza drammi.</li>
              <li>• Previene dinamiche tossiche e messaggi fuori contesto.</li>
              <li>• Misura la qualità del legame, non solo l’attività in app.</li>
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* -----------------------------------------------------
 * TIMELINE / PER CHI È
 * ---------------------------------------------------*/
function TimelineSection() {
  return (
    <section id="timeline" className="py-14 md:py-20 bg-cream">
      <div className="max-w-5xl mx-auto px-4">
        <Reveal y={24}>
          <h2 className="font-serif text-2xl md:text-3xl mb-3">
            Per chi è Prologue
          </h2>
        </Reveal>

        <Reveal y={24} delay={0.05}>
          <p className="text-sm md:text-[15px] text-ink/80 mb-6 max-w-2xl leading-relaxed">
            Prologue non è per chi vuole una lista infinita di facce da
            scorrere. È per chi è stanco dello swipe, per chi cerca un modo
            più adulto, intenzionale e delicato di incontrare qualcuno.
          </p>
        </Reveal>

        <Reveal y={28} delay={0.1}>
          <div className="border-l border-ink/15 pl-6 space-y-5">
            <TimelineItem
              title="Per chi è stanco del “tanto per”"
              text="Se i match ti lasciano più vuoto che curioso, qui il focus non è sul numero ma sulla qualità del legame."
            />
            <TimelineItem
              title="Per chi ama le parole"
              text="Se ti piacciono le conversazioni che crescono, le domande vere, i messaggi che rimangono, Prologue è costruita intorno a questo."
            />
            <TimelineItem
              title="Per chi non vuole farsi consumare dalle app"
              text="Niente sessioni infinite, niente infinite possibilità: un percorso con un inizio, uno sviluppo e una scelta finale."
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function TimelineItem({ title, text }) {
  return (
    <div className="relative transform transition-all hover:-translate-y-[2px] hover:scale-[1.01] cursor-default">
      <div className="w-2 h-2 rounded-full bg-wine absolute -left-[9px] top-2" />
      <h3 className="text-sm font-semibold mb-1">{title}</h3>
      <p className="text-sm text-ink/80 leading-relaxed">{text}</p>
    </div>
  );
}

/* -----------------------------------------------------
 * CTA – CALL TO ACTION FINALE
 * ---------------------------------------------------*/
function CallToAction({ onSubmit, email, setEmail }) {
  return (
    <section className="py-16 md:py-20 bg-night text-cream">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <Reveal y={22}>
          <>
            <p className="text-[11px] uppercase tracking-[0.25em] text-sage/70 mb-3">
              LISTA D&apos;ATTESA
            </p>
            <h2 className="font-serif text-2xl md:text-3xl mb-3">
              Ogni storia inizia con un prologo.
            </h2>
            <p className="text-sm md:text-[15px] text-cream/80 mb-6 leading-relaxed">
              Stiamo costruendo Prologue con calma e intenzione. Se vuoi essere
              tra i primi a provarla, lasciaci la tua email: ti avviseremo
              quando sarà il momento giusto, non un minuto prima.
            </p>
          </>
        </Reveal>

        <Reveal y={26} delay={0.05}>
          <form
            onSubmit={onSubmit}
            className="flex flex-col sm:flex-row gap-3 max-w-xl mx-auto mb-3"
          >
            <input
              type="email"
              required
              placeholder="La tua email per la lista d’attesa"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 px-3 py-2 rounded-full bg-cream/10 border border-cream/25 text-sm placeholder:text-cream/60 focus:outline-none focus:ring-2 focus:ring-sage/60"
            />
            <button
              type="submit"
              className="px-5 py-2 rounded-full bg-sage text-ink text-sm font-medium hover:bg-sage/90 hover:-translate-y-[1px] hover:shadow-soft transition-all"
            >
              Entra nel Prologue
            </button>
          </form>
        </Reveal>

        <Reveal y={18} delay={0.1}>
          <p className="text-[11px] text-cream/60">
            Nessuna newsletter, nessun funnel. Solo un invito.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* -----------------------------------------------------
 * FOOTER
 * ---------------------------------------------------*/
function Footer() {
  return (
    <footer className="border-t border-ink/10 bg-cream/90">
      <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col md:flex-row items-center justify-between gap-2 text-[11px] text-ink/60">
        <span>© {new Date().getFullYear()} Prologue. All rights reserved.</span>
        <span>“Prima vi conoscete, poi vi vedete.”</span>
      </div>
    </footer>
  );
}

export default App;
