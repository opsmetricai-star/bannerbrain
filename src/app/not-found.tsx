import Link from "next/link";
export default function NotFound() {
  return (<div className="grid min-h-screen place-items-center px-4 text-center"><div><h1 className="h1">404</h1><p className="lead mt-3">That page does not exist.</p><Link href="/" className="mt-6 inline-block font-semibold text-brand underline">Return to the homepage</Link></div></div>);
}
