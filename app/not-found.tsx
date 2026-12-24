import Link from "next/link";

export default function NotFound() {
  return (
    <main className="nf">
      <h1>Not in the ledger.</h1>
      <Link href="/">Back to the start</Link>
    </main>
  );
}
