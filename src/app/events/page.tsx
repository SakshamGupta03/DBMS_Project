import { supabase } from '@/lib/supabaseClient';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

export default async function EventsPage() {
  const { data: events, error } = await supabase
    .from('event')
    .select(`
      event_id,
      title,
      date_time,
      description,
      capacity
    `)
    .order('date_time', { ascending: true });

  if (error) {
    return <div className="p-8 text-red-600">Error loading events data.</div>;
  }

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-green-900">Community Events</h1>
        <Link href="/events/create" className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition">
          + Schedule Event
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {events && events.length > 0 ? (
          events.map((event: any) => (
            <div key={event.event_id} className="bg-white rounded-lg shadow-md border border-green-100 p-6 flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-semibold text-green-800 mb-2">{event.title}</h3>
                <div className="text-sm text-gray-500 mb-4 flex items-center space-x-2">
                  <span>📅</span>
                  <span>{new Date(event.date_time).toLocaleString()}</span>
                </div>
                <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                  {event.description}
                </p>
                <div className="text-sm font-medium text-gray-700 mb-4">
                  Capacity: {event.capacity} people
                </div>
              </div>
              <button className="w-full bg-green-50 text-green-700 border border-green-200 py-2 rounded hover:bg-green-100 transition font-medium">
                View Registrations
              </button>
            </div>
          ))
        ) : (
          <div className="col-span-3 text-center py-12 text-gray-500 bg-white rounded-lg border border-gray-200">
            No upcoming events found.
          </div>
        )}
      </div>
    </div>
  );
}
