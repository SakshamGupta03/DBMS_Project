import { supabase } from '@/lib/supabaseClient';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default async function CreateMemberPage() {
  // Fetch referential data for dropdowns
  const { data: locations } = await supabase.from('location').select('zip_code, city');
  const { data: membershipTypes } = await supabase.from('membership_type').select('type_id, title');

  async function createMember(formData: FormData) {
    'use server';

    const first_name = formData.get('first_name')?.toString();
    const last_name = formData.get('last_name')?.toString();
    const email = formData.get('email')?.toString();
    const phone = formData.get('phone')?.toString();
    const zip_code = formData.get('zip_code')?.toString() || null;
    const form_mem = formData.get('type_id')?.toString();

    // Default to first option if not provided properly (basic handling)
    const type_id = form_mem ? parseInt(form_mem) : 1;

    const { data: maxRecord } = await supabase
      .from('member')
      .select('member_id')
      .order('member_id', { ascending: false })
      .limit(1)
      .single();
    
    const new_id = (maxRecord?.member_id || 0) + 1;

    const { error } = await supabase
      .from('member')
      .insert([
        { 
          member_id: new_id,
          first_name,
          last_name,
          email,
          phone,
          zip_code,
          type_id,
          join_date: new Date().toISOString().split('T')[0]
        }
      ]);

    if (error) {
      console.error(error);
      throw new Error('Failed to create member');
    }

    revalidatePath('/members');
    redirect('/members');
  }

  return (
    <div className="p-8 max-w-2xl mx-auto">
      <Link href="/members" className="inline-flex items-center text-green-700 hover:text-green-900 mb-6 font-medium">
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to Members
      </Link>
      
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Register New Member</h1>

        <form action={createMember} className="space-y-6">
          <div className="grid grid-cols-2 gap-6">
            <div className="col-span-2 md:col-span-1">
              <label htmlFor="first_name" className="block text-sm font-medium text-gray-700 mb-2">First Name</label>
              <input type="text" id="first_name" name="first_name" required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none" />
            </div>
            
            <div className="col-span-2 md:col-span-1">
              <label htmlFor="last_name" className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
              <input type="text" id="last_name" name="last_name" required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none" />
            </div>

            <div className="col-span-2">
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
              <input type="email" id="email" name="email" required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none" />
            </div>

            <div className="col-span-2 md:col-span-1">
              <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
              <input type="text" id="phone" name="phone" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none" />
            </div>

            <div className="col-span-2 md:col-span-1">
              <label htmlFor="zip_code" className="block text-sm font-medium text-gray-700 mb-2">Location Zone</label>
              <select id="zip_code" name="zip_code" required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none bg-white">
                {locations?.map((loc: any) => (
                  <option key={loc.zip_code} value={loc.zip_code}>{loc.city} ({loc.zip_code})</option>
                ))}
              </select>
            </div>

            <div className="col-span-2">
              <label htmlFor="type_id" className="block text-sm font-medium text-gray-700 mb-2">Membership Tier</label>
              <select id="type_id" name="type_id" required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none bg-white">
                {membershipTypes?.map((mem: any) => (
                  <option key={mem.type_id} value={mem.type_id}>{mem.title}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="pt-6 border-t border-gray-100 flex justify-end gap-3">
            <Link href="/members" className="px-5 py-2.5 text-gray-600 font-medium hover:bg-gray-50 rounded-lg transition">
              Cancel
            </Link>
            <button type="submit" className="px-5 py-2.5 bg-blue-600 text-white font-medium rounded-lg shadow-sm hover:bg-blue-700 transition">
              Register Member
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}