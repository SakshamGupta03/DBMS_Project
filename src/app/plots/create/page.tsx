import { supabase } from '@/lib/supabaseClient';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function CreatePlotPage() {
  async function createPlot(formData: FormData) {
    'use server';

    const zone_code = formData.get('zone_code')?.toString();
    const size_sqft = parseInt(formData.get('size_sqft')?.toString() || '0');
    const sunlight_condition = formData.get('sunlight_condition')?.toString();
    const status = formData.get('status')?.toString();

    // Fetch max ID to generate new ID
    const { data: maxRecord } = await supabase
      .from('garden_plot')
      .select('plot_id')
      .order('plot_id', { ascending: false })
      .limit(1)
      .single();
    
    const new_id = (maxRecord?.plot_id || 0) + 1;

    const { error } = await supabase
      .from('garden_plot')
      .insert([
        { 
          plot_id: new_id,
          zone_code,
          size_sqft,
          sunlight_condition,
          status 
        }
      ]);

    if (error) {
      console.error(error);
      // In a real app we'd display this error, but for simplicity we redirect anyway 
      // or redirect to an error page. Let's throw an error that Nextjs catches.
      throw new Error('Failed to create plot');
    }

    revalidatePath('/plots');
    redirect('/plots');
  }

  return (
    <div className="p-8 max-w-2xl mx-auto">
      <Link href="/plots" className="inline-flex items-center text-green-700 hover:text-green-900 mb-6 font-medium">
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to Plots
      </Link>
      
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Add New Garden Plot</h1>

        <form action={createPlot} className="space-y-6">
          <div className="grid grid-cols-2 gap-6">
            <div className="col-span-2 md:col-span-1">
              <label htmlFor="zone_code" className="block text-sm font-medium text-gray-700 mb-2">Zone Code</label>
              <input 
                type="text" 
                id="zone_code" 
                name="zone_code" 
                required 
                placeholder="e.g. A1, B2"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition" 
              />
            </div>
            
            <div className="col-span-2 md:col-span-1">
              <label htmlFor="size_sqft" className="block text-sm font-medium text-gray-700 mb-2">Size (Sq Ft)</label>
              <input 
                type="number" 
                id="size_sqft" 
                name="size_sqft" 
                required 
                min="1"
                placeholder="e.g. 50"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition" 
              />
            </div>

            <div className="col-span-2 md:col-span-1">
              <label htmlFor="sunlight_condition" className="block text-sm font-medium text-gray-700 mb-2">Sunlight Condition</label>
              <select 
                id="sunlight_condition" 
                name="sunlight_condition" 
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition bg-white"
              >
                <option value="Full Sun">Full Sun</option>
                <option value="Partial Sun">Partial Sun</option>
                <option value="Shade">Shade</option>
              </select>
            </div>

            <div className="col-span-2 md:col-span-1">
              <label htmlFor="status" className="block text-sm font-medium text-gray-700 mb-2">Status</label>
              <select 
                id="status" 
                name="status" 
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition bg-white"
              >
                <option value="Available">Available</option>
                <option value="Leased">Leased</option>
                <option value="Maintenance">Maintenance</option>
              </select>
            </div>
          </div>

          <div className="pt-6 border-t border-gray-100 flex justify-end gap-3">
            <Link href="/plots" className="px-5 py-2.5 text-gray-600 font-medium hover:bg-gray-50 rounded-lg transition">
              Cancel
            </Link>
            <button type="submit" className="px-5 py-2.5 bg-green-600 text-white font-medium rounded-lg shadow-sm hover:bg-green-700 transition">
              Create Plot
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}