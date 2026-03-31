import Link from 'next/link';
import { Home, Users, Map, Wrench, Sprout, CalendarDays, Leaf } from 'lucide-react';

export default function Sidebar() {
  const navItems = [
    { name: 'Dashboard', href: '/', icon: Home },
    { name: 'Members', href: '/members', icon: Users },
    { name: 'Garden Plots', href: '/plots', icon: Map },
    { name: 'Tools & Rentals', href: '/tools', icon: Wrench },
    { name: 'Harvests', href: '/harvests', icon: Sprout },
    { name: 'Events', href: '/events', icon: CalendarDays },
  ];

  return (
    <aside className="fixed top-0 left-0 w-64 h-screen bg-green-900 text-white shadow-xl pt-6 px-4 flex flex-col z-50">
      <div className="flex items-center gap-3 px-2 flex-shrink-0 mb-8">
        <div className="bg-white p-2 rounded-lg text-green-700">
          <Leaf className="w-6 h-6" />
        </div>
        <span className="text-xl font-bold tracking-wide">UrbanGreen</span>
      </div>
      
      <div className="flex-1 overflow-y-auto">
        <ul className="space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.name}>
                <Link
                  href={item.href}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-green-800 transition-colors text-green-50"
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{item.name}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="mt-auto pb-6 px-2 text-xs text-green-300 border-t border-green-800 pt-4">
        &copy; {new Date().getFullYear()} DBMS Project
      </div>
    </aside>
  );
}