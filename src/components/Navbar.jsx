import { Link, useLocation } from 'react-router-dom'
import { MapPin, Plus, Clock, LogOut } from 'lucide-react'
import { cn } from '../lib/utils'
import { useLang } from '../contexts/LangContext'
import { useAuth } from '../contexts/AuthContext'
import { LANGUAGES } from '../lib/i18n'

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" aria-hidden="true">
      <path
        fill="currentColor"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
      />
      <path
        fill="currentColor"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="currentColor"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      />
      <path
        fill="currentColor"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      />
    </svg>
  )
}

export default function Navbar() {
  const { pathname } = useLocation()
  const { lang, changeLang, t } = useLang()
  const { user, loading, signInWithGoogle, signOut } = useAuth()

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b border-canvas-100">
      <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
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
            <span className="hidden sm:inline">{t.nav.timeline}</span>
          </Link>
          <Link
            to="/write"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium bg-canvas-800 text-white hover:bg-canvas-700 transition-colors"
          >
            <Plus size={15} />
            <span className="hidden sm:inline">{t.nav.newTrip}</span>
          </Link>

          {!loading && (
            <div className="flex items-center ml-1 pl-2 border-l border-canvas-200">
              {user ? (
                <button
                  onClick={signOut}
                  className="flex items-center gap-1.5 px-2 py-1.5 rounded-lg text-xs font-medium text-canvas-600 hover:text-canvas-800 hover:bg-canvas-50 transition-colors"
                  title={t.nav.signOut}
                >
                  {user.photoURL ? (
                    <img
                      src={user.photoURL}
                      alt={user.displayName ?? ''}
                      className="w-6 h-6 rounded-full border border-canvas-200"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <div className="w-6 h-6 rounded-full bg-canvas-200 flex items-center justify-center text-[10px] font-medium text-canvas-600">
                      {(user.displayName ?? user.email ?? '?')[0].toUpperCase()}
                    </div>
                  )}
                  <span className="hidden md:inline max-w-[7rem] truncate">
                    {user.displayName ?? user.email}
                  </span>
                  <LogOut size={13} className="shrink-0" />
                  <span className="hidden sm:inline">{t.nav.signOut}</span>
                </button>
              ) : (
                <button
                  onClick={signInWithGoogle}
                  className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium border border-canvas-200 text-canvas-700 hover:bg-canvas-50 transition-colors"
                >
                  <GoogleIcon />
                  <span className="hidden sm:inline">{t.nav.signInWithGoogle}</span>
                </button>
              )}
            </div>
          )}
        </nav>
      </div>
    </header>
  )
}
