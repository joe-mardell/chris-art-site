/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        forge: '#1A1714',
        parchment: '#F4EFE6',
        paper: '#FBF8F1',
        rust: '#B5562F',
        petrol: '#274B49',
        brass: '#A9853E',
        steel: '#6E6A63',
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        prose: '68ch',
      },
      typography: ({ theme }) => ({
        forge: {
          css: {
            '--tw-prose-body': theme('colors.forge'),
            '--tw-prose-headings': theme('colors.forge'),
            '--tw-prose-links': theme('colors.rust'),
            '--tw-prose-bold': theme('colors.forge'),
            '--tw-prose-quotes': theme('colors.petrol'),
            '--tw-prose-quote-borders': theme('colors.rust'),
            '--tw-prose-hr': theme('colors.steel') + '40',
          },
        },
      }),
    },
  },
  plugins: [require('@tailwindcss/typography')],
};
