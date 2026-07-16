import LanguageSwitcher from '../LanguageSwitcher/index.jsx'
import LanguageText from '../LanguageText/index.jsx'

import './LanguageApp.css'

function LanguageApp() {
  return (
    <main className="language-app">
      <div className="language-app__card">
        <LanguageText />

        <div className="language-app__controls">
          <LanguageSwitcher />
        </div>
      </div>
    </main>
  )
}

export default LanguageApp