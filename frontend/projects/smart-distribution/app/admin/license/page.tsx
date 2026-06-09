"use client";

import { useState, useEffect } from "react";

interface License {
  id: string;
  tenantId: string;
  plan: {
    name: string;
    price: number;
    billingCycle: string;
  };
  startDate: string;
  endDate: string;
  isActive: boolean;
  autoRenew: boolean;
}

export default function LicensePage() {
  const [licenses, setLicenses] = useState<License[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLicenses();
  }, []);

  const fetchLicenses = async () => {
    try {
      const res = await fetch("/api/admin/license");
      const data = await res.json();
      setLicenses(data.licenses || []);
    } catch (error) {
      console.error("Error fetching licenses:", error);
    } finally {
      setLoading(false);
    }
  };

  const toggleAutoRenew = async (id: string, autoRenew: boolean) => {
    try {
      await fetch(`/api/admin/license/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ autoRenew: !autoRenew }),
      });
      fetchLicenses();
    } catch (error) {
      console.error("Error updating license:", error);
    }
  };

  const getDaysRemaining = (endDate: string) => {
    const end = new Date(endDate);
    const now = new Date();
    const diff = Math.ceil((end.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
    return diff;
  };

  if (loading) return <div className="p-6">Loading...</div>;

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">License Management</h1>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Tenant ID</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Plan</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Start Date</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">End Date</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Days Left</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Auto Renew</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {licenses.map((license) => {
              const daysLeft = getDaysRemaining(license.endDate);
              return (
                <tr key={license.id}>
                  <td className="px-6 py-4 text-sm">{license.tenantId.slice(0, 8)}...</td>
                  <td className="px-6 py-4 text-sm">
                    {license.plan.name}
                    <span className="text-gray-500 ml-2">
                      (${license.plan.price}/{license.plan.billingCycle})
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm">{new Date(license.startDate).toLocaleDateString()}</td>
                  <td className="px-6 py-4 text-sm">{new Date(license.endDate).toLocaleDateString()}</td>
                  <td className="px-6 py-4 text-sm">
                    <span className={`${daysLeft < 7 ? 'text-red-600 font-bold' : daysLeft < 30 ? 'text-yellow-600' : 'text-green-600'}`}>
                      {daysLeft} days
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm">
                    <span className={`px-2 py-1 rounded text-xs ${license.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                      {license.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm">
                    <button
                      onClick={() => toggleAutoRenew(license.id, license.autoRenew)}
                      className={`px-3 py-1 rounded text-xs ${license.autoRenew ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700'}`}
                    >
                      {license.autoRenew ? 'ON' : 'OFF'}
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
