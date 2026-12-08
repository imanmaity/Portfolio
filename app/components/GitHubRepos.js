"use client";
import { useEffect, useMemo, useState } from "react";
import { spot, unspot } from "./SpotGrid";

const norm = (s) => String(s || "").toLowerCase().replace(/[^a-z0-9]/g, "");
const pretty = (s) => s.replace(/[-_]+/g, " ");
const ago = (iso) => {
  const d = Math.max(0, Math.floor((Date.now() - new Date(iso)) / 864e5));
  if (d < 1) return "today";
  if (d < 31) return `${d}d ago`;
  if (d < 365) return `${Math.floor(d / 30)}mo ago`;
  return `${Math.floor(d / 365)}y ago`;
};

// Loads every public, non-fork repo for `user` straight from GitHub.
export default function GitHubRepos({ user, skip = [] }) {
  const [state, setState] = useState({ status: "loading", repos: [] });
  const [lang, setLang] = useState("All");

  useEffect(() => {
    if (!user) {
      setState({ status: "off", repos: [] });
      return;
    }
    let dead = false;
    fetch(`https://api.github.com/users/${user}/repos?per_page=100&sort=updated`)
      .then((r) => {
        if (!r.ok) throw new Error(String(r.status));
        return r.json();
      })
      .then((data) => {
        if (dead) return;
        const skipSet = new Set(skip.map(norm));
        const repos = data.filter((r) => !r.fork && !skipSet.has(norm(r.name)));
        setState({ status: "ok", repos });
      })
      .catch(() => !dead && setState({ status: "error", repos: [] }));
    return () => {
      dead = true;
    };
  }, [user, skip]);

  const langs = useMemo(
    () => ["All", ...new Set(state.repos.map((r) => r.language).filter(Boolean))],
    [state.repos]
  );
  const shown = state.repos.filter((r) => lang === "All" || r.language === lang);

  if (state.status === "off") return null;

  return (
    <div className="repos">
      <div className="repos__head">
        <h3 className="repos__title">
          More on GitHub
          {state.status === "ok" && <span className="count">{state.repos.length}</span>}
        </h3>
        {langs.length > 2 && (
          <div className="filters" role="tablist" aria-label="Filter by language">
            {langs.map((l) => (
              <button key={l} className={l === lang ? "is-on" : ""} onClick={() => setLang(l)}>
                {l}
              </button>
            ))}
          </div>
        )}
      </div>

      {state.status === "loading" && (
        <div className="grid">
          {[0, 1, 2].map((i) => (
            <div key={i} className="card skeleton" />
          ))}
        </div>
      )}

      {state.status === "error" && (
        <p className="muted">
          Couldn't load repositories right now.{" "}
          <a className="u" href={`https://github.com/${user}`} target="_blank" rel="noopener noreferrer">
            Browse them on GitHub ↗
          </a>
        </p>
      )}

      {state.status === "ok" && state.repos.length === 0 && (
        <p className="muted">No other public repositories yet.</p>
      )}

      {state.status === "ok" && (
        <div className="grid" onMouseMove={spot} onMouseLeave={unspot}>
          {shown.map((r) => (
            <article key={r.id} className="card card--repo">
              <div className="chips">
                {r.language && <span>{r.language}</span>}
                {r.stargazers_count > 0 && <span>★ {r.stargazers_count}</span>}
                <span>{ago(r.pushed_at)}</span>
              </div>
              <h4>{pretty(r.name)}</h4>
              <p>{r.description || "No description yet."}</p>
              <div className="card__links">
                {r.homepage && (
                  <a href={r.homepage} target="_blank" rel="noopener noreferrer">
                    Live <i>↗</i>
                  </a>
                )}
                <a href={r.html_url} target="_blank" rel="noopener noreferrer">
                  Code <i>↗</i>
                </a>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
