export type Stage = "preview" | "production";

/** 明示的に production を指定しない限りプレビュー扱い(noindex・承認前表示) */
export function resolveStage(value: string | undefined): Stage {
  return value === "production" ? "production" : "preview";
}

export type Publishable = {
  status: string;
  published_at: string | null;
  rights_status?: "pending" | "cleared";
};

export function isPublished(item: Publishable, now: Date): boolean {
  return (
    item.status === "published" &&
    item.published_at !== null &&
    new Date(item.published_at) <= now &&
    item.rights_status !== "pending"
  );
}

/** 本番は公開済みのみ。プレビューは審査中・承認済みも見せる(下書きと取り下げは常に非表示) */
export function isVisible(item: Publishable, stage: Stage, now: Date): boolean {
  if (isPublished(item, now)) return true;
  return stage === "preview" && ["review", "approved"].includes(item.status);
}
