import { useUser } from "@clerk/clerk-react";
import { ArrowRight, ArrowUpRight, Plus, Terminal } from "lucide-react";
import { Link } from "react-router";

export default function WelcomeSection({ onCreateSession }) {
  const { user } = useUser();
  return (
    <section className="studio-hero">
      <div>
        <h1>Welcome back,<br /><em>{user?.firstName || "there"}.</em></h1>
        <div className="studio-actions">
          <button onClick={onCreateSession}><Plus size={18} /> Create session</button>
          <Link to="/problems">Browse problems <ArrowRight size={16} /></Link>
        </div>
      </div>
      <Link className="studio-challenge" to="/problem/two-sum">
        <span className="challenge-caption"><span><Terminal size={16} /> Practice problem</span><ArrowUpRight size={20} /></span>
        <strong>Two Sum</strong>
        <span>Find two numbers that add up to 9.</span>
        <span className="challenge-array">{[2, 7, 11, 15].map((n) => <code key={n}>{n}</code>)}</span>
      </Link>
    </section>
  );
}
