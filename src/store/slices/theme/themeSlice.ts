import { createSlice } from '@reduxjs/toolkit';

const THEME_KEY = 'theme_mode';

interface ThemeState {
  isDarkMode: boolean;
}

const initialState: ThemeState = {
  isDarkMode: localStorage.getItem(THEME_KEY) === 'dark',
};

export const themeSlice = createSlice({
  name: 'theme',
  initialState,
  reducers: {
    toggleTheme: (state: ThemeState) => {
      state.isDarkMode = !state.isDarkMode;
      localStorage.setItem(THEME_KEY, state.isDarkMode ? 'dark' : 'light');
    },
  },
});

export const { toggleTheme } = themeSlice.actions;
export default themeSlice.reducer; 