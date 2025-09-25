import { ThemeProvider } from 'styled-components'
import { useAppSelector } from './store/store'
import { lightTheme, darkTheme } from './styles/theme/theme'
import { GlobalStyles } from './styles/globalStyles'
import { RouterProvider } from 'react-router-dom'
import router from './router/Router'

const App = () => {
  const isDarkMode = useAppSelector(state => state.theme.isDarkMode);
  const theme = isDarkMode ? darkTheme : lightTheme;

  return (
    <ThemeProvider theme={theme}>
      <GlobalStyles theme={theme} />
      <RouterProvider router={router} />
    </ThemeProvider>
  );
};

export default App;