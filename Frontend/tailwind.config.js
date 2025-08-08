** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'practo-blue': '#4A56E2',
        'practo-dark-blue': '#3B47D9',
        'practo-light-blue': '#E8F0FE',
      },
    },
  },
  plugins: [],
}