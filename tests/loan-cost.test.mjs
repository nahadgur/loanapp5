// Run with Node 22.18+ (built-in TypeScript stripping).
import assert from 'node:assert/strict'
import test from 'node:test'
import { loanExample, formatExampleKES } from '../lib/loan-cost.ts'

test('Hustler Fund separates a wallet deduction from the cost of credit', () => {
  const { approved, received, savings, interest, facilityFee, upfrontDuty, repayment, creditCost, term } =
    loanExample('hustler-fund', 5000, 14)
  assert.deepEqual({ approved, received, savings, interest, facilityFee, upfrontDuty, repayment, creditCost, term },
    { approved: 5000, received: 4750, savings: 250, interest: 15.34, facilityFee: 0, upfrontDuty: 0, repayment: 5015.34, creditCost: 15.34, term: 14 })
  assert.equal(approved, received + savings)
})

test('M-Shwari subtracts tax at disbursement once and adds only the facility fee to repayment', () => {
  const { received, savings, facilityFee, upfrontDuty, repayment, creditCost, term } = loanExample('mshwari', 5000, 30)
  assert.deepEqual({ received, savings, facilityFee, upfrontDuty, repayment, creditCost, term },
    { received: 4925, savings: 0, facilityFee: 375, upfrontDuty: 75, repayment: 5375, creditCost: 450, term: 30 })
  assert.equal(creditCost, repayment - received)
  assert.equal(loanExample('mshwari', 1000, 30).received, 985) // NCBA's worked example
  assert.equal(loanExample('mshwari', 107, 30).facilityFee, 8.03) // round half a cent up
})

test('exact terms are never clamped or prorated; only explicit product mode uses both standard terms', () => {
  for (const [id, term] of [['hustler-fund', 14], ['mshwari', 30]]) {
    assert.equal(loanExample(id, 5000, null).term, term)
    assert.equal(loanExample(id, 5000, term === 14 ? 30 : 14), null)
    assert.equal(loanExample(id, 5000, 7), null)
    assert.equal(loanExample(id, 5000, 60), null)
  }
})

test('unverified products, invalid amounts and amounts outside published bounds give no estimates', () => {
  for (const amount of [0, 99, NaN, 5000.01, 50001, Infinity]) assert.equal(loanExample('mshwari', amount, null), null)
  assert.equal(loanExample('kcb-mpesa', 5000, null), null)
  assert.equal(loanExample('hustler-fund', 100, 14).approved, 100)
  assert.equal(loanExample('hustler-fund', 50000, 14).approved, 50000)
  assert.equal(formatExampleKES(5015.34), 'KES 5,015.34')
})
