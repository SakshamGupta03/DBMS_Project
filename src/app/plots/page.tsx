import { supabase } from '@/lib/supabaseClient';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

export default async function PlotsPage() {
  const { data: plots, error } = await supabase
    .from('garden_plot')
    .select('*')
    .order('plot_id', { ascending: true });

  if (error) {
    return (
      <div className="p-8 text-red-600">
        Error loading plots: {error.message}
      </div>
    );
  }

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-green-900">Garden Plots</h1>
        <Link href="/plots/create" className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition">
          + Add New Plot
        </Link>
      </div>

      <div className="bg-white shadow rounded-lg overflow-hidden border border-gray-200">
        <table className="min-w-full divide-y border-collapse">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Plot ID</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Zone Code</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Size (SqFt)</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Sunlight Condition</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {plots && plots.length > 0 ? (
              plots.map((plot) => (
                <tr key={plot.plot_id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">#{plot.plot_id}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{plot.zone_code}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{plot.size_sqft}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{plot.sunlight_condition || 'N/A'}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                      plot.status === 'Available' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                    }`}>
                      {plot.status || 'Available'}
                    </span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5} className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 text-center">
                  No garden plots found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
