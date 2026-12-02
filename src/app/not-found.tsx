import Link from "next/link";
export default function NotFound() {
  return (<div className="grid min-h-screen place-items-center px-4 text-center"><div><h1 className="h1">404</h1><p className="lead mt-3">That page does not exist.</p><Link href="/" className="btn btn-primary mt-6">Back home</Link></div></div>);
}
