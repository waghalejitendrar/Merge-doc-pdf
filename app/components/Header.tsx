import Link from 'next/link';

export default function Header() {
  return (
    <header className="w-full bg-white shadow-sm">
      <nav className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-6">
        <Link href="/" className="font-bold text-lg">Home</Link>
        <Link href="/admin" className="hover:underline">Admin</Link>
        <Link href="/users" className="hover:underline">Users</Link>
        <Link href="/shopping" className="hover:underline">Shopping</Link>
        <Link href="/about" className="hover:underline">About</Link>
        <Link href="/contact" className="hover:underline">Contact</Link>
      </nav>
    </header>
  );
}
