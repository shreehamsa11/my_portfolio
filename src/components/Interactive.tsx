"use client";
import { useState } from "react";
import { nav } from "../data/portfolio";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
export function MenuBar() {
  const [open, set] = useState(false);
  return (
    <div
      className="menu"
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          set(false);
          e.currentTarget.querySelector("button")?.focus();
        }
      }}
    >
      <button
        aria-label="More navigation"
        aria-expanded={open}
        onClick={() => set(!open)}
      >
        <span>More</span>
        {open ? <X /> : <Menu />}
      </button>
      {open && (
        <nav onClick={() => set(false)}>
          {Object.entries(nav)
            .slice(0, 10)
            .map(([key, label]) => (
              <a key={key} href={"/" + key}>
                {label}
              </a>
            ))}
        </nav>
      )}
    </div>
  );
}
type Item = {
  title: string;
  description: string;
  slug: string;
  scope: string;
  date?: string;
};
export function Grid({ list, base }: { list: Item[]; base: string }) {
  const [q, search] = useState("");
  const results = list.filter((x) =>
    Object.values(x).join(" ").toLowerCase().includes(q.toLowerCase()),
  );
  return (
    <>
      {base === "research" && (
        <input
          type="search"
          aria-label="Search publications"
          placeholder="Search by title, journal or year"
          value={q}
          onChange={(e) => search(e.target.value)}
        />
      )}
      <div className="cards">
        {results.map((x, i) => (
          <article key={x.slug}>
            <small>
              {x.date || String(i + 1).padStart(2, "0")} · {x.scope}
            </small>
            <h3>{x.title}</h3>
            <p>{x.description}</p>
            <a
              href={"/" + base + "/" + x.slug}
              aria-label={"Read more about " + x.title}
            >
              Read more <ArrowUpRight size={17} />
            </a>
          </article>
        ))}
        {!results.length && <p>No publications found. Try another term.</p>}
      </div>
    </>
  );
}
export function Reveal({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={false}
      whileInView={reduce ? {} : { y: [12, 0], opacity: [0.75, 1] }}
      viewport={{ once: true }}
      transition={{ duration: 0.55 }}
    >
      {children}
    </motion.div>
  );
}
