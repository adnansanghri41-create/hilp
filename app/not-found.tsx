import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return <main className="flex min-h-[70vh] items-center justify-center bg-[#f8f9f6] px-6 text-center"><div><p className="eyebrow">404 · Page not found</p><h1 className="serif mt-4 text-5xl text-[#173b30]">A little off course.</h1><p className="mx-auto mt-4 max-w-md text-sm leading-6 text-[#7b877f]">The page you are looking for may have moved or may not exist.</p><Link href="/" className="btn-primary mt-8"><ArrowLeft size={15}/> Return home</Link></div></main>;
}
