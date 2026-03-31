import { supabase } from '@/lib/supabaseClient';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default async function CreateHarvestPage() {
  const { data: members } = await supabase.from('member').select('member_id, first_name, last_name');
  const { data: plots } = await supabase.from('garden_plot').select('plot_id, zone_code');
  const { data: crops } = await supabase.from('crop_catalog').select('crop_id, crop_name');

  async function createHarvest(formData: FormData) {
    'use server';

    const member_id = parseInt(formData.get('member_id')?.toString() || '0');
    const plot_id = parseInt(formData.get('plot_id')?.toString() || '0');
    const crop_id = parseInt(formData.get('crop_id')?.toString() || '0');
    const weight_kg = parseFloat(formData.get('weight_kg')?.toString() || '0');
    const quality_rating = parseInt(formData.get('quality_rating')?.toString() || '3');

    const { data: maxRecord } = await supabase
      .from('harvest_log')
      .select('log_id')
      .order('log_id', { ascending: false })
      .limit(1)
      .single();
    
    const new_id = (maxRecord?.log_id || 0) + 1;

    const { error } = await supabase
      .from('harvest_log')
      .insert([
        {
          log_id: new_id,
          weight_kg,
          quality_rating,
          harvest_date: new Date().toISOString().split('T')[0]
        }
      ]);

    if (error) {
      console.error(error);
      throw new Error('Failed to create harvest: ' + error.message);
    }

    revalidatePath('/harvests');
    redirect('/harvests');
  }

  return (
    <div className="p-8 max-w-2xl mx-auto">
      <Link href="/harvests" className="inline-flex items-center text-green-700 hover:text-green-900 mb-6 font-medium">
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to Harvests
      </Link>
      
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Log New Harvest</h1>

        <form action={createHarvest} className="space-y-6">
          <div className="grid grid-cols-2 gap-6">
            
            <div className="col-span-2">
              <label htmlFor="member_id" className="block text-sm font-medium text-gray-700 mb-2">Harvester (Member)</label>
              <select id="member_id" name="member_id" required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none bg-white">
                <option value="">Select a member...</option>
                {members?.map((m: any) => (
                  <option key={m.member_id} value={m.member_id}>{m.first_name} {m.last_name}</option>
                ))}
              </select>
            </div>
            
            <div className="col-span-2 md:col-span-1">
              <label htmlFor="plot_id" className="block text-sm font-medium text-gray-700 mb-2">Garden Plot</label>
              <select id="plot_id" name="plot_id" required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none bg-white">
                <option value="">Select plot...</option>
                {plots?.map((p: any) => (
                  <option key={p.plot_id} value={p.plot_id}>Plot #{p.plot_id} (Zone {p.zone_code})</option>
                ))}
              </select>
            </div>

            <div className="col-span-2 md:col-span-1">
              <label htmlFor="crop_id" className="block text-sm font-medium text-gray-700 mb-2">Crop</label>
              <select id="crop_id" name="crop_id" required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none bg-white">
                <option value="">Select crop...</option>
                {crops?.map((c: any) => (
                  <option key={c.crop_id} value={c.crop_id}>{c.crop_name}</option>
                ))}
              </select>
            </div>

            <div className="col-span-2 md:col-span-1">
              <label htmlFor="weight_kg" className="block text-sm font-medium text-gray-700 mb-2">Weight Yield (kg)</label>
              <input type="number" step="0.1" id="weight_kg" name="weight_kg" required placeholder="0.0" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none" />
            </div>

            <div className="col-span-2 md:col-span-1">
              <label htmlFor="quality_rating" className="block text-sm font-medium text-gray-700 mb-2">Quality (1-5)</label>
              <input type="number" min="1" max="5" id="quality_rating" name="quality_rating" required defaultValue="5" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none" />
            </div>

          </div>

          <div className="pt-6 border-t border-gray-100 flex justify-end gap-3">
            <Link href="/harvests" className="px-5 py-2.5 text-gray-600 font-medium hover:bg-gray-50 rounded-lg transition">
              Cancel
            </Link>
            <button type="submit" className="px-5 py-2.5 bg-green-600 text-white font-medium rounded-lg shadow-sm hover:bg-green-700 transition">
              Log Harvest
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}