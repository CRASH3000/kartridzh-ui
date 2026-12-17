import { createContext, useContext, useState, type ComponentPropsWithoutRef } from 'react';

export type Theme = 'paper' | 'ink';

interface ThemeContextValue {
  theme: Theme;
  setTheme: (theme: Theme) => void;
}

export interface ThemeProviderProps extends Omit<ComponentPropsWithoutRef<'div'>, 'onChange'> {
  theme?: Theme;
  defaultTheme?: Theme;
  onThemeChange?: (theme: Theme) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({
  theme,
  defaultTheme = 'paper',
  onThemeChange,
  children,
  ...props
}: ThemeProviderProps) {
  const [uncontrolledTheme, setUncontrolledTheme] = useState(defaultTheme);
  const activeTheme = theme ?? uncontrolledTheme;

  function setTheme(nextTheme: Theme) {
    if (activeTheme === nextTheme) return;
    if (theme === undefined) setUncontrolledTheme(nextTheme);
    onThemeChange?.(nextTheme);
  }

  return (
    <ThemeContext.Provider value={{ theme: activeTheme, setTheme }}>
      <div {...props} data-kr-theme={activeTheme}>
        {children}
      </div>
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext);
  if (context === null) throw new Error('useTheme requires ThemeProvider');
  return context;
}
