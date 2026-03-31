import Link from 'next/link';
import { supabase } from '@/lib/supabaseClient';
import { Users, Map, Wrench, Sprout, TrendingUp, AlertCircle } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default async function Home() {
  // Fetch overview statistics for the dashboard
  const [{ count: memberCount }, { count: plotCount }, { count: activeRentals }, { data: recentHarvests }] = await Promise.all([
    supabase.from('member').select('*', { count: 'exact', head: true }),
    supabase.from('garden_plot').select('*', { count: 'exact', head: true }).eq('status', 'Available'),
    supabase.from('tool_rental').select('*', { count: 'exact', head: true }).is('return_time', null),
    supabase.from('harvest_log').select('weight_kg').order('harvest_date', { ascending: false }).limit(30)
  ]);

  const totalHarvestWeight = recentHarvests?.reduce((sum, h) => sum + (h.weight_kg || 0), 0) || 0;

  const statCards = [
    { title: 'Total Members', value: memberCount || 0, icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
    { title: 'Available Plots', value: plotCount || 0, icon: Map, color: 'text-green-600', bg: 'bg-green-50' },
    { title: 'Active Tool Rentals', value: activeRentals || 0, icon: Wrench, color: 'text-orange-600', bg: 'bg-orange-50' },
    { title: 'Recent Harvest (kg)', value: totalHarvestWeight.toFixed(1), icon: TrendingUp, color: 'text-purple-600', bg: 'bg-purple-50' },
  ];

  return (
    <div className="p-8 md:p-12 w-full max-w-7xl mx-auto space-y-10">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">
            Dashboard Overview
          </h1>
          <p className="mt-2 text-lg text-gray-500">
            Welcome back to UrbanGreen Management System
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/plots/create" className="px-5 py-2.5 bg-green-600 text-white font-medium rounded-lg shadow hover:bg-green-700 transition">
            + New Plot
          </Link>
          <Link href="/members/create" className="px-5 py-2.5 bg-white border border-gray-300 text-gray-700 font-medium rounded-lg shadow-sm hover:bg-gray-50 transition">
            Add Member
          </Link>
        </div>
      </div>

      {/* Quick Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center space-x-4">
              <div className={`p-4 rounded-xl ${stat.bg} ${stat.color}`}>
                <Icon className="w-8 h-8" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500">{stat.title}</p>
                <h3 className="text-3xl font-bold text-gray-900 mt-1">{stat.value}</h3>
              </div>
            </div>
          );
        })}
      </div>

      {/* Modules Section */}
      <h2 className="text-2xl font-bold text-gray-900 pt-4 border-t border-gray-200">Management Modules</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-green-50 to-white p-6 rounded-2xl shadow-sm border border-green-100 hover:shadow-md transition">
          <Sprout className="w-8 h-8 text-green-600 mb-4" />
          <h2 className="text-xl font-bold text-gray-900 mb-2">Harvests & Crops</h2>
          <p className="text-gray-600 mb-6 font-medium text-sm leading-relaxed">
            Record community yields and analyze productivity across garden zones.
          </p>
          <div className="flex gap-3">
            <Link href="/harvests" className="text-green-700 font-semibold text-sm hover:text-green-800">
              View All &rarr;
            </Link>
            <Link href="/harvests/create" className="text-gray-500 font-medium text-sm hover:text-gray-700">
              + Log Harvest
            </Link>
          </div>
        </div>

        <div className="bg-gradient-to-br from-blue-50 to-white p-6 rounded-2xl shadow-sm border border-blue-100 hover:shadow-md transition">
          <Users className="w-8 h-8 text-blue-600 mb-4" />
          <h2 className="text-xl font-bold text-gray-900 mb-2">Memberships</h2>
          <p className="text-gray-600 mb-6 font-medium text-sm leading-relaxed">
            Manage gardener details, subscription renewals, and contact lists.
          </p>
          <div className="flex gap-3">
            <Link href="/members" className="text-blue-700 font-semibold text-sm hover:text-blue-800">
              View All &rarr;
            </Link>
            <Link href="/members/create" className="text-gray-500 font-medium text-sm hover:text-gray-700">
              + Add Member
            </Link>
          </div>
        </div>

        <div className="bg-gradient-to-br from-orange-50 to-white p-6 rounded-2xl shadow-sm border border-orange-100 hover:shadow-md transition">
          <Wrench className="w-8 h-8 text-orange-600 mb-4" />
          <h2 className="text-xl font-bold text-gray-900 mb-2">Equipment Library</h2>
          <p className="text-gray-600 mb-6 font-medium text-sm leading-relaxed">
            Check in/out communal tools and track asset maintenance conditions.
          </p>
          <div className="flex gap-3">
            <Link href="/tools" className="text-orange-700 font-semibold text-sm hover:text-orange-800">
              View All &rarr;
            </Link>
            <Link href="/tools/rent" className="text-gray-500 font-medium text-sm hover:text-gray-700">
              + New Checkout
            </Link>
          </div>
        </div>
      </div>
      
    </div>
  );
}
