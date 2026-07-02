import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Plus, MapPin, Compass } from 'lucide-react'
import { getStories } from '../services/storage'
import { useLang } from '../contexts/LangContext'
import StoryCard from '../components/StoryCard'

export default function Home() {
  const [stories, setStories] = useState([])
  const { t } = useLang()

  useEffect(() => {
    setStories(getStories())
  }, [])

  return (
    <main className="max-w-6xl mx-auto px-4 py-8 flex-1 w-full">
      {/* Hero */}
      <section className="text-center mb-10">
        <div className="inline-flex items-center gap-2 bg-canvas-100 text-canvas-600 text-xs font-medium px-3 py-1 rounded-full mb-4">
          <Compass size={12} />
          {t.home.badge}
        </div>
        <h1 className="text-3xl lg:text-4xl font-bold text-canvas-900 mb-3 leading-tight">
          {t.home.tagline1}
          <br />
          <span className="text-canvas-600">{t.home.tagline2}</span>
        </h1>
        {t.home.description && (
          <p className="text-canvas-500 text-sm mb-6 max-w-sm mx-auto">
            {t.home.description}
          </p>
        )}
        {!t.home.description && <div className="mb-6" />}
        <Link to="/write" className="btn-primary text-base px-6 py-3">
          <Plus size={18} />
          {t.home.cta}
        </Link>
      </section>

      {/* Recent Stories */}
      {stories.length > 0 ? (
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-canvas-800 flex items-center gap-2">
              <MapPin size={15} />
              {t.home.recentTrips}
            </h2>
            <Link to="/timeline" className="text-xs text-canvas-500 hover:text-canvas-700 transition-colors">
              {t.home.viewAll}
            </Link>
          </div>
          <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {stories.slice(0, 9).map((story) => (
              <StoryCard key={story.id} story={story} />
            ))}
          </div>
        </section>
      ) : (
        <section className="text-center py-16 rounded-2xl border-2 border-dashed border-canvas-200">
          <MapPin size={32} className="text-canvas-300 mx-auto mb-3" />
          <p className="text-canvas-500 text-sm mb-4">{t.home.noStories}</p>
          <Link to="/write" className="btn-secondary text-sm">
            {t.home.firstTrip}
          </Link>
        </section>
      )}
    </main>
  )
}
