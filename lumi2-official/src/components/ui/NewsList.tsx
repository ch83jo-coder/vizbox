"use client";

import Link from "next/link";
import { useState } from "react";
import { paginate } from "@/lib/paginate";
import styles from "./ui.module.css";

export type NewsRow = {
  slug: string;
  href: string;
  category: string;
  title: string;
  date: string;
};

export function NewsRows({ rows }: { rows: NewsRow[] }) {
  return (
    <ul className={styles.news}>
      {rows.map((n) => (
        <li key={n.slug}>
          <Link href={n.href}>
            <span>{n.date}</span>
            <span>{n.category}</span>
            {n.title}
          </Link>
        </li>
      ))}
    </ul>
  );
}

type Props = {
  rows: NewsRow[];
  labels: { all: string; prevPage: string; nextPage: string };
};

export function NewsList({ rows, labels }: Props) {
  const [category, setCategory] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const categories = [...new Set(rows.map((r) => r.category))];
  const view = paginate(
    rows.filter((r) => !category || r.category === category),
    page,
    10,
  );
  return (
    <>
      <div className={styles.filters}>
        {[null, ...categories].map((c) => (
          <button
            key={c ?? "all"}
            type="button"
            aria-pressed={c === category}
            onClick={() => {
              setCategory(c);
              setPage(1);
            }}
          >
            {c ?? labels.all}
          </button>
        ))}
      </div>
      <NewsRows rows={view.items} />
      {view.pages > 1 && (
        <div className={styles.pager}>
          <button
            type="button"
            disabled={view.current === 1}
            onClick={() => setPage(view.current - 1)}
          >
            {labels.prevPage}
          </button>
          <span aria-live="polite">
            {view.current} / {view.pages}
          </span>
          <button
            type="button"
            disabled={view.current === view.pages}
            onClick={() => setPage(view.current + 1)}
          >
            {labels.nextPage}
          </button>
        </div>
      )}
    </>
  );
}
