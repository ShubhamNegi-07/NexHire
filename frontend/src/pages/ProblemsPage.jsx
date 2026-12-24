import { useState } from "react";
import { Link } from "react-router";
import { ArrowUpRight, Brackets, CaseSensitive, Waves, FlipHorizontal2, ChartNoAxesColumnIncreasing, Code2 } from "lucide-react";
import Navbar from "../components/layout/Navbar";
import { PROBLEMS } from "../data/problems";
import "../styles/problems.css";

const problems = Object.values(PROBLEMS);
const icons = {
  "two-sum": Brackets,
  "reverse-string": CaseSensitive,
  "valid-palindrome": FlipHorizontal2,
  "maximum-subarray": ChartNoAxesColumnIncreasing,
  "container-with-most-water": Waves,
};
const levels = ["All", ...new Set(problems.map(problem => problem.difficulty))];

export default function ProblemsPage() {
  const [level, setLevel] = useState("All");
  const visible = problems.filter(problem => level === "All" || problem.difficulty === level);

  return (
    <div className="practice-library min-h-screen">
      <Navbar />
      <main>
        <header className="library-intro">
          <h1>Practice <em>problems.</em></h1>
          <div className="library-example" aria-hidden="true">
            <code>[2, 7, 11, 15]</code>
            <span><b>2</b> + <b>7</b> = 9</span>
          </div>
        </header>
        <div className="library-filters" role="group" aria-label="Filter by difficulty">
          {levels.map(item => (
            <button key={item} aria-pressed={level === item} onClick={() => setLevel(item)}>
              {item}<small>{item === "All" ? problems.length : problems.filter(p => p.difficulty === item).length}</small>
            </button>
          ))}
        </div>
        <ul className="library-grid">
          {visible.map(problem => {
            const Icon = icons[problem.id] || Code2;
            return (
              <li key={problem.id}>
                <Link to={`/problem/${problem.id}`} className="library-card">
                  <div className="library-meta"><Icon size={24} /><span data-level={problem.difficulty}>{problem.difficulty}</span></div>
                  <h2>{problem.title}</h2>
                  <p>{problem.description.text}</p>
                  <footer><span>{problem.category}</span><ArrowUpRight size={19} aria-label="Solve problem" /></footer>
                </Link>
              </li>
            );
          })}
        </ul>
      </main>
    </div>
  );
}
