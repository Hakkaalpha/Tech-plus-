import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  GLOBAL_REGIONS,
  TRANSLATIONS,
  type GlobalRegion,
  type LanguageCode,
  type TranslationBundle,
  type UnitSystem,
} from '../data/globalConfig';

interface GlobalContextValue {
  lang: LanguageCode;
  setLang: (lang: LanguageCode) => void;
  region: GlobalRegion;
  setRegionId: (id: string) => void;
  unitSystem: UnitSystem;
  setUnitSystem: (u: UnitSystem) => void;
  t: TranslationBundle;
}

const GlobalContext = createContext<GlobalContextValue | null>(null);

export const GlobalProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [lang, setLang] = useState<LanguageCode>('en');
  const [regionId, setRegionIdState] = useState<string>(GLOBAL_REGIONS[0].id);
  const [unitSystem, setUnitSystem] = useState<UnitSystem>('metric');

  const region =
    GLOBAL_REGIONS.find((r) => r.id === regionId) ?? GLOBAL_REGIONS[0];

  const handleSetRegionId = (id: string) => {
    setRegionIdState(id);
    const next = GLOBAL_REGIONS.find((r) => r.id === id);
    if (next) {
      setUnitSystem(next.defaultUnit);
    }
  };

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <GlobalContext.Provider
      value={{
        lang,
        setLang,
        region,
        setRegionId: handleSetRegionId,
        unitSystem,
        setUnitSystem,
        t: TRANSLATIONS[lang],
      }}
    >
      {children}
    </GlobalContext.Provider>
  );
};

export function useGlobal(): GlobalContextValue {
  const ctx = useContext(GlobalContext);
  if (!ctx) {
    throw new Error('useGlobal must be used inside GlobalProvider');
  }
  return ctx;
}
