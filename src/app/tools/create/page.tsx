import { supabase } from '@/lib/supabaseClient';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function CreateToolPage() {
  async function createTool(formData: FormData) {
    'use server';

    const tool_name = formData.get('tool_name')?.toString();
    const category = formData.get('category')?.toString();
    const condition_status = formData.get('condition_status')?.toString();
    
    const { data: maxRecord } = await supabase
      .from('tool')
      .select('tool_id')
      .order('tool_id', { ascending: false })
      .limit(1)
      .single();
    
    const new_id = (maxRecord?.tool_id || 0) + 1;

    const { error } = await supabase
      .from('tool')
      .insert([
        { 
          tool_id: new_id,
          tool_name,
          category,
          condition_status,
          purchase_date: new Date().toISOString().split('T')[0]
        }
      ]);

    if (error) {
      console.error(error);
      throw new Error('Failed to create tool: ' + error.message);
    }

    revalidatePath('/tools');
    redirect('/tools');
  }

  return (
    <div className="p-8 max-w-2xl mx-auto">
      <Link href="/tools" className="inline-flex items-center text-green-700 hover:text-green-900 mb-6 font-medium">
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to Tools
      </Link>
      
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Add New Tool to Inventory</h1>

        <form action={createTool} className="space-y-6">
          <div className="grid grid-cols-2 gap-6">
            <div className="col-span-2">
              <label htmlFor="tool_name" className="block text-sm font-medium text-gray-700 mb-2">Tool Name (e.g. Heavy Duty Shovel)</label>
              <input type="text" id="tool_name" name="tool_name" required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none" />
            </div>
            
            <div className="col-span-2 md:col-span-1">
              <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-2">Category</label>
              <select id="category" name="category" required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none bg-white">
                <option value="Hand Tool">Hand Tool</option>
                <option value="Power Tool">Power Tool</option>
                <option value="Irrigation">Irrigation</option>
                <option value="Wheelbarrow">Wheelbarrow</option>
                <option value="Safety Gear">Safety Gear</option>
              </select>
            </div>

            <div className="col-span-2 md:col-span-1">
              <label htmlFor="condition_status" className="block text-sm font-medium text-gray-700 mb-2">Condition</label>
              <select id="condition_status" name="condition_status" required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none bg-white">
                <option value="Excellent">Excellent (New)</option>
                <option value="Good">Good (Usable)</option>
                <option value="Fair">Fair (Needs Maintenance)</option>
                <option value="Poor">Poor (Replace Soon)</option>
              </select>
            </div>
          </div>

          <div className="pt-6 border-t border-gray-100 flex justify-end gap-3">
            <Link href="/tools" className="px-5 py-2.5 text-gray-600 font-medium hover:bg-gray-50 rounded-lg transition">
              Cancel
            </Link>
            <button type="submit" className="px-5 py-2.5 bg-green-600 text-white font-medium rounded-lg shadow-sm hover:bg-green-700 transition">
              Add Tool
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}