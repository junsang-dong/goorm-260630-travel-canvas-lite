import { Link, useLocation } from 'react-router-dom'
import { MapPin, Plus, Clock } from 'lucide-react'
import { cn } from '../lib/utils'
import { useLang } from '../contexts/LangContext'
import { LANGUAGES } from '../lib/i18n'

export default function Navbar() {
  const { pathname } = useLocation()
  const { lang, changeLang, t } = useLang()

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b border-canvas-100">
      <div className="max-w-2xl mx-auto px-4 h-14 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 font-semibold text-canvas-800">
          <MapPin size={18} className="text-canvas-600" />
          TravelCanvas
        </Link>

        <nav className="flex items-center gap-1">
          {/* Language Switcher */}
          <div className="flex items-center mr-2 rounded-lg border border-canvas-200 overflow-hidden text-xs font-medium">
            {LANGUAGES.map(({ code, label }) => (
              <button
                key={code}
                onClick={() => changeLang(code)}
                className={cn(
                  'px-2.5 py-1.5 transition-colors',
                  lang === code
                    ? 'bg-canvas-800 text-white'
                    : 'text-canvas-500 hover:bg-canvas-50',
                )}
              >
                {label}
              </button>
            ))}
          </div>

          <Link
            to="/timeline"
            className={cn(
              'flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors',
              pathname === '/timeline'
                ? 'bg-canvas-100 text-canvas-800'
                : 'text-canvas-500 hover:text-canvas-800 hover:bg-canvas-50',
            )}
          >
            <Clock size={15} />
            {t.nav.timeline}
          </Link>
          <Link
            to="/write"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium bg-canvas-800 text-white hover:bg-canvas-700 transition-colors"
          >
            <Plus size={15} />
            {t.nav.newTrip}
          </Link>
        </nav>
      </div>
    </header>
  )
}
