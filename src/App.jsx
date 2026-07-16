import LanguageApp from './components/LanguageApp/index.jsx'
import LanguageProvider from './context/LanguageProvider.jsx'

import './App.css'

function App() {
  return (
    <LanguageProvider>
      <LanguageApp />
    </LanguageProvider>
  )
}

export default App