import { useLang } from '../contexts/LangContext'

export default function Footer() {
  const { t } = useLang()

  return (
    <footer className="border-t border-canvas-100 bg-white/60 mt-auto">
      <div className="max-w-6xl mx-auto px-4 py-4">
        <p className="text-center text-xs text-canvas-400 leading-relaxed">
          {t.footer.line}
        </p>
      </div>
    </footer>
  )
}
