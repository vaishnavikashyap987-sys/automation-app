/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        gmail: {
          red: '#ea4335',
          blue: '#1a73e8',
          yellow: '#fbbc05',
          green: '#34a853',
          grayBg: '#f6f8fc',
          hoverBg: '#eaf1fb',
          sidebarHover: '#f1f3f4',
          activeBg: '#c2e7ff',
          textMain: '#1f1f1f',
          textMuted: '#5f6368',
          border: '#e0e0e0',
          darkBg: '#111827',
          darkPanel: '#1f2937',
          darkSidebar: '#111827',
          darkActiveBg: '#2a3b50',
          darkHoverBg: '#374151'
        }
      }
    },
  },
  plugins: [],
}
