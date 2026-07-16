import { useState } from "react";

import { LanguageContext } from "./LanguageContext.js";

function LanguageProvider({ children }) {
  // По умолчанию выбран английский язык.
  const [language, setLanguage] = useState("en");

  // Меняем английский язык на русский и наоборот.
  const toggleLanguage = () => {
    setLanguage((currentLanguage) => (currentLanguage === "en" ? "ru" : "en"));
  };

  const contextValue = {
    language,
    toggleLanguage,
  };

  return (
    <LanguageContext.Provider value={contextValue}>
      {children}
    </LanguageContext.Provider>
  );
}

export default LanguageProvider;
