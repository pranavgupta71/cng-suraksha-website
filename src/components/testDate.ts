export interface DueDateResult {
  label: string
  date?: string
  note: string
}

/** Certificates run for 3 years, ending the day before: 15/02/2025 is due 14/02/2028. */
export function nextTestDate(lastTest: string): Date | undefined {
  const [y, m, d] = lastTest.split('-').map(Number)
  if (!y || !m || !d || y < 1900) return undefined
  return new Date(y + 3, m - 1, d - 1)
}

const format = (date: Date) =>
  new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }).format(date)

export function describeDueDate(lastTest: string, now: Date): DueDateResult {
  const due = nextTestDate(lastTest)
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  if (!due) return { label: 'Check the date', note: 'Enter a full date, with day, month and year.' }

  const tested = new Date(due.getFullYear() - 3, due.getMonth(), due.getDate())
  if (tested >= today) {
    return { label: 'Check the date', note: 'The last test date can’t be in the future.' }
  }
  const date = format(due)
  if (due < today) {
    return {
      label: 'Your test was due by',
      date,
      note: 'Visit a PESO-approved test centre before your next fill.',
    }
  }
  return {
    label: 'Your next test is due by',
    date,
    note: 'Your certificate has the final word, so check the date printed on it.',
  }
}
