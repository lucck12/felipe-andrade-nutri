/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#101719', // fundo principal
        deep: '#172322', // seções alternadas
        card: '#202D2B', // cards e elementos
        bone: '#E9EAE5', // títulos / fundo das seções claras
        mist: '#858F8B', // textos secundários (sobre fundo escuro)
        slate: '#4A5553', // textos secundários sobre fundo claro (derivado para contraste AA)
        pine: '#155E60', // botões principais
        'pine-hover': '#1B7173',
        sage: '#BFD8CF', // detalhes e ícones
        teal: '#347F7C', // turquesa complementar
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'Cambria', 'serif'],
        sans: ['Manrope', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      maxWidth: { site: '76rem' },
      borderRadius: { DEFAULT: '6px' },
      keyframes: {
        marquee: { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } },
      },
      animation: { marquee: 'marquee 40s linear infinite' },
    },
  },
  plugins: [],
}
