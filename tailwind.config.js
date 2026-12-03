const { fontFamily } = require('tailwindcss/defaultTheme')
const plugin = require('tailwindcss/plugin')

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx}',
    './src/components/**/*.{js,ts,jsx,tsx}',
    './src/app/**/*.{js,ts,jsx,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        ink: '#1E1D1C',
        muted: '#78756F',
        surface: '#F5F5F4',
        line: 'rgba(14, 14, 16, 0.08)'
      },
      fontFamily: {
        sans: ['var(--font-inter)', ...fontFamily.sans]
      },
      letterSpacing: {
        display: '-0.03em',
        heading: '-0.02em'
      }
    }
  },
  plugins: [
    // Styles for devices with a real hover, so touch screens never hide
    // something that only appears on hover.
    plugin(({ addVariant }) => addVariant('can-hover', '@media (hover: hover)'))
  ]
}
