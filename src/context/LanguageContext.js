import { createContext, useContext } from "react";

// Контекст хранит текущий язык и функцию его переключения.
export const LanguageContext = createContext(null);

// Пользовательский хук для получения данных из контекста.
export function useLanguage() {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error(
      "useLanguage должен использоваться внутри LanguageProvider",
    );
  }

  return context;
}
