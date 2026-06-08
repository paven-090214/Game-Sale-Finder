import { useEffect, useState } from 'react'
import { ThemeContext } from './ThemeContext'

const THEME_STORAGE_KEY = 'gameSaleFinderTheme'
// 앱이 처음 켜질 때 저장된 테마값 불러옴
const getInitialDarkMode = () => {
  return localStorage.getItem(THEME_STORAGE_KEY) === 'dark'
}
// children을 사용하여, App과 하위 컴포넌트들이 ThemeContext 값을 사용
function ThemeProvider({ children }) {
  // 다크모드, 라이트모드 상태
  const [isDarkMode, setIsDarkMode] = useState(getInitialDarkMode)
  // 다크모드, 라이트모드 클릭시, localStorage에 theme값으로 dark 또는 light 저장
  useEffect(() => {
    const theme = isDarkMode ? 'dark' : 'light'
    localStorage.setItem(THEME_STORAGE_KEY, theme)
  }, [isDarkMode])
  // 다크모드, 라이트모드 값 변경 함수
  const toggleDarkMode = () => {
    setIsDarkMode((previousMode) => !previousMode)
  }

  return (
    <ThemeContext.Provider value={{ isDarkMode, toggleDarkMode }}>
      {children}
    </ThemeContext.Provider>
  )
}

export default ThemeProvider
