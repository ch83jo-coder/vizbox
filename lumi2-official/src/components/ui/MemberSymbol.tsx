import type { Member } from "@/lib/content/schema";

export function MemberSymbol({
  symbol,
  className,
}: {
  symbol: Member["symbol"];
  className?: string;
}) {
  return (
    <svg className={className} viewBox="0 0 48 48" aria-hidden="true">
      {symbol === "crescent_moon" ? (
        <path
          fill="currentColor"
          d="M27 6a18 18 0 1 0 15 27A15 15 0 1 1 27 6z"
        />
      ) : (
        <>
          <circle cx="24" cy="24" r="9" fill="currentColor" />
          <path
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            d="M24 4v7M24 37v7M4 24h7M37 24h7M9.9 9.9l4.9 4.9M33.2 33.2l4.9 4.9M9.9 38.1l4.9-4.9M33.2 14.8l4.9-4.9"
          />
        </>
      )}
    </svg>
  );
}
