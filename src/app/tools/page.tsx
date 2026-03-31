import { supabase } from '@/lib/supabaseClient';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

export default async function ToolsPage() {
  const { data: tools, error: toolError } = await supabase
    .from('tool')
    .select('*')
    .order('tool_id', { ascending: true });

  const { data: rentals, error: rentalError } = await supabase
    .from('tool_rental')
    .select(`
      rental_id,
      checkout_time,
      return_time,
      due_date,
      tool ( tool_name ),
      member ( first_name, last_name )
    `)
    .order('checkout_time', { ascending: false });

  if (toolError || rentalError) {
    return (
      <div className="p-8 text-red-600">
        Error loading data.
      </div>
    );
  }

  return (
    <div className="p-8 max-w-6xl mx-auto space-y-12">
      {/* Tools Inventory Section */}
      <section>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-bold text-green-900">Tool Inventory</h2>
          <Link href="/tools/create" className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition">
            + Add Tool
          </Link>
        </div>

        <div className="bg-white shadow rounded-lg overflow-hidden border border-gray-200">
          <table className="min-w-full divide-y border-collapse">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Condition</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Purchased</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {tools && tools.length > 0 ? (
                tools.map((tool) => (
                  <tr key={tool.tool_id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">#{tool.tool_id}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{tool.tool_name}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{tool.category}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                        tool.condition_status === 'Good' || tool.condition_status === 'Excellent' 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-red-100 text-red-800'
                      }`}>
                        {tool.condition_status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {tool.purchase_date ? new Date(tool.purchase_date).toLocaleDateString() : 'N/A'}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="px-6 py-4 text-center text-sm text-gray-500">No tools found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Active Rentals Section */}
      <section>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-bold text-green-900">Tool Rentals</h2>
          <Link href="/tools/rentals/create" className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition">
            + New Rental
          </Link>
        </div>

        <div className="bg-white shadow rounded-lg overflow-hidden border border-gray-200">
          <table className="min-w-full divide-y border-collapse">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Rental ID</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tool</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Member</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Checkout</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {rentals && rentals.length > 0 ? (
                rentals.map((rental: any) => (
                  <tr key={rental.rental_id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">#{rental.rental_id}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{rental.tool?.tool_name || 'Unknown Tool'}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {rental.member ? `${rental.member.first_name} ${rental.member.last_name}` : 'Unknown'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {new Date(rental.checkout_time).toLocaleString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      {rental.return_time ? (
                        <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-gray-100 text-gray-800">
                          Returned
                        </span>
                      ) : (
                        <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-yellow-100 text-yellow-800">
                          Checked Out (Due: {new Date(rental.due_date).toLocaleDateString()})
                        </span>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="px-6 py-4 text-center text-sm text-gray-500">No rental history found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
