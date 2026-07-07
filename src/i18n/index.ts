import i18n from "i18next"
import { initReactI18next } from "react-i18next"
import LanguageDetector from "i18next-browser-languagedetector"

import uz from "./locales/uz.json"
import ru from "./locales/ru.json"
import en from "./locales/en.json"
import tr from "./locales/tr.json"
import kk from "./locales/kk.json"
import ky from "./locales/ky.json"
import tg from "./locales/tg.json"
import tm from "./locales/tm.json"
import az from "./locales/az.json"
import ar from "./locales/ar.json"
import fa from "./locales/fa.json"
import zh from "./locales/zh.json"
import ko from "./locales/ko.json"
import ja from "./locales/ja.json"
import fr from "./locales/fr.json"
import de from "./locales/de.json"
import es from "./locales/es.json"
import pt from "./locales/pt.json"

import { languages, rtlLanguages } from "./languages"

export const resources = {
  uz: { translation: uz },
  ru: { translation: ru },
  en: { translation: en },
  tr: { translation: tr },
  kk: { translation: kk },
  ky: { translation: ky },
  tg: { translation: tg },
  tm: { translation: tm },
  az: { translation: az },
  ar: { translation: ar },
  fa: { translation: fa },
  zh: { translation: zh },
  ko: { translation: ko },
  ja: { translation: ja },
  fr: { translation: fr },
  de: { translation: de },
  es: { translation: es },
  pt: { translation: pt },
} as const

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: "uz",
    supportedLngs: languages.map((l) => l.code),
    interpolation: { escapeValue: false },
    detection: {
      order: ["localStorage", "navigator"],
      caches: ["localStorage"],
      lookupLocalStorage: "app_language",
    },
  })

function applyDir(lng: string) {
  const dir = rtlLanguages.includes(lng) ? "rtl" : "ltr"
  document.documentElement.setAttribute("dir", dir)
  document.documentElement.setAttribute("lang", lng)
}

applyDir(i18n.language)
i18n.on("languageChanged", applyDir)

export default i18n
