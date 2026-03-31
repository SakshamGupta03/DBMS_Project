import { supabase } from '@/lib/supabaseClient';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default async function CreateRentalPage() {
  const { data: members } = await supabase.from('member').select('member_id, first_name, last_name');
  const { data: tools } = await supabase.from('tool').select('tool_id, tool_name, condition_status').eq('condition_status', 'Excellent').or('condition_status.eq.Good');

  async function createRental(formData: FormData) {
    'use server';

    const tool_id = parseInt(formData.get('tool_id')?.toString() || '0');
    const member_id = parseInt(formData.get('member_id')?.toString() || '0');
    // Set due date to 7 days from now
    const due_date = new Date();
    due_date.setDate(due_date.getDate() + 7);

    const { data: maxRecord } = await supabase
      .from('tool_rental')
      .select('rental_id')
      .order('rental_id', { ascending: false })
      .limit(1)
      .single();
    
    const new_id = (maxRecord?.rental_id || 0) + 1;

    const { error } = await supabase
      .from('tool_rental')
      .insert([
        {
          rental_id: new_id,
          due_date: due_date.toISOString().split('T')[0]
        }
      ]);

    if (error) {
      console.error(error);
      throw new Error('Failed to create rental: ' + error.message);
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
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Checkout Tool</h1>

        <form action={createRental} className="space-y-6">
          <div className="grid grid-cols-2 gap-6">
            
            <div className="col-span-2">
              <label htmlFor="tool_id" className="block text-sm font-medium text-gray-700 mb-2">Select Tool (Available & Good Condition)</label>
              <select id="tool_id" name="tool_id" required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none bg-white">
                <option value="">Select tool...</option>
                {tools?.map((t: any) => (
                  <option key={t.tool_id} value={t.tool_id}>{t.tool_name} - {t.condition_status}</option>
                ))}
              </select>
            </div>

             <div className="col-span-2">
              <label htmlFor="member_id" className="block text-sm font-medium text-gray-700 mb-2">Member Borrowing</label>
              <select id="member_id" name="member_id" required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none bg-white">
                <option value="">Select member...</option>
                {members?.map((m: any) => (
                  <option key={m.member_id} value={m.member_id}>{m.first_name} {m.last_name}</option>
                ))}
              </select>
            </div>

          </div>

          <div className="pt-6 border-t border-gray-100 flex justify-end gap-3">
            <Link href="/tools" className="px-5 py-2.5 text-gray-600 font-medium hover:bg-gray-50 rounded-lg transition">
              Cancel
            </Link>
            <button type="submit" className="px-5 py-2.5 bg-green-600 text-white font-medium rounded-lg shadow-sm hover:bg-green-700 transition">
              Complete Checkout
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}