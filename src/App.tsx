import { useEffect, useState } from "react";
import { profile } from "./data";
import { About, Home, Projects, Skills } from "./pages/Pages";
import Contact from "./pages/Contact";

const pages = ["home", "about", "projects", "skills", "contact"] as const;
type Page = (typeof pages)[number];

function readHash(): Page {
  const h = window.location.hash.replace("#/", "").replace("#", "");
  return (pages as readonly string[]).includes(h) ? (h as Page) : "home";
}

export default function App() {
  const [page, setPage] = useState<Page>(readHash);

  useEffect(() => {
    const onHash = () => {
      setPage(readHash());
      window.scrollTo({ top: 0 });
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const go = (p: string) => {
    window.location.hash = `#/${p}`;
  };

  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b border-line bg-paper">
        <div className="mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-x-6 gap-y-3 px-6 py-4">
          <a href="#/home" className="font-mono text-[15px] font-semibold">
            {profile.name.toLowerCase()}<span className="text-muted">.dev</span>
          </a>
          <nav aria-label="Main" className="flex flex-wrap gap-x-5 gap-y-1">
            {pages.map((p) => (
              <a
                key={p}
                href={`#/${p}`}
                aria-current={page === p ? "page" : undefined}
                className={`font-mono text-sm capitalize border-b py-1 transition-colors ${
                  page === p
                    ? "border-ink text-ink"
                    : "border-transparent text-muted hover:text-ink"
                }`}
              >
                {p}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-14 md:py-20">
        {page === "home" && <Home go={go} />}
        {page === "about" && <About />}
        {page === "projects" && <Projects />}
        {page === "skills" && <Skills />}
        {page === "contact" && <Contact />}
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-3 px-6 py-6 text-sm text-muted">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <span className="flex gap-5">
            <a className="link" href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
            <a className="link" href={profile.leetcode} target="_blank" rel="noreferrer">LeetCode</a>
            <a className="link" href={`mailto:${profile.email}`}>Email</a>
          </span>
        </div>
      </footer>
    </div>
  );
}
