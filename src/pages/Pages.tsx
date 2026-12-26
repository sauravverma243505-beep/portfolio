import { currentlyLearning, profile, projects, skillGroups } from "../data";

type Nav = (page: string) => void;

export function Home({ go }: { go: Nav }) {
  return (
    <div>
      <p className="font-mono text-sm text-muted">Hello, I'm</p>
      <h1 className="mt-2">{profile.name}</h1>
      <p className="mt-2 font-mono text-lg text-muted">{profile.role} · {profile.location}</p>

      <p className="mt-8">
        I'm a second-year Computer Science Engineering student. I'm learning Java, Python and SQL, practising data structures and algorithms at a beginner level, and building small projects to turn what I learn into something that works.
      </p>

      <div className="mt-8 flex flex-wrap gap-3">
        <button className="btn btn-primary" onClick={() => go("projects")}>View projects</button>
        <a className="btn" href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a>
        <a className="btn" href={profile.leetcode} target="_blank" rel="noreferrer">LeetCode ↗</a>
      </div>

      <section className="mt-16 border-t border-line pt-10">
        <h2>Currently learning</h2>
        <ul className="mt-5 space-y-2">
          {currentlyLearning.map((t) => (
            <li key={t} className="flex gap-3">
              <span className="font-mono text-muted">–</span>
              <span>{t}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12 border-t border-line pt-10">
        <h2>Selected projects</h2>
        <ul className="mt-5 divide-y divide-line border-y border-line">
          {projects.map((p) => (
            <li key={p.title} className="flex flex-wrap items-baseline justify-between gap-2 py-3">
              <span className="font-medium">{p.title}</span>
              <span className="text-sm text-muted">{p.tech.join(" · ")}</span>
            </li>
          ))}
        </ul>
        <button className="link mt-4 font-mono text-sm" onClick={() => go("projects")}>See details →</button>
      </section>
    </div>
  );
}

export function About() {
  return (
    <div>
      <h1>About</h1>
      <div className="mt-6 space-y-5">
        <p>
          I'm {profile.name}, a second-year B.Tech student in Computer Science and Engineering from India. I'm early in my journey and I'd rather be honest about that than overstate it.
        </p>
        <p>
          So far I've been learning Python, Java and SQL, and I'm working through beginner-level data structures and algorithms. I solve easy problems on LeetCode to build the habit of thinking through a problem step by step.
        </p>
        <p>
          My projects are small. They're a Smart Calculator, a Smart Energy Meter and a Students Academic Performance Analysis. I built each one to learn something specific, and I'm still improving them.
        </p>
      </div>

      <section className="mt-12 border-t border-line pt-10">
        <h2>Quick facts</h2>
        <dl className="mt-5 divide-y divide-line border-y border-line text-[16px]">
          {[
            ["Studying", "B.Tech, Computer Science & Engineering"],
            ["Year", "Second year"],
            ["Based in", profile.location],
            ["Focus", "Java, Python, SQL, beginner DSA"],
            ["Looking for", "Learning opportunities, projects to contribute to and internships when I'm ready"],
          ].map(([k, v]) => (
            <div key={k} className="grid gap-1 py-3 sm:grid-cols-[140px_1fr] sm:gap-6">
              <dt className="font-mono text-sm text-muted">{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}

export function Projects() {
  return (
    <div>
      <h1>Projects</h1>
      <p className="mt-4 text-muted">
        Three learning projects. More code is on my{" "}
        <a className="link" href={profile.github} target="_blank" rel="noreferrer">GitHub</a>.
      </p>

      <div className="mt-10 space-y-6">
        {projects.map((p, i) => (
          <article key={p.title} className="card">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="text-xl">
                <span className="mr-2 font-normal text-muted">{String(i + 1).padStart(2, "0")}</span>
                {p.title}
              </h2>
              <span className="text-sm text-muted">{p.status}</span>
            </div>
            <p className="mt-3">{p.summary}</p>
            <ul className="mt-4 space-y-1.5 text-[16px] text-muted">
              {p.points.map((pt) => (
                <li key={pt} className="flex gap-3">
                  <span>–</span>
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
            <div className="mt-5 flex flex-wrap gap-2">
              {p.tech.map((t) => (
                <span key={t} className="tag">{t}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

export function Skills() {
  return (
    <div>
      <h1>Skills</h1>
      <p className="mt-4 text-muted">
        Labels describe where I really am, not where I'd like to be. I'm learning all of this.
      </p>

      <div className="mt-10 space-y-10">
        {skillGroups.map((g) => (
          <section key={g.title}>
            <h2>{g.title}</h2>
            <ul className="mt-4 divide-y divide-line border-y border-line">
              {g.items.map((s) => (
                <li key={s.name} className="grid gap-1 py-4 sm:grid-cols-[220px_1fr] sm:gap-6">
                  <div>
                    <div className="font-medium">{s.name}</div>
                    <div className="font-mono text-xs text-muted">{s.level}</div>
                  </div>
                  <p className="text-[16px] text-muted">{s.note}</p>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <p className="mt-10 text-[16px]">
        My <a className="link" href={profile.leetcode} target="_blank" rel="noreferrer">LeetCode profile</a> shows my DSA practice as it happens.
      </p>
    </div>
  );
}
