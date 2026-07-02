import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { v4 as uuidv4 } from 'uuid'
import {
  Sparkles,
  Loader2,
  CheckCircle2,
  AlertCircle,
  ChevronRight,
  BookOpen,
} from 'lucide-react'
import { analyzeStory } from '../services/openai'
import { searchImages } from '../services/unsplash'
import { saveStory } from '../services/storage'
import { useLang } from '../contexts/LangContext'
import { examples } from '../lib/i18n'
import ImagePicker from '../components/ImagePicker'
import StoryDraftGenerator from '../components/StoryDraftGenerator'

const STEPS = {
  WRITE: 'write',
  ANALYZING: 'analyzing',
  PICKING: 'picking',
  SAVING: 'saving',
}

export default function WriteStory() {
  const navigate = useNavigate()
  const { lang, t } = useLang()
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [step, setStep] = useState(STEPS.WRITE)
  const [error, setError] = useState('')
  const [agentData, setAgentData] = useState(null)
  const [images, setImages] = useState([])
  const [selectedImage, setSelectedImage] = useState(null)
  const [selectedExampleIndex, setSelectedExampleIndex] = useState(0)

  const contentLength = content.length
  const isContentValid = contentLength >= 100

  function handleLoadExample() {
    const ex = examples[lang][selectedExampleIndex]
    setTitle(ex.title)
    setContent(ex.content)
    setError('')
  }

  function handleDraftGenerated(draftTitle, draftContent) {
    setTitle(draftTitle)
    setContent(draftContent)
    setError('')
  }

  async function handleAnalyze() {
    if (!title.trim()) { setError(t.write.errTitle); return }
    if (!isContentValid) { setError(t.write.errContent); return }
    setError('')
    setStep(STEPS.ANALYZING)

    try {
      const data = await analyzeStory(title, content)
      setAgentData(data)
      const imgs = await searchImages(data.searchKeywords)
      setImages(imgs)
      setStep(STEPS.PICKING)
    } catch (err) {
      setError(err.message)
      setStep(STEPS.WRITE)
    }
  }

  async function handleSave() {
    if (!selectedImage) { setError(t.write.errImage); return }
    setError('')
    setStep(STEPS.SAVING)

    const story = {
      id: uuidv4(),
      title: title.trim(),
      content,
      city: agentData.city,
      country: agentData.country,
      place: agentData.place,
      summary: agentData.summary,
      shortIntro: agentData.shortIntro,
      hashtags: agentData.hashtags,
      heroImage: selectedImage.url,
      heroImageThumb: selectedImage.thumb,
      photographer: selectedImage.photographer,
      photographerUrl: selectedImage.photographerUrl,
      searchKeywords: agentData.searchKeywords,
      createdAt: new Date().toISOString().split('T')[0],
    }

    saveStory(story)
    navigate(`/story/${story.id}`, { replace: true })
  }

  return (
    <main className="max-w-2xl mx-auto px-4 py-8">
      <h1 className="text-xl font-bold text-canvas-900 mb-6">{t.write.pageTitle}</h1>

      {/* Write Form */}
      {(step === STEPS.WRITE || step === STEPS.ANALYZING) && (
        <div className="space-y-4">
          <StoryDraftGenerator
            onGenerated={handleDraftGenerated}
            disabled={step === STEPS.ANALYZING}
          />

          <div>
            <label className="block text-sm font-medium text-canvas-700 mb-1.5">{t.write.labelTitle}</label>
            <input
              type="text"
              className="input-field"
              placeholder={t.write.placeholderTitle}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              disabled={step === STEPS.ANALYZING}
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-sm font-medium text-canvas-700">
                {t.write.labelContent}
                <span className="ml-2 text-xs text-canvas-400 font-normal">{t.write.recommended}</span>
              </label>
              <div className="flex items-center gap-2">
                <select
                  value={selectedExampleIndex}
                  onChange={(e) => setSelectedExampleIndex(Number(e.target.value))}
                  disabled={step === STEPS.ANALYZING}
                  aria-label={t.write.selectExample}
                  className="text-xs text-canvas-600 bg-canvas-50 border border-canvas-200 rounded-lg px-2 py-1.5 max-w-[9rem] truncate disabled:opacity-40"
                >
                  {examples[lang].map((ex, i) => (
                    <option key={ex.label} value={i}>
                      {ex.label}
                    </option>
                  ))}
                </select>
                <button
                  onClick={handleLoadExample}
                  disabled={step === STEPS.ANALYZING}
                  className="flex items-center gap-1 text-xs text-canvas-500 hover:text-canvas-700 transition-colors disabled:opacity-40"
                >
                  <BookOpen size={12} />
                  {t.write.loadExample}
                </button>
              </div>
            </div>
            <textarea
              className="input-field resize-none h-52"
              placeholder={t.write.placeholderContent}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              disabled={step === STEPS.ANALYZING}
            />
            <p className={`text-xs mt-1 ${contentLength >= 300 ? 'text-green-600' : contentLength >= 100 ? 'text-canvas-500' : 'text-canvas-400'}`}>
              {contentLength}
              {lang === 'en' ? ' chars' : lang === 'ja' ? '文字' : '자'}
            </p>
          </div>

          {error && (
            <div className="flex items-center gap-2 text-red-600 text-sm bg-red-50 px-3 py-2 rounded-lg">
              <AlertCircle size={15} />
              {error}
            </div>
          )}

          <button
            onClick={handleAnalyze}
            disabled={step === STEPS.ANALYZING}
            className="btn-primary w-full justify-center py-3"
          >
            {step === STEPS.ANALYZING ? (
              <>
                <Loader2 size={17} className="animate-spin" />
                {t.write.analyzing}
              </>
            ) : (
              <>
                <Sparkles size={17} />
                {t.write.analyzeBtn}
              </>
            )}
          </button>

          {step === STEPS.ANALYZING && <AgentProgress t={t} />}
        </div>
      )}

      {/* Image Picker */}
      {step === STEPS.PICKING && agentData && (
        <div className="space-y-6">
          <AgentSummary data={agentData} t={t} />

          <div>
            <h2 className="font-semibold text-canvas-800 mb-1">{t.write.pickImage}</h2>
            <p className="text-xs text-canvas-500 mb-3">
              {t.write.searchQuery}: {agentData.searchKeywords.slice(0, 2).join(', ')}
            </p>
            <ImagePicker images={images} selected={selectedImage} onSelect={setSelectedImage} />
          </div>

          {error && (
            <div className="flex items-center gap-2 text-red-600 text-sm bg-red-50 px-3 py-2 rounded-lg">
              <AlertCircle size={15} />
              {error}
            </div>
          )}

          <div className="flex gap-3">
            <button onClick={() => { setStep(STEPS.WRITE); setSelectedImage(null) }} className="btn-secondary flex-1 justify-center">
              {t.write.rewrite}
            </button>
            <button
              onClick={handleSave}
              disabled={!selectedImage}
              className="btn-primary flex-1 justify-center disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <CheckCircle2 size={16} />
              {t.write.save}
              <ChevronRight size={14} />
            </button>
          </div>
        </div>
      )}

      {step === STEPS.SAVING && (
        <div className="text-center py-16">
          <Loader2 size={32} className="animate-spin text-canvas-500 mx-auto mb-3" />
          <p className="text-canvas-600 text-sm">{t.write.saving}</p>
        </div>
      )}
    </main>
  )
}

function AgentProgress({ t }) {
  return (
    <div className="bg-canvas-50 rounded-xl p-4 text-sm space-y-2.5 border border-canvas-100">
      <p className="text-xs text-canvas-500 font-medium uppercase tracking-wide mb-3">{t.write.agentWorking}</p>
      {[t.write.task1, t.write.task2, t.write.task3, t.write.task4].map((label, i) => (
        <div key={i} className="flex items-center gap-2 text-canvas-600">
          <Loader2 size={13} className="animate-spin text-canvas-400 shrink-0" />
          {label}
        </div>
      ))}
    </div>
  )
}

function AgentSummary({ data, t }) {
  return (
    <div className="bg-canvas-50 rounded-xl p-4 border border-canvas-100 space-y-3">
      <p className="text-xs text-canvas-500 font-medium uppercase tracking-wide">{t.write.agentResult}</p>
      <div className="grid grid-cols-2 gap-3 text-sm">
        <div>
          <p className="text-xs text-canvas-400 mb-0.5">{t.write.location}</p>
          <p className="font-medium text-canvas-800">{data.city}, {data.country}</p>
        </div>
        <div>
          <p className="text-xs text-canvas-400 mb-0.5">{t.write.shortIntro}</p>
          <p className="font-medium text-canvas-800">{data.shortIntro}</p>
        </div>
      </div>
      <div>
        <p className="text-xs text-canvas-400 mb-1">{t.write.summary}</p>
        <p className="text-sm text-canvas-700">{data.summary}</p>
      </div>
      <div className="flex flex-wrap gap-1">
        {data.hashtags.map((tag) => (
          <span key={tag} className="text-xs px-2 py-0.5 rounded-full bg-canvas-200 text-canvas-700">
            #{tag}
          </span>
        ))}
      </div>
    </div>
  )
}
