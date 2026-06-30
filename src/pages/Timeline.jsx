import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Clock, Plus, MapPin } from 'lucide-react'
import { getStories } from '../services/storage'
import { useLang } from '../contexts/LangContext'
import TimelineCard from '../components/TimelineCard'

export default function Timeline() {
  const [stories, setStories] = useState([])
  const { t } = useLang()

  useEffect(() => {
    setStories(getStories())
  }, [])

  return (
    <main className="max-w-2xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-xl font-bold text-canvas-900 flex items-center gap-2">
          <Clock size={20} className="text-canvas-600" />
          {t.timeline.title}
        </h1>
        <Link to="/write" className="btn-primary text-sm">
          <Plus size={15} />
          {t.nav.newTrip}
        </Link>
      </div>

      {stories.length > 0 ? (
        <div>
          {stories.map((story, i) => (
            <TimelineCard key={story.id} story={story} isLast={i === stories.length - 1} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 rounded-2xl border-2 border-dashed border-canvas-200">
          <MapPin size={32} className="text-canvas-300 mx-auto mb-3" />
          <p className="text-canvas-500 text-sm mb-4">{t.timeline.noStories}</p>
          <Link to="/write" className="btn-secondary text-sm">
            {t.timeline.firstTrip}
          </Link>
        </div>
      )}
    </main>
  )
}
