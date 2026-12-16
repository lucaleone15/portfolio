import { Breadcrumbs } from '../Breadcrumbs';
import { useEffect, useMemo, useState } from "react";
import { motion } from "motion/react";
import { Cancel01Icon, Search01Icon } from "@hugeicons/core-free-icons";
import { Icon } from "../Icon";
import { ProjectCard } from "../ProjectCard";
import { useProjects } from "../../content/ContentContext";
import { filterProjects, type KindGroup } from "../../content/projectSearch";
import { useLanguage } from "../../context/LanguageContext";

const KINDS: { id: KindGroup; fr: string; en: string }[] = [
  { id: "pro", fr: "Pro", en: "Work" },
  { id: "perso", fr: "Perso", en: "Personal" },
  { id: "academique", fr: "Académique", en: "Academic" },
];

/** The filters as written in the address (?q=&cat=&type=), so a filtered list can be shared */
function readQuery() {
  const sp = new URLSearchParams(window.location.search);
  const type = sp.get("type") ?? "";
  return {
    q: sp.get("q") ?? "",
    cat: sp.get("cat") ?? "",
    kind: (KINDS.some((k) => k.id === type) ? type : "") as KindGroup | "",
  };
}

/** /projets, /en/projects: every project, with a search and two rows of filters */
export function ProjectsPage() {
  const { lang, t } = useLanguage();
  const projects = useProjects();
  // Starts empty, like the prerendered page; the address's filters are read once mounted
  const [{ q, cat, kind }, setFilters] = useState<{
    q: string;
    cat: string;
    kind: KindGroup | "";
  }>({ q: "", cat: "", kind: "" });
  const [ready, setReady] = useState(false);
  const set = (
    patch: Partial<{ q: string; cat: string; kind: KindGroup | "" }>,
  ) => setFilters((f) => ({ ...f, ...patch }));
  useEffect(() => {
    setFilters(readQuery());
    setReady(true);
  }, []);

  // Mirror the filters in the address without adding history entries
  useEffect(() => {
    if (!ready) return;
    const sp = new URLSearchParams();
    if (q.trim()) sp.set("q", q.trim());
    if (cat) sp.set("cat", cat);
    if (kind) sp.set("type", kind);
    const search = sp.toString();
    const url =
      window.location.pathname +
      (search ? `?${search}` : "") +
      window.location.hash;
    if (
      url !==
      window.location.pathname + window.location.search + window.location.hash
    ) {
      window.history.replaceState(window.history.state, "", url);
    }
  }, [ready, q, cat, kind]);

  const categories = useMemo(
    () => Array.from(new Set(projects.map((p) => p.category).filter(Boolean))),
    [projects],
  );
  const shown = useMemo(
    () =>
      filterProjects(projects, {
        q,
        cat: cat || undefined,
        kind: kind || undefined,
      }),
    [projects, q, cat, kind],
  );
  const filtered = Boolean(q.trim() || cat || kind);
  const fr = lang === "fr";

  // The rows' labels share a width, so both rows of chips start at the same place
  const label =
    "shrink-0 sm:w-24 text-xs font-bold uppercase tracking-[0.12em] text-neutral-500 dark:text-[#A1A1AA]";
  const chip = (active: boolean) =>
    `font-sans text-xs sm:text-sm px-4 py-2 rounded-full cursor-pointer font-bold active:scale-[0.97] transition-colors ${
      active
        ? "bg-neutral-900 text-white dark:bg-white dark:text-black"
        : "border border-black/10 dark:border-white/15 text-neutral-700 dark:text-[#D4D4D8] hover:border-[var(--accent)] hover:text-[var(--accent)]"
    }`;

  return (
    <main id="main-content" className="relative z-10 pt-16 sm:pt-20">
      <section
        id="projets"
        className="py-20 sm:py-28 bg-[#F9F9FB] dark:bg-[#0A0A0C] transition-colors duration-300"
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <Breadcrumbs items={[{ label: t("projects.title") }]} className="mb-8 sm:mb-10" />
          {/* Page header, same as About and Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-baseline justify-between gap-4 border-b border-black/[0.08] dark:border-white/[0.08] pb-6 mb-10"
          >
            <h1 className="text-3xl sm:text-4xl lg:text-5xl text-neutral-900 dark:text-white tracking-tight font-extrabold">
              {t("projects.title")}
            </h1>
            <p
              className="text-sm font-semibold text-neutral-500 dark:text-[#A1A1AA]"
              aria-live="polite"
            >
              {filtered
                ? fr
                  ? `${shown.length} sur ${projects.length} projets`
                  : `${shown.length} of ${projects.length} projects`
                : fr
                  ? `${projects.length} projets`
                  : `${projects.length} projects`}
            </p>
          </motion.div>

          {/* Search, then the categories and the types */}
          <div className="mb-12 space-y-4">
            <label className="relative block max-w-xl">
              <span className="sr-only">
                {fr ? "Rechercher un projet" : "Search projects"}
              </span>
              <Icon
                icon={Search01Icon}
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400"
              />
              <input
                type="search"
                value={q}
                onChange={(e) => set({ q: e.target.value })}
                placeholder={
                  fr
                    ? "Rechercher un projet, un outil…"
                    : "Search a project, a tool…"
                }
                className="w-full h-12 pl-12 pr-12 rounded-full bg-white dark:bg-white/[0.05] border border-black/10 dark:border-white/15 text-base text-neutral-900 dark:text-white placeholder:text-neutral-400 outline-none focus:border-[var(--accent)] transition-colors [&::-webkit-search-cancel-button]:hidden"
              />
              {q && (
                <button
                  type="button"
                  onClick={() => set({ q: "" })}
                  aria-label={fr ? "Effacer la recherche" : "Clear the search"}
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full inline-flex items-center justify-center text-neutral-500 hover:text-[var(--accent)] hover:bg-black/[0.05] dark:hover:bg-white/[0.06] cursor-pointer"
                >
                  <Icon icon={Cancel01Icon} className="w-4 h-4" />
                </button>
              )}
            </label>
            {/* Two different filters: each row has its own label, and a rule between them */}
            <div
              role="group"
              aria-labelledby="filtre-domaine"
              className="flex flex-col sm:flex-row sm:items-baseline gap-3 sm:gap-5 pt-2"
            >
              <span id="filtre-domaine" className={label}>
                {fr ? "Domaine" : "Field"}
              </span>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  aria-pressed={!cat}
                  onClick={() => set({ cat: "" })}
                  className={chip(!cat)}
                >
                  {fr ? "Tous les domaines" : "All fields"}
                </button>
                {categories.map((c) => (
                  <button
                    key={c}
                    type="button"
                    aria-pressed={cat === c}
                    onClick={() => set({ cat: cat === c ? "" : c })}
                    className={chip(cat === c)}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
            <div
              role="group"
              aria-labelledby="filtre-type"
              className="flex flex-col sm:flex-row sm:items-baseline gap-3 sm:gap-5 pt-4 border-t border-black/[0.08] dark:border-white/[0.08]"
            >
              <span id="filtre-type" className={label}>
                {fr ? "Type" : "Kind"}
              </span>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  aria-pressed={!kind}
                  onClick={() => set({ kind: "" })}
                  className={chip(!kind)}
                >
                  {fr ? "Tous les types" : "All kinds"}
                </button>
                {KINDS.map((k) => (
                  <button
                    key={k.id}
                    type="button"
                    aria-pressed={kind === k.id}
                    onClick={() => set({ kind: kind === k.id ? "" : k.id })}
                    className={chip(kind === k.id)}
                  >
                    {k[lang]}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <h2 className="sr-only">{fr ? "Liste des projets" : "List of projects"}</h2>
          {shown.length ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
              {shown.map((project, idx) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{
                    duration: 0.5,
                    delay: (idx % 2) * 0.12,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  <ProjectCard project={project} />
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="py-20 flex flex-col items-center gap-6 text-center">
              <p className="text-xl sm:text-2xl font-bold text-neutral-900 dark:text-white">
                {fr ? "Aucun projet ne correspond." : "No project matches."}
              </p>
              <button
                type="button"
                onClick={() => setFilters({ q: "", cat: "", kind: "" })}
                className="glass font-sans px-5 py-2.5 rounded-full text-sm font-bold text-neutral-900 dark:text-white cursor-pointer active:scale-[0.97]"
              >
                {fr ? "Tout afficher" : "Show everything"}
              </button>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
