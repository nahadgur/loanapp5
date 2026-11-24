'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Calculator, ArrowLeft } from '@/components/Icons'
import LoanCostExamples from '@/components/LoanCostExamples'
import type { ExampleTerm } from '@/lib/loan-cost'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

export default function TotalCostCalculatorPage() {
  const [amount, setAmount] = useState('5000')
  const [term, setTerm] = useState<ExampleTerm>(null)

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <Header />
      <main className="max-w-5xl mx-auto px-4 py-10">
        <Link href="/" className="inline-flex items-center gap-2 text-gray-600 hover:text-black mb-8 text-sm">
          <ArrowLeft className="w-4 h-4" /> Back to all tools
        </Link>
        <div className="mb-8">
          <Calculator className="w-6 h-6 mb-3" />
          <h1 className="text-3xl md:text-4xl font-serif font-bold mb-3">Loan cost calculator</h1>
          <p className="text-gray-700 max-w-xl">
            See how an approved loan amount turns into cash in your wallet, what you repay, and what counts as a borrowing cost.
            We only calculate products with a documented charge and disbursement breakdown.
          </p>
        </div>
        <section className="bg-gray-50 border border-black p-4 sm:p-6" aria-label="Loan cost examples">
          <LoanCostExamples amount={amount} onAmountChange={setAmount} term={term} onTermChange={setTerm} />
        </section>
        <p className="text-sm text-gray-700 mt-6">
          For another lender, check the amount actually disbursed, the repayment date, the repayment total and all fees on its offer.
          <Link href="/#compare" className="underline ml-1">Browse the lender directory</Link>.
        </p>
        <nav aria-label="Related guides" className="mt-12 flex flex-wrap gap-4 text-sm">
          <Link href="/loan-finder" className="underline">Loan Finder</Link>
          <Link href="/cbk-licensed" className="underline">CBK Licensed Apps</Link>
          <Link href="/crb-check" className="underline">CRB Check</Link>
          <Link href="/sacco-vs-digital" className="underline">SACCO vs Digital Loans</Link>
        </nav>
      </main>
      <Footer />
    </div>
  )
}
