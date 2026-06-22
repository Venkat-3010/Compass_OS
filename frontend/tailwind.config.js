/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        bg: {
          DEFAULT: '#0f0f12',
          surface: '#17171c',
          elevated: '#1e1e26',
        },
        border: '#2a2a35',
        accent: {
          DEFAULT: '#6366f1',
          hover: '#818cf8',
          muted: '#312e81',
        },
        text: {
          primary: '#f1f0f5',
          secondary: '#9190a0',
          muted: '#5e5d6e',
        },
        success: '#4ade80',
        warning: '#fbbf24',
        error: '#f87171',
      },
      spacing: {
        xs: '4px',
        sm: '8px',
        md: '16px',
        lg: '24px',
        xl: '32px',
        '2xl': '48px',
        '3xl': '64px',
      },
      borderRadius: {
        sm: '8px',
        md: '12px',
        lg: '16px',
        xl: '20px',
        '2xl': '24px',
      },
      transitionDuration: {
        DEFAULT: '150ms',
        smooth: '220ms',
      },
    },
  },
  plugins: [],
};
