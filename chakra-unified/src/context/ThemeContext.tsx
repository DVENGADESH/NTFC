import { createContext, useContext, useState, type ReactNode } from 'react';

export type ThemeType = 'mandi' | 'campus';

interface Metaphors {
    currency: string;
    savings: string; // e.g. Grain Sack
    debt: string;    // e.g. Pest/Locust
    insurance: string; // e.g. Umbrella
    gain: string;    // e.g. Harvest
    loss: string;    // e.g. Drought/Flash Flood
}

interface ThemeConfig {
    name: string;
    type: ThemeType;
    colors: {
        primary: string;
        secondary: string;
        background: string;
        text: string;
        accent: string;
    };
    metaphors: Metaphors;
}

const THEMES: Record<ThemeType, ThemeConfig> = {
    mandi: {
        name: 'Mandi & Sacred Soil',
        type: 'mandi',
        colors: {
            primary: '#8D6E63', // Earthy Brown
            secondary: '#4CAF50', // Crop Green
            background: '#FFF8E1', // Pale Yellow (Sunlight)
            text: '#3E2723', // Dark Brown
            accent: '#FFD700', // Gold (Grain)
        },
        metaphors: {
            currency: 'Raagi',
            savings: 'Grain Sack',
            debt: 'Locust',
            insurance: 'Umbrella',
            gain: 'Bumper Harvest',
            loss: 'Crop Failure',
        },
    },
    campus: {
        name: 'Campus Map & Dream Path',
        type: 'campus',
        colors: {
            primary: '#3F51B5', // Indigo
            secondary: '#00BCD4', // Cyan
            background: '#FAFAFA', // White/Light Grey
            text: '#212121', // Dark Grey
            accent: '#FF4081', // Pink (Energy)
        },
        metaphors: {
            currency: 'Credits',
            savings: 'Fuel',
            debt: 'Backlog',
            insurance: 'Extra Life',
            gain: 'Level Up',
            loss: 'Server Crash',
        },
    },
};

interface ThemeContextType {
    theme: ThemeConfig;
    toggleTheme: () => void;
    setTheme: (type: ThemeType) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
    const [currentTheme, setCurrentTheme] = useState<ThemeType>('mandi');

    const toggleTheme = () => {
        setCurrentTheme(prev => (prev === 'mandi' ? 'campus' : 'mandi'));
    };

    const setTheme = (type: ThemeType) => {
        setCurrentTheme(type);
    }

    const value = {
        theme: THEMES[currentTheme],
        toggleTheme,
        setTheme
    };

    return (
        <ThemeContext.Provider value={value}>
            {children}
        </ThemeContext.Provider>
    );
};

export const useTheme = () => {
    const context = useContext(ThemeContext);
    if (context === undefined) {
        throw new Error('useTheme must be used within a ThemeProvider');
    }
    return context;
};
