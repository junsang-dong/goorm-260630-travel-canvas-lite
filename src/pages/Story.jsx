import { useEffect, useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { MapPin, Calendar, ArrowLeft, Trash2, ExternalLink } from 'lucide-react'
import { getStoryById, deleteStory } from '../services/storage'
import { useLang } from '../contexts/LangContext'
import HeroImage from '../components/HeroImage'
import { formatDate } from '../lib/utils'

export default function Story() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { t } = useLang()
  const [story, setStory] = useState(null)
  const [confirmDelete, setConfirmDelete] = useState(false)

  useEffect(() => {
    const found = getStoryById(id)
    if (!found) navigate('/', { replace: true })
    else setStory(found)
  }, [id, navigate])

  function handleDelete() {
    if (!confirmDelete) { setConfirmDelete(true); return }
    deleteStory(id)
    navigate('/timeline', { replace: true })
  }

  if (!story) return null

  return (
    <main className="max-w-2xl mx-auto">
      <HeroImage src={story.heroImage} alt={story.title} className="h-72 sm:h-96">
        <div className="text-white">
          <h1 className="text-2xl sm:text-3xl font-bold mb-2 drop-shadow">{story.title}</h1>
          <div className="flex items-center gap-4 text-sm text-white/80">
            <span className="flex items-center gap-1">
              <MapPin size={13} />
              {story.city}, {story.country}
            </span>
            <span className="flex items-center gap-1">
              <Calendar size={13} />
              {formatDate(story.createdAt)}
            </span>
          </div>
        </div>
      </HeroImage>

      <div className="px-4 py-6 space-y-6">
        <div className="flex items-center justify-between">
          <Link to="/timeline" className="flex items-center gap-1 text-sm text-canvas-500 hover:text-canvas-700 transition-colors">
            <ArrowLeft size={15} />
            {t.story.back}
          </Link>
          <button
            onClick={handleDelete}
            className={`flex items-center gap-1.5 text-xs px-2.5 py-1.5 rounded-lg transition-all ${
              confirmDelete
                ? 'bg-red-500 text-white'
                : 'text-canvas-400 hover:text-red-500 hover:bg-red-50'
            }`}
          >
            <Trash2 size={13} />
            {confirmDelete ? t.story.confirmDelete : t.story.delete}
          </button>
        </div>

        {story.shortIntro && (
          <p className="text-canvas-600 font-medium italic">"{story.shortIntro}"</p>
        )}

        {story.summary && (
          <div className="bg-canvas-50 rounded-xl p-4 border border-canvas-100">
            <p className="text-xs text-canvas-400 mb-1 uppercase tracking-wide font-medium">{t.story.aiSummary}</p>
            <p className="text-sm text-canvas-700">{story.summary}</p>
          </div>
        )}

        <div>
          <p className="text-canvas-800 leading-relaxed whitespace-pre-wrap text-sm sm:text-base">
            {story.content}
          </p>
        </div>

        {story.hashtags?.length > 0 && (
          <div>
            <p className="text-xs text-canvas-400 mb-2 uppercase tracking-wide font-medium">{t.story.aiTags}</p>
            <div className="flex flex-wrap gap-2">
              {story.hashtags.map((tag) => (
                <span key={tag} className="px-3 py-1 rounded-full bg-canvas-100 text-canvas-700 text-sm font-medium">
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        )}

        {story.photographer && (
          <p className="text-xs text-canvas-400">
            {t.story.photoBy}{' '}
            <a
              href={story.photographerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-canvas-600 inline-flex items-center gap-0.5"
            >
              {story.photographer}
              <ExternalLink size={10} />
            </a>{' '}
            {t.story.on} Unsplash
          </p>
        )}
      </div>
    </main>
  )
}
