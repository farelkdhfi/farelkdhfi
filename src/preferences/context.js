import { createContext, useContext } from 'react';

export const PreferencesContext = createContext(null);

/** Current language, plus `t` to read a `{ en, id }` value. */
export const usePreferences = () => useContext(PreferencesContext);
