import { cn } from '../lib/utils'

export default function HeroImage({ src, alt, className, children }) {
  if (!src) return null

  return (
    <div className={cn('relative w-full overflow-hidden', className)}>
      <img src={src} alt={alt ?? 'Hero image'} className="w-full h-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
      {children && <div className="absolute inset-0 flex flex-col justify-end p-6">{children}</div>}
    </div>
  )
}
