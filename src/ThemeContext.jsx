import React, { createContext, useState, useMemo, useEffect } from "react";
import { ThemeProvider, createTheme } from "@mui/material/styles";


// Контекст для перемикання теми
// eslint-disable-next-line react-refresh/only-export-components
export const ColorModeContext = createContext({ toggleColorMode: () => {} });

export default function ThemeContextProvider({ children }) {
  // Ініціалізація теми: читаємо з localStorage або використовуємо "light"
  const [mode, setMode] = useState(() => {
    const saved = localStorage.getItem("themeMode");
    return saved ? saved : "light";
  });

  // Зберігаємо тему у localStorage при зміні
  useEffect(() => {
    localStorage.setItem("themeMode", mode);
  }, [mode]);

  // Функція для перемикання теми
  const colorMode = useMemo(
    () => ({
      toggleColorMode: () => {
        setMode((prev) => (prev === "light" ? "dark" : "light"));
      },
    }),
    []
  );

  // Створюємо тему MUI залежно від режиму
  const theme = useMemo(
    () =>
      createTheme({
        palette: {
          mode,
        },
      }),
    [mode]
  );

  // Повертаємо провайдер контексту і ThemeProvider MUI
  return (
    <ColorModeContext.Provider value={colorMode}>
      <ThemeProvider theme={theme}>{children}</ThemeProvider>
    </ColorModeContext.Provider>
  );
}
