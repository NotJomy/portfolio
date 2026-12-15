const OPTIONS = [
  { code: 'es', short: 'ES', name: 'Español' },
  { code: 'en', short: 'EN', name: 'English' },
]

export default function LanguageSwitch({ lang, onChange, label }) {
  return (
    <div className="lang-switch" role="group" aria-label={label}>
      {OPTIONS.map((option) => (
        <button
          key={option.code}
          type="button"
          lang={option.code}
          className="lang-switch__option"
          aria-label={`${option.name} (${option.short})`}
          aria-pressed={lang === option.code}
          onClick={() => onChange(option.code)}
        >
          {option.short}
        </button>
      ))}
    </div>
  )
}
