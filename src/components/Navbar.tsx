import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="bg-green-800 text-white shadow-md">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="font-bold text-xl tracking-tight flex items-center gap-2">
            🌱 UrbanGreen
          </Link>
          <div className="flex space-x-1 sm:space-x-4">
            <Link href="/members" className="hover:bg-green-700 px-3 py-2 rounded transition">Members</Link>
            <Link href="/plots" className="hover:bg-green-700 px-3 py-2 rounded transition">Plots</Link>
            <Link href="/tools" className="hover:bg-green-700 px-3 py-2 rounded transition">Tools</Link>
            <Link href="/harvests" className="hover:bg-green-700 px-3 py-2 rounded transition">Harvests</Link>
            <Link href="/events" className="hover:bg-green-700 px-3 py-2 rounded transition">Events</Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
