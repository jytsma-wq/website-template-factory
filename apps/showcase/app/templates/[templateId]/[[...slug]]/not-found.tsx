import { Container } from "@website-template-factory/ui";
import Link from "next/link";

export default function TemplateNotFound() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <Container className="py-16">
        <Link className="text-sm font-semibold text-sky-300" href="/">
          Back to showcase
        </Link>
        <div className="mt-16 max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-wide text-slate-400">404</p>
          <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-6xl">
            This template page is not available.
          </h1>
          <p className="mt-5 text-lg leading-8 text-slate-300">
            The requested preview route is either not part of the current template contract or has
            not been implemented yet.
          </p>
        </div>
      </Container>
    </main>
  );
}
