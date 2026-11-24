export const LOAN_EXAMPLES = [
  {
    id: 'hustler-fund',
    name: 'Hustler Fund Personal Loan',
    term: 14,
    source: 'https://www.hustlerfund.go.ke/personal-loan',
    sourceLabel: 'Hustler Fund personal-loan terms',
  },
  {
    id: 'mshwari',
    name: 'M-Shwari',
    term: 30,
    source: 'https://ncbagroup.com/wp-content/uploads/sites/2/securepdfs/2025/02/CHANGE-OF-EXCISE-DUTY-COLLECTION-PROCESS-FAQs.pdf',
    sourceLabel: 'NCBA fees and excise duty',
  },
] as const

export type ExampleTerm = 14 | 30 | null

export function loanExample(id: string, approved: number, term: ExampleTerm) {
  const product = LOAN_EXAMPLES.find(item => item.id === id)
  if (!product || (term !== null && term !== product.term) || !Number.isInteger(approved) || approved < 100 || approved > 50000) {
    return null
  }

  // A savings transfer is owned by the borrower. It reduces cash disbursed,
  // but is not interest, tax or a fee.
  // Keep wallet arithmetic in whole cents so boundary amounts do not lose a cent.
  const principalCents = approved * 100
  const savingsCents = id === 'hustler-fund' ? approved * 5 : 0
  const interestCents = id === 'hustler-fund' ? Math.round(approved * 8 * product.term / 365) : 0
  const facilityFeeCents = id === 'mshwari' ? Math.round(approved * 75 / 10) : 0
  const dutyCents = Math.round(facilityFeeCents / 5)

  return {
    ...product,
    approved,
    received: (principalCents - savingsCents - dutyCents) / 100,
    savings: savingsCents / 100,
    interest: interestCents / 100,
    facilityFee: facilityFeeCents / 100,
    upfrontDuty: dutyCents / 100,
    repayment: (principalCents + interestCents + facilityFeeCents) / 100,
    creditCost: (interestCents + facilityFeeCents + dutyCents) / 100,
  }
}

const displayKES = new Intl.NumberFormat('en-KE', { maximumFractionDigits: 2 })
export const formatExampleKES = (amount: number) => `KES ${displayKES.format(amount)}`
