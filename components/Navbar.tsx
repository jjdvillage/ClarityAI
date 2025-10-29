import Link from "next/link";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <span className="inline-block text-gray-900">
            <img src="/logo.svg" alt="ClarityAI" className="h-6" />
          </span>
        </Link>
        <nav className="hidden md:flex items-center gap-6 text-sm">
          <Link href="#features" className="hover:underline">Features</Link>
          <Link href="#pricing" className="hover:underline">Pricing</Link>
          <Link href="#faq" className="hover:underline">FAQ</Link>
          <Link href="/dashboard" className="btn bg-gray-900 text-white">Open App</Link>
        </nav>
        <Link href="/dashboard" className="md:hidden btn bg-gray-900 text-white">App</Link>
      </div>
    </header>
  );
}