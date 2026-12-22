import { notFound } from "next/navigation";

/** 言語の下にある未知のパスを、その言語の 404 で受ける */
export default function CatchAll() {
  notFound();
}
