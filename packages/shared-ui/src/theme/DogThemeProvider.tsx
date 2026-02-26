import React, {createContext, useContext, type PropsWithChildren} from 'react';
import {colors} from '../tokens/colors';
import {spacing} from '../tokens/spacing';
import {typography} from '../tokens/typography';
import {radius} from '../tokens/radius';
import {shadows} from '../tokens/shadows';

const theme = {colors, spacing, typography, radius, shadows};

const DogThemeContext = createContext(theme);

export function DogThemeProvider({children}: PropsWithChildren) {
  return <DogThemeContext.Provider value={theme}>{children}</DogThemeContext.Provider>;
}

export function useDogTheme() {
  return useContext(DogThemeContext);
}
