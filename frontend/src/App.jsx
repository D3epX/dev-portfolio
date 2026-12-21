import React, { useState, useRef } from "react";
import { github, projects, archive, roles } from "./work";
const email = "mailto:yanesdahmane77@gmail.com";
const file = (name) => "/folio/" + name + (name.includes(".") ? "" : ".webp");
const photos = ["talk", "team"];
const captions = ["Presenting retrieval results", "Team demonstration"];
function Portrait() {
  const [i, set] = useState(0);
  return (
    <figure>
      <button
        className="print"
        onClick={() => set(1 - i)}
        aria-label="Switch presentation photo"
      >
        <img key={i} src={file(photos[i])} alt={captions[i]} />
        <svg aria-hidden="true" viewBox="0 0 100 100">
          <defs>
            <path
              id="ring"
              d="M50 50m-37 0a37 37 0 1 1 74 0a37 37 0 1 1 -74 0"
            />
          </defs>
          <circle cx="50" cy="50" r="48" fill="#111" />
          <circle cx="50" cy="50" r="29" fill="none" stroke="white" />
          <text fontSize="10" fill="white" letterSpacing="1.7">
            <textPath href="#ring" textLength="230">
              ALGIERS • ALGERIA • ALGIERS • ALGERIA •{" "}
            </textPath>
          </text>
          <path
            fill="white"
            d="M57 30a21 21 0 1 0 0 40 20 20 0 0 1 0-40M58 39l3 8h9l-7 5 3 9-8-5-7 5 3-9-7-5h9z"
          />
        </svg>
      </button>
      <figcaption>
        <small>0{i + 1} / 02</small> {captions[i]}{" "}
        <button onClick={() => set(1 - i)} aria-label="Next photo">
          →
        </button>
      </figcaption>
    </figure>
  );
}
function Research() {
  return (
    <section className="research">
      <h2>Research</h2>
      <div className="paper">
        <a href={file("poster.pdf")}>
          <img
            loading="lazy"
            src={file("poster.png")}
            alt="Open QCAI research poster"
          />
        </a>
        <div>
          <small>QCAI 2026　 /　 Accepted for presentation</small>
          <h3>
            A Multilingual Agentic RAG Framework with Faithfulness Verification
            for Legal Advisory
          </h3>
          <p>
            <strong>Dahmane Yanes</strong>, Bettayeb Med Aimen, Lamia Berkani
          </p>
          <p>
            What happens when a model cites a real law that doesn’t answer the
            question? We added a separate check that compares the answer with
            the retrieved passages and rejects unsupported claims.
          </p>
          <p>
            Across 210 multilingual queries, cosine reranking raised recall at
            five from 0.511 to 1.000. Adding web fallback reduced it to 0.940.
          </p>
          <div className="links">
            <a href={file("poster.pdf")}>Poster PDF ↗</a>
            <a href={github + "/Agentic-Legal-RAG-DZ"}>Source code ↗</a>
            <a href={github + "/RAG-EVAL"}>Evaluation tool ↗</a>
          </div>
          <details>
            <summary>Compare retrieval results</summary>
            <table>
              <thead>
                <tr>
                  <th>Configuration</th>
                  <th>P@5</th>
                  <th>R@5</th>
                  <th>MRR</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["Hybrid baseline", "0.409", "0.511", "0.719"],
                  ["Cosine reranker", "0.800", "1.000", "0.881"],
                  ["Web fallback", "0.752", "0.940", "0.879"],
                ].map((row) => (
                  <tr key={row[0]}>
                    {row.map((x) => (
                      <td key={x}>{x}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </details>
        </div>
      </div>
    </section>
  );
}
function Work() {
  const [all, expand] = useState(false),
    [query, search] = useState(""),
    [item, select] = useState(projects[0]),
    [i, set] = useState(0);
  const dialog = useRef(),
    [title, type, media, body, stack, url] = item,
    images = media.split(" ");
  const move = (d) => set((j) => (j + d + images.length) % images.length);
  const matches = archive.filter((row) =>
    row.join(" ").toLowerCase().includes(query.trim().toLowerCase()),
  );
  return (
    <section className="work">
      <div className="heading">
        <h2>{all ? "Project gallery" : "Selected work"}</h2>
        <button onClick={() => expand(!all)}>
          {all
            ? "Show highlights −"
            : "View all " + projects.length + " projects ↗"}
        </button>
      </div>
      <div className="grid">
        {projects.slice(0, all ? projects.length : 4).map((p) => (
          <button
            className="card"
            key={p[0]}
            onClick={() => {
              select(p);
              set(0);
              dialog.current.showModal();
              dialog.current.scrollTop = 0;
            }}
          >
            <div>
              <img loading="lazy" src={file(p[2].split(" ")[0])} alt="" />
            </div>
            <b>
              {p[0]} <span>↗</span>
            </b>
            <em>{p[1]}</em>
          </button>
        ))}
      </div>
      <details>
        <summary>More projects & experiments ({archive.length})</summary>
        <input
          type="search"
          placeholder="Search projects or technologies"
          aria-label="Search additional projects"
          value={query}
          onChange={(e) => search(e.target.value)}
        />
        {matches.map(([name, desc, repo]) => (
          <div className="line" key={name}>
            <strong>
              {repo ? <a href={github + "/" + repo}>{name} ↗</a> : name}
            </strong>
            {desc}
          </div>
        ))}
        {!matches.length && <p>No matches. Try “search” or “Python”.</p>}
      </details>
      <dialog
        ref={dialog}
        aria-label={title}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") move(1);
          if (e.key === "ArrowLeft") move(-1);
        }}
      >
        <article>
          <div className="heading">
            <h2>{title}</h2>
            <button
              aria-label="Close project"
              onClick={() => dialog.current.close()}
            >
              Close ×
            </button>
          </div>
          <a href={file(images[i])} target="_blank" rel="noreferrer">
            <img src={file(images[i])} alt={title + " screenshot " + (i + 1)} />
          </a>
          {images.length > 1 && (
            <div className="controls">
              <button aria-label="Previous screenshot" onClick={() => move(-1)}>
                ←
              </button>
              <small aria-live="polite">
                {i + 1} / {images.length}
              </small>
              <button aria-label="Next screenshot" onClick={() => move(1)}>
                →
              </button>
            </div>
          )}
          <p>{body}</p>
          <em>{stack}</em>
          {url && (
            <p>
              <a href={url}>
                {url.includes("github") ? "Source code" : "Visit Code-Rank"} ↗
              </a>
            </p>
          )}
        </article>
      </dialog>
    </section>
  );
}
const labels = ["Projects", "Research", "Experience", "Skills"];
const ids = labels.map((label) => label.toLowerCase());
const selected = () => Math.max(0, ids.indexOf(location.hash.slice(1)));
function Folder({ children }) {
  const [active, setActive] = useState(selected);
  const folder = useRef(null);
  React.useEffect(() => {
    const sync = () => {
      setActive(selected());
      if (location.hash === "#work" || ids.includes(location.hash.slice(1)))
        folder.current.scrollIntoView({ block: "start" });
    };
    if (location.hash) sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);
  function open(i) {
    if (active === i) return;
    history.pushState(null, "", "#" + ids[i]);
    setActive(i);
  }
  function navigate(e) {
    const next = {
      ArrowRight: (active + 1) % ids.length,
      ArrowLeft: (active + ids.length - 1) % ids.length,
      Home: 0,
      End: ids.length - 1,
    }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    open(next);
    document.getElementById(ids[next]).focus({ preventScroll: true });
  }
  return (
    <div className="folder" ref={folder}>
      <div
        className="tabs"
        role="tablist"
        aria-label="Portfolio sections"
        onKeyDown={navigate}
      >
        {labels.map((label, i) => (
          <button
            key={label}
            role="tab"
            id={ids[i]}
            aria-selected={active === i}
            aria-controls={"panel-" + ids[i]}
            tabIndex={active === i ? 0 : -1}
            onClick={() => open(i)}
          >
            <small aria-hidden="true">0{i + 1}</small>
            {label}
          </button>
        ))}
      </div>
      <div className="sleeve">
        {children.map((child, i) => (
          <div
            role="tabpanel"
            key={ids[i]}
            id={"panel-" + ids[i]}
            tabIndex={0}
            aria-labelledby={ids[i]}
            hidden={active !== i}
          >
            {child}
          </div>
        ))}
      </div>
    </div>
  );
}
export default function App() {
  return (
    <>
      <header>
        <a href="#" aria-label="Home">
          <img width="43" src={file("mark.svg")} alt="DY" />
        </a>
        <a className="contact" href={email}>
          Get in touch ↗
        </a>
      </header>
      <main>
        <div className="hero">
          <div>
            <small>
              <i /> Algiers, Algeria
            </small>
            <h1>
              Dahmane <em>Yanes</em>
            </h1>
            <h4>AI Engineer & Full-Stack Developer</h4>
            <p>
              I build AI products at <a href="#experience">CAFC</a> and study
              how language models use evidence across Arabic, French and
              English. My <a href="#research">first-author paper</a>, accepted
              for presentation at QCAI 2026, explores when a legal assistant
              should decline to answer.
            </p>
            <div className="links">
              <a
                className="primary"
                href={file("cv.pdf")}
                download="Dahmane-Yanes-CV.pdf"
              >
                Download CV ↓
              </a>
              <a href={file("cv.pdf")} target="_blank" rel="noreferrer">
                View CV ↗
              </a>
              <a href={github}>GitHub ↗</a>
              <a href="https://linkedin.com/in/dahmane-yanes-1743802a4">
                LinkedIn ↗
              </a>
            </div>
          </div>
          <Portrait />
        </div>
        <Folder>
          <Work />
          <Research />
          <section>
            <h2>Experience & education</h2>
            {roles.map(([date, name, role, desc]) => (
              <div className="line" key={name}>
                <em>{date}</em>
                <div>
                  <b>{name}</b>
                  <strong>{role}</strong>
                  <p>{desc}</p>
                </div>
              </div>
            ))}
            <div className="line">
              <em>Dec 2026</em>
              <div>
                <b>IELTS Academic</b>
                <strong>Overall band 6.5 · CEFR B2</strong>
              </div>
            </div>
          </section>
          <section>
            <h2>Research methods and technical skills</h2>
            {[
              [
                "Information retrieval",
                "BM25, BGE-M3 embeddings, reciprocal rank fusion, cosine reranking, Elasticsearch, Qdrant",
                "For our QCAI study, we compared retrieval methods on 210 multilingual queries. Adding a cosine reranker raised mean reciprocal rank from 0.719 to 0.881.",
              ],
              [
                "Multilingual NLP",
                "Retrieval-augmented generation, answer verification, summarization, translation",
                "I studied how to check claims in Arabic and French legal answers against the passages retrieved for each question.",
              ],
              [
                "Document analysis",
                "OCR, Docling, Tesseract, RapidOCR, LanceDB, Streamlit",
                "For Compta Finance, I compared Tesseract and RapidOCR on annotated invoices. I checked whether each engine preserved invoice numbers, dates and totals before assessing how those values mapped to accounting fields.",
              ],
              [
                "Agent architecture",
                "Agno, tool orchestration, evidence tracking, dependency graphs",
                "At ZAD Invest, I built a search agent that verifies polymer grades against technical data sheets. In my final report, I proposed extending feasibility studies to new manufacturing processes by assembling reusable tasks and checking their dependencies before execution.",
              ],
              [
                "Intelligent tutoring",
                "Hermes, hybrid retrieval, conversational memory, automated assessment",
                "For Dars AI, I separated reviewed course material, dialogue history and learner progress. The tutor selects exercises and hints while application code checks numerical answers and records progress.",
              ],
              [
                "Machine learning",
                "Python, PyTorch, TensorFlow, scikit-learn",
                "In an independent study of DeepSeek, I examined expert routing, latent attention, FP8 quantization and multi-token prediction, then studied how group relative policy optimization shapes reasoning in R1-Zero.",
              ],
              [
                "Research software",
                "C, Java, SQL, Django, FastAPI, Spring Boot, JavaFX, TypeScript, React, Next.js",
                "For PHIRIS, I planned a phased migration from Supabase to Django and PostgreSQL, tested identity imports and reconciled client activity metrics across systems.",
              ],
              [
                "Data and deployment",
                "PostgreSQL, Redis, Celery, Docker, Linux, Nginx, Git, Ollama",
                "At SSPP, I built a local system for drafting letters and consolidating replies. When a dossier exceeded the model’s context window, the system summarized each subsidiary’s evidence separately before composing the final response.",
              ],
            ].map(([area, tools, example]) => (
              <div className="line" key={area}>
                <strong>{area}</strong>
                <div>
                  {tools}
                  <p>{example}</p>
                </div>
              </div>
            ))}
          </section>
        </Folder>
      </main>
      <footer>
        <h2>Get in touch</h2>
        <p>
          For client projects, research collaborations or graduate
          opportunities, email me at
        </p>
        <a href={email}>yanesdahmane77@gmail.com ↗</a>
        <a href="#">Back to top ↑</a>
      </footer>
    </>
  );
}
