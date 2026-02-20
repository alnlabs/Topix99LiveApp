export const Theme = {
    COLORS: {
        primary: '#0066FF', // Richer Blue
        primaryLight: '#EBF4FF',
        primaryDark: '#004BB3',
        secondary: '#1A1A1A',
        success: '#28A745',
        danger: '#DC3545',
        warning: '#FD7E14',
        info: '#17A2B8',

        // Premium Grayscale
        white: '#FFFFFF',
        gray50: '#F9FAFB',
        gray100: '#F3F4F6',
        gray200: '#E5E7EB',
        gray300: '#D1D5DB',
        gray400: '#9CA3AF',
        gray500: '#6B7280',
        gray600: '#4B5563',
        gray700: '#374151',
        gray800: '#1F2937',
        gray900: '#111827',
        black: '#000000',

        // Semantic
        background: '#FFFFFF',
        surface: '#FFFFFF',
        surfaceSecondary: '#F3F4F6',
        border: '#E5E7EB',
        textMain: '#111827',
        textSecondary: '#4B5563',
        textMuted: '#9BA3AF',
        placeholder: '#D1D5DB',

        // Glassmorphism (Semi-transparent)
        glass: 'rgba(255, 255, 255, 0.8)',
        glassBorder: 'rgba(255, 255, 255, 0.3)',
        overlay: 'rgba(0, 0, 0, 0.4)',
    },

    SPACING: {
        none: 0,
        xxs: 2,
        xs: 4,
        sm: 8,
        md: 12,
        lg: 16,
        xl: 24,
        xxl: 32,
        xxxl: 48,
    },

    TYPOGRAPHY: {
        fontFamily: {
            heading: 'Outfit-Regular',
            body: 'Inter_28pt-Regular',
        },
        size: {
            xs: 10,
            small: 12,
            caption: 13,
            body: 15,
            h3: 18,
            h2: 22,
            h1: 28,
            display: 34,
        },
        weight: {
            light: '300',
            normal: '400',
            medium: '500',
            semibold: '600',
            bold: '700',
            heavy: '900',
        },
        lineHeight: {
            none: 1,
            tight: 1.25,
            snug: 1.375,
            normal: 1.5,
            relaxed: 1.625,
            loose: 2,
        }
    },

    SHADOWS: {
        none: {
            shadowColor: 'transparent',
            elevation: 0,
        },
        subtle: {
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 1 },
            shadowOpacity: 0.05,
            shadowRadius: 2,
            elevation: 1,
        },
        small: {
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.08,
            shadowRadius: 4,
            elevation: 2,
        },
        medium: {
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.12,
            shadowRadius: 8,
            elevation: 4,
        },
        large: {
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 10 },
            shadowOpacity: 0.15,
            shadowRadius: 20,
            elevation: 8,
        },
    },

    RADII: {
        none: 0,
        xs: 4,
        sm: 6,
        md: 8,
        lg: 16,
        xl: 24,
        round: 9999,
    }
} as const;

export default Theme;
