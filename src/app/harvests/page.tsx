import { supabase } from '@/lib/supabaseClient';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

export default async function HarvestsPage() {
  const { data: harvests, error } = await supabase
    .from('harvest_log')
    .select(`
      log_id,
      harvest_date,
      weight_kg,
      quality_rating,
      member ( first_name, last_name ),
      garden_plot ( zone_code ),
      crop_catalog ( crop_name )
    `)
    .order('harvest_date', { ascending: false });

  if (error) {
    return <div className="p-8 text-red-600">Error loading harvest data.</div>;
  }

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-green-900">Harvest Logs</h1>
        <Link href="/harvests/create" className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition">
          + Log Harvest
        </Link>
      </div>

      <div className="bg-white shadow rounded-lg overflow-hidden border border-gray-200">
        <table className="min-w-full divide-y border-collapse">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Crop</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Yield (kg)</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Quality (1-5)</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Member</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Plot Zone</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {harvests && harvests.length > 0 ? (
              harvests.map((log: any) => (
                <tr key={log.log_id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {new Date(log.harvest_date).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-green-700">
                    {log.crop_catalog?.crop_name || 'Unknown Crop'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{log.weight_kg} kg</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {'⭐'.repeat(log.quality_rating || 0)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {log.member ? `${log.member.first_name} ${log.member.last_name}` : 'Unknown'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {log.garden_plot?.zone_code || 'N/A'}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={6} className="px-6 py-4 text-center text-sm text-gray-500">No harvests logged yet.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
