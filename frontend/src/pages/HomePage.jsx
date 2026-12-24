import { useEffect, useState } from "react";
import { SignInButton, SignUpButton } from "@clerk/clerk-react";
import { ArrowUpRight, Code2, Video, MessagesSquare, Menu, X, ArrowUp } from "lucide-react";
import BrandLogo from "../components/layout/BrandLogo";
import "../styles/landing.css";
import { PROBLEMS } from "../data/problems";

const tools = [
  { title: "Code editor", detail: "Work through a coding problem together in a shared interview room.", icon: Code2 },
  { title: "Live video", detail: "Meet your candidate face to face while following their thought process.", icon: Video },
  { title: "Room chat", detail: "Share links, clarify a prompt and keep the conversation going.", icon: MessagesSquare },
];

export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [section, setSection] = useState(() => window.location.hash || "#top");
  useEffect(() => {
    const syncSection = () => setSection(window.location.hash || "#top");
    window.addEventListener("hashchange", syncSection);
    return () => window.removeEventListener("hashchange", syncSection);
  }, []);
  const [selected, select] = useState(0);
  const [language, setLanguage] = useState("javascript");
  const [step, setStep] = useState(0);
  const current = tools[selected];
  return (
    <div className="nh-landing" id="top">
      <header>
      <nav className="nh-nav" aria-label="Main navigation">
        <a href="#top" className="nh-brand"><BrandLogo /></a>
        <div id="nh-section-links" className="nh-section-links" data-open={menuOpen}>
          {[["#top", "Home"], ["#workspace", "Workspace"], ["#practice", "Practice"], ["#editor", "Editor"], ["#faq", "FAQ"]].map(([href, label]) => (
            <a key={href} href={href} aria-current={section === href ? "location" : undefined} onClick={() => setMenuOpen(false)}>{label}</a>
          ))}
        </div>
        <SignUpButton mode="modal"><button className="nh-signup">Sign up <ArrowUpRight size={16}/></button></SignUpButton>
        <button className="nh-menu" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} aria-controls="nh-section-links" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
      </nav>
      </header>
      <main>
      <section className="nh-stage" aria-labelledby="hero-title">
        <h1 id="hero-title">Coding interviews,<br/><em>face to face.</em></h1>
        <p>Meet on video, pick a coding problem, and talk through the solution as you write it together.</p>
        <div className="nh-actions">
          <SignInButton mode="modal"><button>Get started <ArrowUpRight size={16}/></button></SignInButton>
          <a href="#workspace">Explore the room <ArrowUpRight size={16} aria-hidden="true"/></a>
        </div>
        <div id="workspace" className="nh-showcase">
          <div className="nh-wing nh-left" aria-hidden="true"><small><Video size={16}/> Video room</small><div className="nh-seats"><span>Interviewer</span><span>Candidate</span></div></div>
          <div className="nh-wing nh-right" aria-hidden="true"><small><MessagesSquare size={16}/> Room chat</small><div className="nh-chat-sample"><span>Try another input?</span><span>How about zero?</span></div></div>
          <div className="nh-console">
            <header><span className="nh-light"/>Interview room preview</header>
            <div className="nh-switches">{tools.map(({title,icon: Icon}, index) =>
              <button key={title} aria-label={title} aria-pressed={selected === index} onClick={() => select(index)}><Icon size={19}/></button>
            )}</div>
            <div aria-live="polite"><h2>{current.title}</h2><p>{current.detail}</p></div>
          </div>
        </div>
      </section>
      <section id="how-it-works" className="nh-flow" aria-labelledby="flow-title">
        <h2 id="flow-title">How an interview works</h2>
            <div className="nh-step-picker" role="group" aria-label="Interview steps">
              {["Open a room", "Talk it through", "Run the code"].map((label, index) => (
                <button key={label} aria-controls="interview-scene" aria-pressed={step === index} onClick={() => setStep(index)}>{label}</button>
              ))}
            </div>
        <div className="nh-walkthrough">
          <div className="nh-brief">
            <Code2 size={28} aria-hidden="true"/>
            <h3>Two Sum</h3>
            <p>Find the two numbers that add up to 9. Return their indices.</p>
            <ol aria-label="Input array">{[2, 7, 11].map((value, index) => (
              <li key={value} data-match={step === 2 && index < 2}><strong>{value}</strong><small>index {index}</small></li>
            ))}</ol>
          </div>
          <div className="nh-session">
            <div id="interview-scene" className="nh-scene" aria-live="polite">
              {step === 0 && <><span className="nh-scene-label"><Video size={18}/> Two Sum interview room</span><div className="nh-pair"><span><Video aria-hidden="true"/>Interviewer</span><span><Video aria-hidden="true"/>Candidate</span></div><p>Pick a problem and invite your partner into the room.</p></>}
              {step === 1 && <><span className="nh-scene-label"><MessagesSquare size={18}/> Room chat</span><div className="nh-dialog"><span><b>Interviewer</b>If the first number is 2, what do we need?</span><span><b>Candidate</b>7. Together they make 9.</span></div><p>Talk through your approach before writing the solution.</p></>}
              {step === 2 && <><span className="nh-scene-label"><Code2 size={18}/> Sample output</span><pre><code>twoSum([2, 7, 11], 9){"\n"}<strong>→ [0, 1]</strong></code></pre><p>The highlighted numbers add up to 9. The solution returns their positions.</p></>}
            </div>
          </div>
        </div>
      </section>
      <section id="editor" className="nh-code-preview" aria-labelledby="preview-title">
        <div className="nh-editor-intro">
          <h2 id="preview-title">Inside the editor</h2>
          <p>Explore the Two Sum starter code in JavaScript, Python or Java.</p>
          <SignInButton mode="modal"><button className="nh-start">Enter the workspace <ArrowUpRight size={16}/></button></SignInButton>

        </div>
        <div className="nh-code-panel">
          <header>
            <strong><Code2 size={18}/> {({ javascript: "twoSum.js", python: "two_sum.py", java: "Solution.java" })[language]}</strong>
            <div className="nh-languages" role="group" aria-label="Preview language">
              {Object.entries({ javascript: "JavaScript", python: "Python", java: "Java" }).map(([key, label]) => (
                <button key={key} aria-pressed={language === key} onClick={() => setLanguage(key)}>{label}</button>
              ))}
            </div>
          </header>
          <div className="nh-editor-body"><pre tabIndex={0} aria-label="Starter code"><code>{PROBLEMS["two-sum"].starterCode[language].trimEnd().split("\n").map((line, index) => (
            <span className="nh-source-line" key={index}><i aria-hidden="true">{index + 1}</i>{line}{"\n"}</span>
          ))}</code></pre>
            <aside className="nh-editor-example" aria-label="Example test case">
              <h3>Example input</h3>
              <code>{PROBLEMS["two-sum"].examples[0].input}</code>
              <h3>Expected output</h3>
              <code>{PROBLEMS["two-sum"].examples[0].output}</code>
            </aside>
          </div>
          
        </div>
      </section>
      <section id="faq" className="nh-faq" aria-labelledby="questions-title">
        <div><h2 id="questions-title">Interview room FAQ</h2><p>Joining your first session? Here’s what to expect before, during and after the call.</p></div>
        <div className="nh-faq-list">
          <details name="interview-faq" open><summary>Who can join my session?</summary><p>Each room has two seats. The host picks a problem, and a second signed-in user can join the active session from the dashboard.</p></details>
          <details name="interview-faq"><summary>Can we chat while coding?</summary><p>Yes. Open Chat beside the video call to send a message or reply in a thread. The problem, examples and constraints stay available alongside the editor.</p></details>
          <details name="interview-faq"><summary>How do I finish an interview?</summary><p>The host selects End Session and confirms. The room closes to new participants, and the participant returns to the dashboard.</p></details>
          <details name="interview-faq"><summary>Where can I find previous sessions?</summary><p>Open Your Past Sessions on the dashboard to see the rooms you hosted or joined, with the problem, difficulty and participant count.</p></details>
        </div>
      </section>
    </main>
    <footer id="bottom" className="nh-footer">
      <div className="nh-footer-main">
        <a className="nh-footer-brand" href="#top"><BrandLogo loading="lazy" /></a>
      <nav aria-label="Footer navigation">
        <a href="#workspace">Interview room</a>
        <a href="#editor">Code editor</a>
        <a href="#practice">Practice problems</a>
        <a href="#faq">Interview FAQ</a>
      </nav>
      </div>
      <div className="nh-footer-base"><small>© {new Date().getFullYear()} NexHire</small><a href="#top">Back to top <ArrowUp size={15}/></a></div>
    </footer>
    </div>
  );
}
