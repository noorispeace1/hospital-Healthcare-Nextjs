"use client";

import { useAllPayments } from "@/hooks";
import HealthcareLoader from "@/components/ui/HealthcareLoader";
import { CreditCard, DollarSign } from "lucide-react";

export default function AdminPaymentsPage() {
  const { data: paymentsRes, isLoading } = useAllPayments({ limit: 50 });
  const payments = paymentsRes?.data || [];

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
          Financial Transactions
        </h1>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          Live record of consultation fee payments, bKash transactions, and refunds.
        </p>
      </div>

      <div className="border border-zinc-200 dark:border-zinc-800 rounded-xl overflow-hidden bg-white dark:bg-zinc-900 shadow-xs">
        <div className="overflow-x-auto">
          {isLoading ? (
            <HealthcareLoader compact label="Loading payment transactions..." />
          ) : payments.length === 0 ? (
            <div className="p-8 text-center text-sm text-zinc-500">No payment transactions recorded yet.</div>
          ) : (
            <table className="w-full min-w-[680px] text-left text-sm">
              <thead className="bg-zinc-50 dark:bg-zinc-800/50 text-zinc-500 text-xs uppercase tracking-wider border-b border-zinc-200 dark:border-zinc-800">
                <tr>
                  <th className="py-3 px-4">Transaction / Payment ID</th>
                  <th className="py-3 px-4">Amount</th>
                  <th className="py-3 px-4">Patient</th>
                  <th className="py-3 px-4">Doctor</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
                {payments.map((p) => (
                  <tr key={p.id} className="hover:bg-zinc-50/50 dark:hover:bg-zinc-800/40">
                    <td className="py-3.5 px-4 font-mono text-xs text-zinc-600 dark:text-zinc-300">
                      {p.transactionId || p.id.slice(0, 16)}
                    </td>
                    <td className="py-3.5 px-4 font-bold text-zinc-900 dark:text-zinc-100">
                      {p.amount} BDT
                    </td>
                    <td className="py-3.5 px-4 text-xs">
                      {p.appointment?.patient?.name || "Patient"}
                    </td>
                    <td className="py-3.5 px-4 text-xs text-blue-600 dark:text-blue-400">
                      {p.appointment?.doctor?.name || "Doctor"}
                    </td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`px-2 py-0.5 text-xs font-bold rounded-full ${
                          p.status === "PAID"
                            ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300"
                            : p.status === "REFUNDED"
                            ? "bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-300"
                            : "bg-zinc-100 text-zinc-800 dark:bg-zinc-800 dark:text-zinc-300"
                        }`}
                      >
                        {p.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-xs text-zinc-500">
                      {new Date(p.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
