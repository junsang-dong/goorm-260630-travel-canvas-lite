import { useState } from 'react'
import { Sparkles, Loader2, Wand2 } from 'lucide-react'
import { useLang } from '../contexts/LangContext'
import { generateStoryDraft } from '../services/openai'
import {
  DRAFT_COUNTRIES,
  DRAFT_TIMES,
  DRAFT_SEASONS,
  DRAFT_WEATHERS,
  getDraftLabel,
} from '../lib/draftOptions'

export default function StoryDraftGenerator({ onGenerated, disabled }) {
  const { lang, t } = useLang()
  const [country, setCountry] = useState('')
  const [timeOfDay, setTimeOfDay] = useState('morning')
  const [season, setSeason] = useState('spring')
  const [weather, setWeather] = useState('sunny')
  const [place, setPlace] = useState('')
  const [items, setItems] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleGenerate() {
    if (!country) {
      setError(t.write.draftSelectCountry)
      return
    }

    setError('')
    setLoading(true)

    try {
      const countryLabel = getDraftLabel(
        DRAFT_COUNTRIES.find((c) => c.value === country),
        lang,
      )
      const draft = await generateStoryDraft({
        country: countryLabel,
        timeOfDay: getDraftLabel(DRAFT_TIMES.find((o) => o.value === timeOfDay), lang),
        season: getDraftLabel(DRAFT_SEASONS.find((o) => o.value === season), lang),
        weather: getDraftLabel(DRAFT_WEATHERS.find((o) => o.value === weather), lang),
        place,
        items,
        lang,
      })
      onGenerated(draft.title, draft.content)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const selectClass =
    'w-full text-sm text-canvas-700 bg-white border border-canvas-200 rounded-lg px-3 py-2 disabled:opacity-40'

  return (
    <div className="bg-canvas-50 rounded-xl border border-canvas-100 p-4 space-y-4">
      <div>
        <div className="flex items-center gap-2 mb-1">
          <Wand2 size={15} className="text-canvas-600" />
          <h2 className="text-sm font-semibold text-canvas-800">{t.write.draftTitle}</h2>
        </div>
        <p className="text-xs text-canvas-500">{t.write.draftDesc}</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="col-span-2 sm:col-span-1">
          <label className="block text-xs text-canvas-500 mb-1">{t.write.draftCountry}</label>
          <select
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            disabled={disabled || loading}
            className={selectClass}
          >
            <option value="">{t.write.draftSelectCountry}</option>
            {DRAFT_COUNTRIES.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {getDraftLabel(opt, lang)}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-xs text-canvas-500 mb-1">{t.write.draftTime}</label>
          <select
            value={timeOfDay}
            onChange={(e) => setTimeOfDay(e.target.value)}
            disabled={disabled || loading}
            className={selectClass}
          >
            {DRAFT_TIMES.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {getDraftLabel(opt, lang)}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-xs text-canvas-500 mb-1">{t.write.draftSeason}</label>
          <select
            value={season}
            onChange={(e) => setSeason(e.target.value)}
            disabled={disabled || loading}
            className={selectClass}
          >
            {DRAFT_SEASONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {getDraftLabel(opt, lang)}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-xs text-canvas-500 mb-1">{t.write.draftWeather}</label>
          <select
            value={weather}
            onChange={(e) => setWeather(e.target.value)}
            disabled={disabled || loading}
            className={selectClass}
          >
            {DRAFT_WEATHERS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {getDraftLabel(opt, lang)}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-3">
        <div>
          <label className="block text-xs text-canvas-500 mb-1">{t.write.draftPlace}</label>
          <input
            type="text"
            value={place}
            onChange={(e) => setPlace(e.target.value)}
            placeholder={t.write.draftPlacePlaceholder}
            disabled={disabled || loading}
            className="input-field text-sm"
          />
        </div>
        <div>
          <label className="block text-xs text-canvas-500 mb-1">{t.write.draftItems}</label>
          <input
            type="text"
            value={items}
            onChange={(e) => setItems(e.target.value)}
            placeholder={t.write.draftItemsPlaceholder}
            disabled={disabled || loading}
            className="input-field text-sm"
          />
        </div>
      </div>

      {error && <p className="text-xs text-red-600">{error}</p>}

      <button
        onClick={handleGenerate}
        disabled={disabled || loading}
        className="btn-secondary w-full justify-center text-sm disabled:opacity-40"
      >
        {loading ? (
          <>
            <Loader2 size={15} className="animate-spin" />
            {t.write.draftGenerating}
          </>
        ) : (
          <>
            <Sparkles size={15} />
            {t.write.draftGenerate}
          </>
        )}
      </button>
    </div>
  )
}
