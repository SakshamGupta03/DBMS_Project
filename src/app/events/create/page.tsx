import { supabase } from '@/lib/supabaseClient';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function CreateEventPage() {
  async function createEvent(formData: FormData) {
    'use server';

    const title = formData.get('title')?.toString();
    const description = formData.get('description')?.toString();
    const capacity = parseInt(formData.get('capacity')?.toString() || '0');
    // Combine date and time
    const date = formData.get('date')?.toString();
    const time = formData.get('time')?.toString();
    const date_time = `${date}T${time}:00`;

    const { data: maxRecord } = await supabase
      .from('event')
      .select('event_id')
      .order('event_id', { ascending: false })
      .limit(1)
      .single();
    
    const new_id = (maxRecord?.event_id || 0) + 1;

    const { error } = await supabase
      .from('event')
      .insert([
        { 
          event_id: new_id,
          title,
          description,
          capacity,
          date_time
        }
      ]);

    if (error) {
      console.error(error);
      throw new Error('Failed to create event: ' + error.message);
    }

    revalidatePath('/events');
    redirect('/events');
  }

  return (
    <div className="p-8 max-w-2xl mx-auto">
      <Link href="/events" className="inline-flex items-center text-green-700 hover:text-green-900 mb-6 font-medium">
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to Events
      </Link>
      
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Schedule New Event</h1>

        <form action={createEvent} className="space-y-6">
          <div className="grid grid-cols-2 gap-6">
            
            <div className="col-span-2">
              <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">Event Title</label>
              <input type="text" id="title" name="title" required placeholder="e.g., Spring Planting Workshop" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none" />
            </div>

            <div className="col-span-2 md:col-span-1">
              <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-2">Date</label>
              <input type="date" id="date" name="date" required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none" />
            </div>

            <div className="col-span-2 md:col-span-1">
              <label htmlFor="time" className="block text-sm font-medium text-gray-700 mb-2">Time</label>
              <input type="time" id="time" name="time" required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none" />
            </div>

            <div className="col-span-2">
              <label htmlFor="capacity" className="block text-sm font-medium text-gray-700 mb-2">Maximum Capacity</label>
              <input type="number" id="capacity" name="capacity" min="1" required placeholder="e.g., 30" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none" />
            </div>

            <div className="col-span-2">
              <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">Description</label>
              <textarea id="description" name="description" rows={4} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none resize-none" placeholder="Provide details about the event..."></textarea>
            </div>

          </div>

          <div className="pt-6 border-t border-gray-100 flex justify-end gap-3">
            <Link href="/events" className="px-5 py-2.5 text-gray-600 font-medium hover:bg-gray-50 rounded-lg transition">
              Cancel
            </Link>
            <button type="submit" className="px-5 py-2.5 bg-green-600 text-white font-medium rounded-lg shadow-sm hover:bg-green-700 transition">
              Create Event
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}