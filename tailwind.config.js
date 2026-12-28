import plugin from 'tailwindcss/plugin';

/** @type {import('tailwindcss').Config} */
export default {
  // Tailwind's hover: variants only apply where the device can really hover, so a tap on a phone does not leave a hover style stuck.
  future: { hoverOnlyWhenSupported: true },
  content: ['./*.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      screens: { cv: '1000px' },
      fontFamily: {
        sans: ['General Sans', 'sans-serif'],
        receipt: ['Departure Mono', 'ui-monospace', 'monospace'],
      },
      // One flat ground per scene. Product grounds are sampled from the product itself.
      colors: {
        sun: '#FFC21A',
        ink: '#16130C',
        paper: '#FBFBF9',
        resume: '#0B6B52',
        leedify: '#0C3B35',
        stockfomo: '#180F0C',
        austin: '#BCD6F0',
        sdk: '#102A43',
        gassure: '#0B46D8',
        autoapply: '#C9D2BB',
        keilah: '#F4C6D2',
        weewoo: '#AAD3DF',
        lot: '#FF5A36',
        years: '#CDBDFF',
        black: { DEFAULT: '#000', 500: '#3A3A49' },
      },
    },
  },
  // touch: makes a link at least 48px tall under a finger, without loosening the layout for a mouse.
  plugins: [plugin(({ addVariant }) => addVariant('touch', '@media screen and (pointer: coarse)'))],
};
