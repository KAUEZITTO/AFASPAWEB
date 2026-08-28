/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      // ===== Design system AFASPA =====
      colors: {
        // Azul marinho (fundos / cor primária)
        navy: {
          950: '#0B1F4D', // tom principal de escuro
          900: '#10255E',
          800: '#162E73',
          700: '#1D3A8F',
          deep: '#131E45', // tom mais escuro para gradiente
        },
        // Rosa/magenta vibrante (destaque / CTA)
        magenta: {
          300: '#F277B4',
          400: '#EC54A0',
          500: '#EC1E79', // primário rosa
          600: '#E6007E', // tom mais saturado (CTA)
          700: '#C2006A',
        },
        // Neutros usados sobre fundo escuro
        ink: {
          DEFAULT: '#0B1F4D',
          light: '#1B2A55',
        },
      },
      fontFamily: {
        // Títulos institucionais (bold/condensado) + texto corrido
        display: ['"Archivo Black"', '"Segoe UI"', 'system-ui', 'sans-serif'],
        heading: ['"Archivo"', '"Segoe UI"', 'sans-serif'],
        body: ['"Inter"', '"Segoe UI"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 8px 30px rgba(11,31,77,0.12)',
        magenta: '0 10px 30px rgba(230,0,126,0.35)',
      },
      backgroundImage: {
        // Faixas orgânicas de separação de seções
        'diagonal-navy':
          'linear-gradient(135deg, #0B1F4D 0%, #131E45 60%, #162E73 100%)',
        'hero-pattern':
          'radial-gradient(circle at 85% 20%, rgba(230,0,126,0.35) 0%, transparent 45%), linear-gradient(120deg, #0B1F4D 0%, #131E45 55%, #162E73 100%)',
      },
    },
  },
  plugins: [],
};