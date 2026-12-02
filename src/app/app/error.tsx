"use client";
export default function Error({ reset }: { reset: () => void }) {
  return <div className="panel text-center"><h1 className="text-2xl">This screen could not load</h1><p className="mt-2 text-muted">Check your connection and try again.</p><button className="btn btn-primary mt-4" onClick={reset}>Try again</button></div>;
}
