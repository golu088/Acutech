'use client';
import * as React from 'react';
import {
  CssVarsProvider as JoyCssVarsProvider, THEME_ID, extendTheme as extendJoyTheme,
  useColorScheme
} from '@mui/joy/styles';
import CssBaseline from '@mui/material/CssBaseline';
import NextAppDirEmotionCacheProvider from '../_registry/EmotionCache';
import joyTheme from '@acutech_appearance/joyTheme';

import { Toaster } from 'sonner';
import {
  useTheme as useMaterialTheme,
  useColorScheme as useMaterialColorScheme,
  Experimental_CssVarsProvider as MaterialCssVarsProvider,
  THEME_ID as MATERIAL_THEME_ID,
} from '@mui/material/styles';
import { ToastContainer } from 'react-toastify';
import GlobalStyle from '../_components/_Area/_Containers/GlobalStylesJoy';


function SyncThemeMode({ mode = "dark" }: { mode: 'light' | 'dark'; }) {
  const { setMode } = useColorScheme();
  const { setMode: setMaterialMode } = useMaterialColorScheme();
  React.useEffect(() => {
    setMode(mode);
    setMaterialMode(mode);
  }, [mode, setMode, setMaterialMode]);
  return null;
}

// const joyTheme = extendJoyTheme();
export default function ThemeRegistry({ children }: { children: React.ReactNode; }) {


  return (
    <NextAppDirEmotionCacheProvider options={{ key: 'joy' }}>
      <GlobalStyle></GlobalStyle>
      <CssBaseline />
      <MaterialCssVarsProvider >
        <JoyCssVarsProvider theme={{ [THEME_ID]: joyTheme }}>
          {/* <SyncThemeMode mode={materialTheme.palette.mode} /> */}


          {children}
        </JoyCssVarsProvider>

      </MaterialCssVarsProvider>

    </NextAppDirEmotionCacheProvider >
  );
}

export const ToasterProvider = () => <Toaster duration={9999} richColors />;



