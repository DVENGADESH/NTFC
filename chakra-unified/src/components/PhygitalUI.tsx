import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import { Sprout, Coins, CloudRain, Skull, Shield, Zap } from 'lucide-react';

interface ValueDisplayProps {
    value: number;
    type: 'currency' | 'savings' | 'debt';
    label?: string; // Localized label
    unit?: string;  // Localized unit name (Raagi, Credits)
}

export const PhygitalIcon = ({ type, className }: { type: string; className?: string }) => {
    const { theme } = useTheme();

    // Map metaphors to icons based on theme
    const getIcon = () => {
        if (theme.type === 'mandi') {
            switch (type) {
                case 'savings': return <Sprout className={className} />;
                case 'debt': return <Skull className={className} />;
                case 'currency': return <Coins className={className} />;
                case 'insurance': return <Shield className={className} />; // Umbrella
                default: return <Sprout className={className} />;
            }
        } else {
            switch (type) {
                case 'savings': return <Zap className={className} />; // Fuel
                case 'debt': return <CloudRain className={className} />; // Backlog (rainy days?)
                case 'currency': return <Coins className={className} />;
                case 'insurance': return <Shield className={className} />;
                default: return <Zap className={className} />;
            }
        }
    };

    return getIcon();
};

export const ValueDisplay: React.FC<ValueDisplayProps> = ({ value, label, type, unit }) => {
    const { theme } = useTheme();
    const metaphor = theme.metaphors[type as keyof typeof theme.metaphors] || label;

    return (
        <motion.div
            className="flex items-center p-4 rounded-xl shadow-md"
            style={{ backgroundColor: theme.colors.background, color: theme.colors.text }}
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            whileHover={{ scale: 1.05 }}
        >
            <div className="mr-4 p-3 rounded-full" style={{ backgroundColor: theme.colors.secondary + '20' }}>
                <PhygitalIcon type={type} className="w-8 h-8" />
            </div>
            <div>
                <p className="text-sm opacity-75 uppercase tracking-wider">{metaphor}</p>
                <div className="text-3xl font-bold tracking-tight" style={{ color: type === 'debt' ? '#E53935' : theme.colors.primary }}>
                    {value} {unit && <span className="text-sm font-normal opacity-70">{unit}</span>}
                </div>
            </div>
        </motion.div>
    );
};

export const ScenarioCard = ({ title, description, onAction }: { title: string, description: string, onAction: () => void }) => {
    const { theme } = useTheme();

    return (
        <motion.div
            className="p-6 rounded-2xl shadow-lg m-4 max-w-sm"
            style={{ backgroundColor: theme.colors.background, borderLeft: `6px solid ${theme.colors.accent} ` }}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
        >
            <h2 className="text-xl font-bold mb-2" style={{ color: theme.colors.text }}>{title}</h2>
            <p className="mb-4 text-base" style={{ color: theme.colors.text }}>{description}</p>
            <button
                onClick={onAction}
                className="w-full py-3 rounded-lg font-semibold text-white shadow-md active:scale-95 transition-transform"
                style={{ backgroundColor: theme.colors.primary }}
            >
                Proceed
            </button>
        </motion.div>
    );
}
