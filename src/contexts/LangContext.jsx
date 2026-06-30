import { createContext, useContext, useState } from 'react'
import { translations } from '../lib/i18n'

const LangContext = createContext(null)

const STORAGE_KEY = 'travelcanvas_lang'

export function LangProvider({ children }) {
  const [lang, setLang] = useState(
    () => localStorage.getItem(STORAGE_KEY) ?? 'en',
  )

  function changeLang(code) {
    setLang(code)
    localStorage.setItem(STORAGE_KEY, code)
  }

  const t = translations[lang]

  return (
    <LangContext.Provider value={{ lang, changeLang, t }}>
      {children}
    </LangContext.Provider>
  )
}

export function useLang() {
  return useContext(LangContext)
}
