import { translations, type Language, type TranslationKey } from "../i18n/translations";
import { useAppSelector } from "../store/hooks";
import { selectLanguage } from "../store/selectors/uiSelectors";

export const useI18n = () => {
  const language = useAppSelector(selectLanguage) as Language;

  const t = (key: TranslationKey) => {
    return translations[language][key] ?? translations.en[key];
  };

  return {
    language,
    t,
  };
};
