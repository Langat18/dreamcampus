/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ksg: {
          brown:       '#7F622C',
          'brown-dk':  '#5a4520',
          'brown-lt':  '#f7f3ec',
          'brown-md':  '#c4a96a',
          lime:        '#CBD300',
          'lime-dk':   '#8a8c00',
          'lime-lt':   '#fafde8',
        },
      },
      fontFamily: {
        sans:    ['Outfit', 'system-ui', 'sans-serif'],
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        mono:    ['"Fira Code"', 'monospace'],
      },
      borderRadius: {
        pill: '9999px',
      },
      boxShadow: {
        'ksg-sm': '0 2px 12px rgba(127,98,44,0.10)',
        'ksg-md': '0 6px 28px rgba(127,98,44,0.14)',
        'ksg-lg': '0 12px 40px rgba(127,98,44,0.18)',
      },
      backgroundImage: {
        'ksg-gradient': 'linear-gradient(135deg, #faf7ef 0%, #f0ead8 40%, #f5f7e8 100%)',
      },
    },
  },
  plugins: [],
}