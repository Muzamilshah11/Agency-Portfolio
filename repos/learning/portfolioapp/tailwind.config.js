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
        primary: {
          600: '#2563eb', // blue-600
          700: '#1d4ed8', // blue-700
        }
      },
      backgroundImage: {
        'gradient-bg': 'linear-gradient(to bottom right, #f3f4f6, #e5e7eb)', // bg-gradient-to-br from-gray-100 to-gray-200
      }
    },
  },
  plugins: [],
  darkMode: 'class', // Enable dark mode with class strategy
}