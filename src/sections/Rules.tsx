import { useId, useState } from 'react'
import { StatusIcon } from '../components/Icon'
import { Heading, Section } from '../components/Section'
import { StatusBadge } from '../components/Status'
import { type Age, type Fitting, rules } from '../content/site'
import { Reveal } from '../motion/Reveal'

interface Option<T> {
  value: T
  label: string
  hint?: string
}

function Choice<T extends string>({
  question,
  options,
  value,
  onChange,
}: {
  question: string
  options: Option<T>[]
  value: T
  onChange: (value: T) => void
}) {
  const id = useId()
  return (
    <div>
      <p id={id} className="mb-3 font-semibold">
        {question}
      </p>
      {/* Native radios bring arrow keys and screen reader support with them. */}
      <div role="radiogroup" aria-labelledby={id} className="segment">
        {options.map((option) => (
          <label key={option.value}>
            <input
              type="radio"
              name={id}
              value={option.value}
              checked={option.value === value}
              onChange={() => onChange(option.value)}
            />
            {option.label}
            {option.hint && <small>{option.hint}</small>}
          </label>
        ))}
      </div>
    </div>
  )
}

export function RulesPicker() {
  const [fitting, setFitting] = useState<Fitting>('company')
  const [age, setAge] = useState<Age>('over')
  const rule = rules.matrix.find((r) => r.fitting === fitting && r.age === age)

  return (
    <div className="overflow-hidden rounded-card border border-line bg-card">
      <div className="grid lg:grid-cols-[1fr_1.15fr]">
        <div className="grid content-center gap-8 p-6 sm:p-10">
          <Choice
            question={rules.fitting.question}
            options={rules.fitting.options as Option<Fitting>[]}
            value={fitting}
            onChange={setFitting}
          />
          <Choice
            question={rules.age.question}
            options={rules.age.options as Option<Age>[]}
            value={age}
            onChange={setAge}
          />
        </div>
        <div
          className="border-t border-line p-6 sm:p-10 lg:min-h-[430px] lg:border-t-0 lg:border-l"
          aria-live="polite"
        >
          {rule && (
            <div key={`${fitting}-${age}`} className="rule-result">
              <h3 className="text-headline">{rule.requirement}</h3>
              <ul className="mt-4 space-y-1 text-fg-2">
                {rule.checks.map((check) => (
                  <li key={check}>{check}</li>
                ))}
              </ul>
              <ul className="mt-8 grid gap-5">
                <li className="grid justify-items-start gap-2">
                  <StatusBadge status="ok" />
                  {rule.ok}
                </li>
                {rule.stop && (
                  <li className="grid justify-items-start gap-2">
                    <StatusBadge status="stop" />
                    {rule.stop}
                  </li>
                )}
              </ul>
            </div>
          )}
        </div>
      </div>
      <div className="flex items-start gap-4 bg-[var(--status-stop-tint)] p-6 text-[var(--status-stop-ink)] sm:items-center sm:px-10">
        <span className="mt-1 w-6 flex-none text-[var(--status-stop)] sm:mt-0">
          <StatusIcon name="stop" />
        </span>
        <p>
          <strong className="font-semibold">{rules.always}</strong> {rules.alwaysNote}
        </p>
      </div>
    </div>
  )
}

export function Rules() {
  return (
    <Section labelledBy="rules">
      <div className="wrap">
        <Heading id="rules" eyebrow={rules.eyebrow} title={rules.headline}>
          {rules.lead}
        </Heading>
        <Reveal media className="mt-14">
          <RulesPicker />
        </Reveal>
      </div>
    </Section>
  )
}
