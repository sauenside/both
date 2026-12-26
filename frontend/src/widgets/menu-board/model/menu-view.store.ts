import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

export type MenuView = "horizontal" | "vertical";

interface MenuViewState {
  view: MenuView;

  setView: (view: MenuView) => void;
}

const STORAGE_KEY = "menu-view";

export const useMenuViewStore = create<MenuViewState>()(
  persist(
    (set) => ({
      view: "vertical",

      setView: (view) => set({ view }),
    }),
    {
      name: STORAGE_KEY,
      storage: createJSONStorage(() => localStorage),
    },
  ),
);