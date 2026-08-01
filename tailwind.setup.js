/* =========================================================================
   Big Ben Café — Configuration Tailwind (Play CDN)
   Ce fichier doit être chargé JUSTE APRÈS <script src="https://cdn.tailwindcss.com">.
   Il expose la charte graphique du café sous forme d'utilitaires Tailwind
   (bg-gold, text-navy, font-display, animate-float, shadow-luxe, ...)
   utilisables directement dans le HTML.
   ========================================================================= */
tailwind.config = {
    theme: {
        extend: {
            colors: {
                gold: {
                    DEFAULT: '#C9A96E',
                    light: '#E2CC9A',
                    dark: '#B8941F',
                },
                navy: {
                    DEFAULT: '#1B2951',
                    deep: '#0F1A3A',
                },
                burgundy: '#8B2635',
                cream: '#F8F6F0',
                warm: '#FEFCF8',
                ink: '#2C2C2C',
            },
            fontFamily: {
                display: ['"Playfair Display"', 'Georgia', 'serif'],
                sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'sans-serif'],
            },
            borderRadius: {
                luxe: '1.75rem',
            },
            boxShadow: {
                luxe: '0 24px 60px -20px rgba(27, 41, 81, 0.35)',
                gold: '0 12px 30px -8px rgba(201, 169, 110, 0.55)',
                inset: 'inset 0 1px 0 0 rgba(255, 255, 255, 0.6)',
            },
            backgroundImage: {
                'gradient-gold': 'linear-gradient(135deg, #E2CC9A 0%, #C9A96E 45%, #B8941F 100%)',
                'gradient-navy': 'linear-gradient(135deg, #1B2951 0%, #0F1A3A 100%)',
            },
            keyframes: {
                float: {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(-12px)' },
                },
                shimmer: {
                    '0%': { backgroundPosition: '-200% 0' },
                    '100%': { backgroundPosition: '200% 0' },
                },
                'fade-up': {
                    from: { opacity: '0', transform: 'translateY(24px)' },
                    to: { opacity: '1', transform: 'translateY(0)' },
                },
                'scale-in': {
                    from: { opacity: '0', transform: 'scale(.94)' },
                    to: { opacity: '1', transform: 'scale(1)' },
                },
                'bounce-soft': {
                    '0%, 100%': { transform: 'translateY(0)', opacity: '.85' },
                    '50%': { transform: 'translateY(8px)', opacity: '1' },
                },
                'spin-slow': {
                    to: { transform: 'rotate(360deg)' },
                },
            },
            animation: {
                float: 'float 5s ease-in-out infinite',
                shimmer: 'shimmer 6s linear infinite',
                'fade-up': 'fade-up .8s cubic-bezier(.22,1,.36,1) both',
                'scale-in': 'scale-in .6s cubic-bezier(.22,1,.36,1) both',
                'bounce-soft': 'bounce-soft 2.2s ease-in-out infinite',
                'spin-slow': 'spin-slow 22s linear infinite',
            },
            transitionTimingFunction: {
                luxe: 'cubic-bezier(.22, 1, .36, 1)',
            },
        },
    },
};
