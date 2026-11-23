import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const img = (src, alt, caption) => ({ src: `/design/${src}.jpg`, alt, caption });

const fest = [
  ["hackathon", "Hackathon poster with a medallion badge between code panels"],
  ["quiz", "IT quiz poster in dark reds with a maze medallion"],
  ["prompt", "Prompt engineering poster on a red background with a glowing medallion"],
  ["drawing", "Drawing contest poster in maroon with a medallion of a child sketching"],
  ["charades", "Charades poster in brown with film strip shapes and a medallion"],
  ["auction", "Auction game poster with a checkered floor, gavel and gold title"],
  ["itmanager", "IT manager game poster in orange with a bar chart"],
  ["reels", "Reel making contest poster in purple with a film reel medallion"],
  ["article", "Article writing contest poster with rules, contacts and a submission QR code"],
  ["chess", "Sports poster for chess, with chess pieces along the bottom"],
  ["badminton", "Sports poster for badminton, with shuttlecocks and a player silhouette"],
  ["tabletennis", "Sports poster for table tennis, with paddles and a player silhouette"],
].map(([n, alt]) => img(`fest-${n}`, alt));

// Each project is a module. Rows: "pair" = two images edge to edge, "grid" = 4-up grid, "full" = one image edge to edge, "inset" = one image centred.
const projects = [
  {
    group: "Posters",
    meta: "Orientation week · 4 posters",
    title: "Four sessions, one header",
    rows: [
      { type: "pair", aspect: "aspect-[5/7]", images: [
        img("work-1", "Portrait poster laid out like a LinkedIn company page, with a GitHub avatar and the session as a post"),
        img("work-3", "Portrait poster in lavender with wave lines, a speaker portrait and five topic chips"),
      ] },
      { type: "pair", aspect: "aspect-[16/9]", images: [
        img("work-4", "Landscape poster in blues with circuit lines and a speaker inside a ring"),
        img("work-2", "Wide black and yellow banner with two student speakers in matching circles"),
      ] },
    ],
    story: [
      "Orientation week for the new MCA and MSc AIML batch had four sessions across two days. Each one needed its own poster, and every poster had to carry the same block of required content: SDG tiles, the university logo, the department, the campus, the cohort line, two #include tags, the school name and my credit. On a portrait poster that's about a third of the space gone before the session title shows up.",
      "The sizes didn't match either. Two portraits, one slide, one wide banner. So I set one rule: the header keeps the same order everywhere, and everything below it changes.",
      "The GitHub and LinkedIn session is laid out as a LinkedIn company page. The career talk is black and yellow, with both seniors in the same size circle. The conduct session went soft, lavender and thin wave lines, and its five topics became small icon chips. The text ended up smaller than I wanted; I took that trade to keep the speaker large.",
    ],
  },
  {
    group: "Posters",
    meta: "Department fest · 12 posters",
    title: "Twelve events, one fest",
    rows: [{ type: "grid", images: fest }],
    story: [
      "The department fest ran from late January to the end of February, and every event needed a poster. The whole fest was themed on one TV series, with each event matched to a character.",
      "All twelve share one structure: the header, four tall image strips, a round medallion with the event name on a ribbon, the title, date left, time right, QR in the corner. The medallion and the colour are what change. The three sports posters are really one poster with different props.",
      "Two events didn't fit. The article contest needed rules, contacts and a submission QR, so its bottom half became information. And doing twelve at speed showed: on the badminton poster, a racket runs into the header. I'd pull that back now.",
    ],
  },
  {
    group: "Posters",
    meta: "Expert talks · 2 posters",
    title: "Two talks, one time slot",
    rows: [
      { type: "pair", aspect: "aspect-[5/7]", images: [
        img("talk-1", "Expert talk poster with two speaker portraits in purple rings and a blue info bar"),
        img("talk-2", "Expert talk poster with one speaker portrait, purple chevrons and a navy info bar"),
      ] },
    ],
    story: [
      "Two talks from the psychology department, run by two student groups, both at 2 PM on the same day in different rooms. They had to look like part of the same programme, and different enough that nobody walked into the wrong room.",
      "They share the header, the serif title, the round portraits and the info bar. The differences are in what people check: speaker count, bar colour, and the room, set at the same size as the date.",
    ],
  },
  {
    group: "Posters",
    meta: "Wellness session · 1 poster",
    title: "The quiet one",
    rows: [{ type: "full", images: [img("work-8", "Cream poster with an orange border, a serif headline about yoga and stress, and a speaker portrait")] }],
    story: [
      "An early morning yoga session on stress, run by two women-in-tech groups with IEEE. Three organisers meant a pile of logos in one corner, and none could go. So the rest stays nearly empty: one serif headline, wide letter-spacing, one portrait, a warm orange border.",
    ],
  },
  {
    group: "Posters",
    meta: "Web banner · 800 × 400",
    title: "Three prizes, 800 pixels",
    rows: [{ type: "inset", images: [img("work-7", "Blue hackathon banner with large gold 1st, 2nd and 3rd place numerals and prize amounts")] }],
    story: [
      "A banner for a 24-hour solo hackathon. At 800 × 400 it had to hold a title, a tagline, three prizes, two dates, two logos and a partner. Prize money gets people to sign up, so the prizes became the picture.",
    ],
  },
  {
    group: "Slides",
    meta: "Inauguration · 5 drafts",
    title: "Five drafts of one slide",
    rows: [
      { type: "full", images: [img("inaug-5", "Final inauguration slide with the chief guest on the left and the presiding guest on the right", "Final")] },
      { type: "grid", images: [
        img("inaug-1", "Early inauguration slide with a glowing title and the guest in a red card", "Draft 1"),
        img("inaug-2", "Inauguration slide with silhouetted cyclists and the guest in a small circle", "Draft 2"),
        img("inaug-3", "Inauguration slide with the guest cut out over a red card", "Draft 3"),
        img("inaug-4", "Inauguration slide with a cyclist and a larger guest portrait, IEEE logos added", "Draft 4"),
      ] },
    ],
    story: [
      "The opening slide for the fest's inauguration. The first draft had spelling mistakes in the two biggest words and no actual date, which taught me to proofread the big text first.",
      "The middle drafts were about how big the guest should be. A small circle got lost; a cut-out over a red card looked like an ad. Then a second guest was added late, and the single centred portrait no longer worked. The final splits the slide, one guest on each side, title between them.",
    ],
  },
  {
    group: "Slides",
    meta: "Fest booklet · 4 pages",
    title: "The fest booklet",
    rows: [{ type: "grid", images: [
      img("book-cover", "Booklet cover with torn-paper collage and the fest theme title", "Cover"),
      img("book-about", "About page on crumpled paper with coloured light bulbs", "About"),
      img("book-events", "Events page with two door frames listing technical and non-technical events", "Events"),
      img("book-schedule", "Schedule page with a timetable on torn graph paper", "Schedule"),
    ] }],
    story: [
      "Cover, about, event list and the morning's schedule. Every page looks like paper that's been torn, crumpled or pinned up. The schedule was the hardest: ten timed items that had to read from the back of a hall, so the decoration stays at the edges and the table stays plain.",
    ],
  },
  {
    group: "Certificates",
    meta: "4 templates · 2025–2026",
    title: "Certificate templates",
    rows: [
      { type: "pair", aspect: "aspect-[2000/1414]", images: [
        img("cert-08", "Teal-framed certificate of appreciation for a hackathon student organiser", "Hackathon organisers"),
        img("cert-04", "Blue-wave certificate of recognition for an aptitude contest volunteer", "Aptitude contest volunteers"),
      ] },
      { type: "pair", aspect: "aspect-[2000/1414]", images: [
        img("cert2-recruithon", "Navy and gold certificate of appreciation for a placement drive coordinator", "Coordinators and winners"),
        img("cert2-judge", "Judge certificate with an illustrated line-art background and blank lines", "Fest judges"),
      ] },
    ],
    story: [
      "One template per audience, with only the name changing on each copy. Same structure in all of them: logos, title, name, citation, signatures. Teal and blue waves for volunteers, navy and gold for coordinators and winners, the fest's line-art for judges.",
      "The name was always the hard part. A one-word name and a four-word name share one line at one size, so the longest name decided the type size. Next time I'd set these up as a data merge, so small differences like \"Under Graduate\" versus \"Undergraduate\" can't creep in.",
    ],
  },
];

const Tile = ({ image, onOpen, className = "", cover = false }) => (
  <button
    type="button"
    onClick={() => onOpen(image)}
    aria-label={`View larger: ${image.caption || "image"}`}
    className={`group relative block overflow-hidden cursor-zoom-in focus-visible:outline focus-visible:outline-2 focus-visible:outline-purple-500 ${className}`}
  >
    <img
      src={image.src}
      alt={image.alt}
      loading="lazy"
      className={`w-full block transition-transform duration-700 ease-out group-hover:scale-[1.03] ${cover ? "h-full object-cover" : "h-auto"}`}
    />
    {image.caption && (
      <span className="absolute left-3 bottom-3 text-[10px] tracking-[0.2em] uppercase font-['Inter'] bg-black/60 text-white/80 px-2 py-1">
        {image.caption}
      </span>
    )}
  </button>
);

const Row = ({ row, onOpen }) => {
  if (row.type === "pair") {
    return (
      <div className="grid grid-cols-2">
        {row.images.map((im) => (
          <Tile key={im.src} image={im} onOpen={onOpen} cover className={`${row.aspect} bg-black`} />
        ))}
      </div>
    );
  }
  if (row.type === "full") {
    return <Tile image={row.images[0]} onOpen={onOpen} />;
  }
  if (row.type === "inset") {
    return (
      <div className="py-12 md:py-16 flex justify-center">
        <Tile image={row.images[0]} onOpen={onOpen} className="w-full max-w-3xl shadow-2xl" />
      </div>
    );
  }
  return (
    <div className="py-8 md:py-12 grid grid-cols-2 md:grid-cols-4 gap-5 md:gap-10">
      {row.images.map((im) => (
        <Tile key={im.src} image={im} onOpen={onOpen} className="shadow-2xl" />
      ))}
    </div>
  );
};

const DesignWork = () => {
  const [open, setOpen] = useState(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => { if (e.key === "Escape") setOpen(null); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <section
      id="design"
      className="relative py-24 bg-[#050505] text-white"
    >
      <div className="pb-6 flex flex-col items-center text-center">
        <motion.h2 initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, ease: "easeOut" }} className="text-6xl md:text-[6vw] font-[Anton] uppercase mb-6">Design</motion.h2>
        <p className="max-w-2xl text-gray-400 text-lg font-['Inter'] leading-relaxed">
          Posters, slides and certificates for department and university events. Click any image to see it full size.
        </p>
      </div>

      {projects.map((p, i) => {
        const newGroup = i === 0 || projects[i - 1].group !== p.group;
        return (
          <article key={p.title}>
            {newGroup && (
              <motion.h3
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="pt-20 md:pt-28 pb-6 text-5xl md:text-[5vw] font-[Anton] uppercase leading-none text-white/90 border-b border-white/10"
              >
                {p.group}
              </motion.h3>
            )}

            <div className="pt-10 pb-8 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
              <div>
                <p className="text-xs font-bold tracking-widest uppercase text-purple-400 font-['Inter'] mb-2">{p.meta}</p>
                <h4 className="text-2xl md:text-3xl font-bold uppercase tracking-tight">{p.title}</h4>
              </div>
              <details className="md:max-w-md group/d">
                <summary className="cursor-pointer list-none text-xs tracking-[0.2em] uppercase font-['Inter'] font-bold text-purple-400 hover:text-purple-300 border-b border-purple-600 pb-1 w-fit">
                  <span className="group-open/d:hidden">Read the story +</span>
                  <span className="hidden group-open/d:inline">Close −</span>
                </summary>
                <div className="mt-4 flex flex-col gap-3 text-sm text-gray-400 font-['Inter'] leading-relaxed">
                  {p.story.map((s, k) => <p key={k}>{s}</p>)}
                </div>
              </details>
            </div>

            {p.rows.map((row, k) => <Row key={k} row={row} onOpen={setOpen} />)}
          </article>
        );
      })}

      <p className="pt-16 text-white/40 text-sm text-center font-['Inter']">
        Some faces, other students' names and personal phone numbers are blurred here.
      </p>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
            role="dialog"
            aria-modal="true"
            aria-label="Image, full size"
            className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4 cursor-zoom-out"
          >
            <button type="button" onClick={() => setOpen(null)} className="absolute top-5 right-5 border border-white/40 rounded-full px-5 py-2 text-xs font-bold tracking-widest uppercase text-white hover:bg-white hover:text-black transition-colors">
              Close
            </button>
            <motion.img
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              src={open.src}
              alt={open.alt}
              className="max-w-full max-h-[90vh] w-auto h-auto"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default DesignWork;
