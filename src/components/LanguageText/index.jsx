import { useLanguage } from '../../context/LanguageContext.js'

import './LanguageText.css'

const languageContent = {
  en: {
    title: 'English language was chosen',
    description:
      'The application is currently displayed in English.',
  },

  ru: {
    title: 'Выбран русский язык',
    description:
      'Сейчас приложение отображается на русском языке.',
  },
}

function LanguageText() {
  const { language } = useLanguage()

  const currentContent = languageContent[language]

  return (
    <section className="language-text">
      <h1 className="language-text__title">
        {currentContent.title}
      </h1>

      <p className="language-text__description">
        {currentContent.description}
      </p>
    </section>
  )
}

export default LanguageText