/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        numo: {
          primary: '#5B9AA0',
          'primary-light': '#DCEBEC',    // أزرق مخضر هادئ (الرئيسي)
          secondary: '#F4B393',  // خوخي ناعم (أزرار وإبراز)
          accent: '#F6D88B',     // أصفر فاتح (نجوم وشارات)
          success: '#8FC1A0',    // أخضر نعناعي (نجاح وإنجاز)
          creamy: '#FAF7F2',     // كريمي (الخلفية العامة)
          teen: '#44607A',
          'teen-light': '#E9EEF3',
          star: '#F6D88B',
          'star-dark': '#B8921A',
          'accent-hover': '#E3C06F',       // أزرق رمادي (واجهة المراهقين 13-17)
          surface: '#FFFFFF',
          danger: '#E57373',
          border: '#E8E3DA'
        }
      },
      fontFamily: {
        tajawal: ['Tajawal', 'sans-serif'],
      },
      borderRadius: {
        'numo': '1.25rem',
        'numo-lg': '1.75rem',
      },
      boxShadow: {
        'numo-soft': '0 4px 20px -2px rgba(91, 154, 160, 0.08)',
        'numo-card': '0 2px 10px rgba(0, 0, 0, 0.03)',
      }
    },
  },
  plugins: [],
}