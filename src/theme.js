import { createContext, useMemo, useState } from 'react';
import { createTheme } from '@mui/material/styles';

export const ColorModeContext = createContext({
  toggleColorMode: () => {},
});

export const useMode = () => {
  const [mode, setMode] = useState('light');

  const colorMode = useMemo(
    () => ({
      toggleColorMode: () => {
        setMode((prev) => (prev === 'light' ? 'dark' : 'light'));
      },
    }),
    []
  );

  const theme = useMemo(
    () =>
      createTheme({
        palette: {
          mode,
          ...(mode === 'light'
            ? {
                // تنظیمات تم روشن
                primary: {
                  main: '#4361ee',
                },
              }
            : {
                // تنظیمات تم تاریک
                primary: {
                  main: '#3f37c9',
                },
                background: {
                  default: '#121212',
                  paper: '#1e1e1e',
                },
              }),
        },
      }),
    [mode]
  );

  return [theme, colorMode];
};
