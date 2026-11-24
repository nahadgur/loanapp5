'use client'

import { useId } from 'react'
import { formatExampleKES as kes, loanExample, LOAN_EXAMPLES, type ExampleTerm } from '@/lib/loan-cost'

interface Props {
  amount: string
  onAmountChange: (value: string) => void
  term: ExampleTerm
  onTermChange: (value: ExampleTerm) => void
}

export default function LoanCostExamples({ amount, onAmountChange, term, onTermChange }: Props) {
  const inputId = useId()
  const value = Number(amount)
  const isValid = Number.isInteger(value) && value >= 100 && value <= 50000

  return (
    <div className="space-y-5">
      <div>
        <label className="block text-sm font-semibold mb-1" htmlFor={inputId}>Approved loan amount (KES)</label>
        <input id={inputId} type="number" min={100} max={50000} step={1} value={amount}
          aria-invalid={!isValid} onChange={e => onAmountChange(e.target.value)}
          className="w-full px-3 py-2 border border-black bg-white font-mono text-xl" />
      </div>
      <fieldset>
        <legend className="text-sm font-semibold mb-2">Loan term</legend>
        <div className="flex flex-wrap gap-2">
          {([null, 14, 30] as const).map(days => (
            <button key={days ?? 'standard'} type="button" aria-pressed={term === days}
              onClick={() => onTermChange(days)}
              className={`px-3 py-2 text-xs border border-black ${term === days ? 'bg-black text-white' : 'bg-white text-gray-900'}`}>
              {days === null ? 'Each product’s standard term' : `${days} days`}
            </button>
          ))}
        </div>
      </fieldset>

      {!isValid ? <p role="status" className="text-sm text-red-700">Enter a whole amount from KES 100 to KES 50,000.</p> : (
        <div className="grid gap-3 sm:grid-cols-2" aria-live="polite">
          {LOAN_EXAMPLES.map(product => {
            const result = loanExample(product.id, value, term)
            return (
              <article key={product.id} className="border border-black bg-white p-4">
                <h2 className="font-serif font-bold text-lg">{product.name}</h2>
                <p className="text-xs text-gray-600 mb-3">{product.term}-day standard term</p>
                {result ? (
                  <dl className="space-y-1 text-sm">
                    <div className="flex justify-between gap-2"><dt>Approved</dt><dd>{kes(result.approved)}</dd></div>
                    <div className="flex justify-between gap-2"><dt>Cash to wallet</dt><dd>{kes(result.received)}</dd></div>
                    {result.savings > 0 && <div className="flex justify-between gap-2"><dt>Transferred to savings (not a fee)</dt><dd>{kes(result.savings)}</dd></div>}
                    {result.interest > 0 && <div className="flex justify-between gap-2"><dt>Estimated interest (8% a year)</dt><dd>{kes(result.interest)}</dd></div>}
                    {result.facilityFee > 0 && <div className="flex justify-between gap-2"><dt>Facility fee due at repayment (7.5%)</dt><dd>{kes(result.facilityFee)}</dd></div>}
                    {result.upfrontDuty > 0 && <div className="flex justify-between gap-2"><dt>Upfront excise duty (20% of fee)</dt><dd>{kes(result.upfrontDuty)}</dd></div>}
                    <div className="flex justify-between gap-2 border-t border-gray-200 pt-1"><dt>Estimated repayment</dt><dd className="font-bold">{kes(result.repayment)}</dd></div>
                    <div className="flex justify-between gap-2"><dt>Estimated credit cost</dt><dd className="font-bold">{kes(result.creditCost)}</dd></div>
                  </dl>
                ) : (
                  <p className="text-sm text-gray-700">No estimate for the selected term. This product’s standard term is {product.term} days.</p>
                )}
                <a href={product.source} className="mt-3 inline-block underline text-xs">{product.sourceLabel}</a>
                {product.id === 'mshwari' && (
                  <a href="https://ncbagroup.com/wp-content/uploads/sites/2/securepdfs/2025/02/M-Shwari-Key-Facts-Revised-08-March-2024.pdf"
                    className="mt-2 block underline text-xs">NCBA’s 30-day term and product limits</a>
                )}
              </article>
            )
          })}
        </div>
      )}
      <p className="text-xs text-gray-600 leading-relaxed">
        These are on-time estimates before any separate mobile-money transaction charges, late charges or rollovers.
        Hustler Fund interest uses an illustrative 365-day year. Confirm your actual limits, disbursement and repayment in the provider’s offer.
        The examples are not ranked: compare the same term and the same cash received before deciding.
      </p>
    </div>
  )
}
