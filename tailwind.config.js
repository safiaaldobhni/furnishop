/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}", // جميع ملفات المشروع في src
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#6B46C1',  // بنفسجي (مثلاً يستخدم في أزرار, عناوين)
          light: '#9F7AEA',
          dark: '#553C9A',
        },
       secondary: {
          DEFAULT: '#000000',      // أسود
          dark: '#111111',         // أسود غامق (اختياري)
          light: '#333333',        // رمادي غامق (اختياري)
        },
        accent: '#D53F8C', // لون تمييز إضافي (اختياري)
        background: '#1A202C', // لون خلفية رئيسي (مثلاً داكن)
        textPrimary: '#1A202C', // لون نص أساسي (أسود غامق)
        textSecondary: '#4A5568', // لون نص ثانوي (رمادي)
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        serif: ['Merriweather', 'serif'],
      },
      fontSize: {
        xs: ['0.75rem', { lineHeight: '1rem' }],   // 12px
        sm: ['0.875rem', { lineHeight: '1.25rem' }], // 14px
        base: ['1rem', { lineHeight: '1.5rem' }],    // 16px
        lg: ['1.125rem', { lineHeight: '1.75rem' }], // 18px
        xl: ['1.25rem', { lineHeight: '1.75rem' }],  // 20px
        '2xl': ['1.5rem', { lineHeight: '2rem' }],   // 24px
        '3xl': ['1.875rem', { lineHeight: '2.25rem' }], // 30px
        '4xl': ['2.25rem', { lineHeight: '2.5rem' }], // 36px
        '5xl': ['3rem', { lineHeight: '1' }],        // 48px
      },
    },
  },
  plugins: [],
}
