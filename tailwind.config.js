/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        base: '#14121A',
        surface: '#1E1B26',
        raised: '#26222F',
        line: '#332E3D',
        ink: '#F4F1EC',
        muted: '#948FA0',
        amber: {
          DEFAULT: '#F2A93B',
          soft: '#3A2E1C'
        },
        coral: {
          DEFAULT: '#E8604C',
          soft: '#3A2320'
        },
        sage: {
          DEFAULT: '#7FA37A',
          soft: '#232B22'
        }
      },
      fontFamily: {
        display: ['"Sora"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif']
      },
      borderRadius: {
        card: '20px'
      },
      boxShadow: {
        card: '0 8px 24px -8px rgba(0,0,0,0.5)'
      }
    }
  },
  plugins: []
}
