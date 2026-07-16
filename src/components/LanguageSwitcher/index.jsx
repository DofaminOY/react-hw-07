import { useLanguage } from '../../context/LanguageContext.js'

import './LanguageSwitcher.css'

function LanguageSwitcher() {
  const {
    language,
    toggleLanguage,
  } = useLanguage()

  return (
    <button
      className="language-switcher"
      type="button"
      onClick={toggleLanguage}
    >
      {language === 'en'
        ? 'Switch language'
        : 'Переключить язык'}
    </button>
  )
}

export default LanguageSwitcher