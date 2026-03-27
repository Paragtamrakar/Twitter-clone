 /** @type {import('tailwindcss').Config} */
export default {
   content: ["*html"],
   theme: {
     extend: {},
   },
   plugins: [],
   /* tailwind.config.js */
theme: {
  extend: {
    fontFamily: {
      twitter: ['"TwitterChirp"', 'system-ui', 'sans-serif'], // Chirp font
    },
    fontSize: {
      base: '15px',
      lg: '17px',
    },
    fontWeight: {
      normal: '400',
      medium: '500',
      bold: '700',
    }
  }
}

 }
 