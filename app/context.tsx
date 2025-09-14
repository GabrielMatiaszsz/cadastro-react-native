import React, { createContext, useContext, useMemo, useState } from "react";
import { DarkTheme, DefaultTheme, ThemeProvider } from "@react-navigation/native";

export type Item = { id: string; title: string; description?: string; favorite?: boolean };
const makeId = () => Math.random().toString(36).slice(2, 10);

/* ===== Theme ===== */
type ThemeStore = { theme: "light" | "dark"; toggle: () => void };
const ThemeCtx = createContext<ThemeStore | null>(null);
export const useThemeStore = () => {
  const ctx = useContext(ThemeCtx);
  if (!ctx) throw new Error("useThemeStore precisa estar dentro de <AppProviders>.");
  return ctx;
};

/* ===== Items ===== */
type ItemsApi = {
  items: Item[];
  addItem: (title: string, desc?: string) => void;
  updateItem: (id: string, patch: Partial<Item>) => void;
  removeItem: (id: string) => void;
  toggleFavorite: (id: string) => void;
};
const ItemsCtx = createContext<ItemsApi | null>(null);
export const useItems = () => {
  const ctx = useContext(ItemsCtx);
  if (!ctx) throw new Error("useItems precisa estar dentro de <AppProviders>.");
  return ctx;
};

/* ===== AppProviders ===== */
export function AppProviders({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const toggle = () => setTheme((t) => (t === "light" ? "dark" : "light"));

  const [items, setItems] = useState<Item[]>([
    { id: makeId(), title: "Aprender RN", description: "Hooks, navegação", favorite: false },
    { id: makeId(), title: "Ler docs", description: "Expo Router & A11y", favorite: true },
  ]);

  const itemsApi = useMemo<ItemsApi>(
    () => ({
      items,
      addItem: (title, desc) => {
        if (!title?.trim()) throw new Error("Título é obrigatório.");
        setItems((prev) => [
          { id: makeId(), title: title.trim(), description: desc?.trim(), favorite: false },
          ...prev,
        ]);
      },
      updateItem: (id, patch) => setItems((prev) => prev.map((it) => (it.id === id ? { ...it, ...patch } : it))),
      removeItem: (id) => setItems((prev) => prev.filter((it) => it.id !== id)),
      toggleFavorite: (id) =>
        setItems((prev) => prev.map((it) => (it.id === id ? { ...it, favorite: !it.favorite } : it))),
    }),
    [items]
  );

  return (
    <ThemeCtx.Provider value={{ theme, toggle }}>
      <ItemsCtx.Provider value={itemsApi}>
        <ThemeProvider value={theme === "light" ? DefaultTheme : DarkTheme}>{children}</ThemeProvider>
      </ItemsCtx.Provider>
    </ThemeCtx.Provider>
  );
}
