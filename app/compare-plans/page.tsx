"use client"
import React from 'react'
import { PLAN_FEATURES, PLAN_SUPPORT } from '../../src/lib/plans'

export default function ComparePlansPage() {
  const Row = ({ label, free, personal, teacher }: { label: string; free: boolean; personal: boolean; teacher: boolean }) => (
    <tr className="border-t">
      <td className="p-3 text-sm">{label}</td>
      <td className="p-3 text-center">{free ? '✅' : '❌'}</td>
      <td className="p-3 text-center">{personal ? '✅' : '❌'}</td>
      <td className="p-3 text-center">{teacher ? '✅' : '❌'}</td>
    </tr>
  )

  return (
    <main className="min-h-screen p-6 md:p-10 bg-[#FDFBF7] text-[#374151]">
      <div className="max-w-4xl mx-auto bg-white rounded-lg border border-charcoal/10">
        <div className="p-6 border-b">
          <h1 className="text-xl font-semibold">Plan Comparison</h1>
          <p className="text-sm text-[#6B7280] mt-2">Feature availability across Free, Personal, and Teacher tiers</p>
        </div>
        <div className="p-4">
          <table className="w-full text-sm">
            <thead>
              <tr>
                <th className="text-left p-3">Feature</th>
                <th className="text-center p-3">Free</th>
                <th className="text-center p-3">Personal</th>
                <th className="text-center p-3">Teacher</th>
              </tr>
            </thead>
            <tbody>
              {PLAN_FEATURES.map(f => (
                <Row key={f.key} label={f.label} free={PLAN_SUPPORT.FREE[f.key]} personal={PLAN_SUPPORT.PERSONAL[f.key]} teacher={PLAN_SUPPORT.TEACHER[f.key]} />
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  )
}
