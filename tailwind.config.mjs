/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: '#2C3E35',
          light: '#D4E8B0',
          cream: '#F5F5F4',
          green: '#2C3E35', // Mapping old name to new value for safety
          gold: '#D4E8B0',  // Mapping old name to new value for safety
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      }
    }
  },
  plugins: [],
}

