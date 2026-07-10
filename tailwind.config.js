/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: 'var(--background)',
        foreground: 'var(--foreground)',
        'light-grey': '#E2E7EA',
        stone: '#313847',
        blackout: '#131818',
        tailwind: '#8AAAD9',
        horizon: '#3E88FF',
        oceanic: '#1248A6',
      },
    },
  },
  plugins: [],
}
