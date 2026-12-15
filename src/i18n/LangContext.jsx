// OWNER: ស្រិល ម៉េងទី ONLY — ហាម ភិរ៉ាក់នាន់ កែ ឬ លុប!
// TODO (ម៉េងទី): បំពេញពាក្យបកប្រែ ខ្មែរ ↔ EN តាមឯកសារ WEB_APP_TEAM_GUIDE_STYLE9.pdf
import { createContext, useContext, useState } from 'react';

const LangContext = createContext(null);

export function LangProvider({ children }) {
  const [lang, setLang] = useState(localStorage.getItem('smartattend_lang') || 'km');
  const changeLang = (next) => {
    setLang(next);
    localStorage.setItem('smartattend_lang', next);
  };
  const t = (key) => key;
  return (
    <LangContext.Provider value={{ lang, setLang: changeLang, t }}>
      {children}
    </LangContext.Provider>
  );
}

export const useLang = () => useContext(LangContext);
