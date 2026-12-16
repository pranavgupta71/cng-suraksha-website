import { useId, useState } from 'react'
import { describeDueDate } from './testDate'

/** Adds 3 years to the last test date, the way PESO certificates do. */
export function DueDate() {
  const id = useId()
  const [value, setValue] = useState('')
  const result = value ? describeDueDate(value, new Date()) : undefined
  return (
    <div
      id="due-date"
      className="grid gap-8 rounded-card border border-line bg-card p-6 sm:p-10 md:grid-cols-2 md:items-center"
    >
      <div>
        <h2 className="text-headline">When is my next test due?</h2>
        <label htmlFor={id} className="mt-6 block font-semibold">
          Date of your last hydro test
        </label>
        <input
          id={id}
          type="date"
          value={value}
          min="2000-01-01"
          onChange={(e) => setValue(e.target.value)}
          className="data mt-2 block min-h-[52px] w-full max-w-[280px] rounded-[14px] border border-[#86868b] bg-white px-4 !text-[17px] text-ink"
        />
        <p className="mt-3 text-caption text-fg-2">
          It is printed on your PESO certificate. This page doesn’t save it.
        </p>
      </div>
      <div aria-live="polite" className="rounded-[20px] bg-paper-2 p-6 sm:p-8">
        {result ? (
          <div key={value} className="rule-result">
            <p className="text-caption text-fg-2">{result.label}</p>
            {result.date && <p className="mt-1 text-headline text-accent">{result.date}</p>}
            <p className="mt-2 text-fg-2">{result.note}</p>
          </div>
        ) : (
          <p className="text-fg-2">
            Pick a date to see when your next test is due. For example, a cylinder tested on 15
            February 2025 is due by 14 February 2028.
          </p>
        )}
      </div>
    </div>
  )
}
