import { Link } from 'react-router-dom'
import { MapPin, Calendar } from 'lucide-react'
import { formatDate } from '../lib/utils'

export default function StoryCard({ story }) {
  return (
    <Link to={`/story/${story.id}`} className="group block">
      <div className="card hover:shadow-md transition-shadow duration-200">
        {story.heroImage && (
          <div className="relative h-48 overflow-hidden">
            <img
              src={story.heroImage}
              alt={story.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
          </div>
        )}
        <div className="p-4">
          <h3 className="font-semibold text-canvas-900 text-base mb-1 group-hover:text-canvas-600 transition-colors line-clamp-1">
            {story.title}
          </h3>
          <div className="flex items-center gap-3 text-xs text-canvas-500 mb-2">
            <span className="flex items-center gap-1">
              <MapPin size={11} />
              {story.city}, {story.country}
            </span>
            <span className="flex items-center gap-1">
              <Calendar size={11} />
              {formatDate(story.createdAt)}
            </span>
          </div>
          {story.shortIntro && (
            <p className="text-sm text-canvas-600 line-clamp-1">{story.shortIntro}</p>
          )}
          {story.hashtags?.length > 0 && (
            <div className="flex flex-wrap gap-1 mt-2">
              {story.hashtags.slice(0, 4).map((tag) => (
                <span key={tag} className="text-xs px-2 py-0.5 rounded-full bg-canvas-100 text-canvas-600">
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </Link>
  )
}
