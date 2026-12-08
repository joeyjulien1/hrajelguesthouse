/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
      },
      colors: {
        cream: {
          50: '#FAF8F4',
          100: '#F6F2EA',
          200: '#EDE6DA',
          300: '#DDD3C2',
        },
        obsidian: {
          950: '#12100E',
          900: '#161412',
          800: '#211E1B',
          700: '#2E2A25',
        },
        charcoal: {
          900: '#1C1B19',
          800: '#2A2825',
          700: '#3D3A35',
        },
        stone: {
          muted: '#6B655D',
          warm: '#8C8275',
        },
        sand: {
          accent: '#C49A6C',
          light: '#E5C294',
        },
      },
      borderRadius: {
        '4xl': '2rem',
      },
    },
  },
  plugins: [],
};
