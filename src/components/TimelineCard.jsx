import { Link } from 'react-router-dom'
import { MapPin } from 'lucide-react'
import { formatDate } from '../lib/utils'

export default function TimelineCard({ story, isLast }) {
  return (
    <div className="flex gap-4">
      <div className="flex flex-col items-center">
        <div className="w-3 h-3 rounded-full bg-canvas-600 ring-4 ring-canvas-100 shrink-0 mt-1" />
        {!isLast && <div className="w-0.5 flex-1 bg-canvas-200 mt-2" />}
      </div>

      <Link to={`/story/${story.id}`} className="group pb-8 flex-1">
        <div className="card hover:shadow-md transition-shadow duration-200 flex gap-0 overflow-hidden">
          {story.heroImage && (
            <div className="w-24 shrink-0 sm:w-32">
              <img
                src={story.heroImage}
                alt={story.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
          )}
          <div className="p-3 flex-1 min-w-0">
            <p className="text-xs text-canvas-400 mb-0.5">{formatDate(story.createdAt)}</p>
            <h3 className="font-semibold text-canvas-900 text-sm mb-1 group-hover:text-canvas-600 transition-colors line-clamp-1">
              {story.title}
            </h3>
            <p className="flex items-center gap-1 text-xs text-canvas-500 mb-2">
              <MapPin size={11} />
              {story.city}, {story.country}
            </p>
            {story.shortIntro && (
              <p className="text-xs text-canvas-600 line-clamp-2">{story.shortIntro}</p>
            )}
            {story.hashtags?.length > 0 && (
              <div className="flex flex-wrap gap-1 mt-2">
                {story.hashtags.slice(0, 3).map((tag) => (
                  <span key={tag} className="text-[10px] px-1.5 py-0.5 rounded-full bg-canvas-100 text-canvas-500">
                    #{tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </Link>
    </div>
  )
}
