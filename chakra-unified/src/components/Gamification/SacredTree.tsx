import { motion } from 'framer-motion';
import { Sprout, TreeDeciduous, Flower2, Droplets, Sun } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

interface SacredTreeProps {
    stage: number; // 0-100 Growth Stage
    health: number; // 0-100 Health
    hasIrrigation: boolean; // Dopamine Reward 1
    hasFertilizer: boolean; // Dopamine Reward 2
}

export const SacredTree = ({ stage, health, hasIrrigation, hasFertilizer }: SacredTreeProps) => {
    const { theme } = useTheme();

    // Determine Tree Icon based on Stage
    const getTreeIcon = () => {
        if (stage < 30) return <Sprout size={64} className="text-green-400" />;
        if (stage < 70) return <TreeDeciduous size={96} className="text-green-600" />;
        return <TreeDeciduous size={128} className="text-green-800" />;
    };

    return (
        <div className="relative w-full h-64 flex flex-col items-center justify-end overflow-hidden rounded-xl border-b-4 border-amber-800"
            style={{ background: 'linear-gradient(to top, #e6d5ac 0%, #87CEEB 100%)' }}>

            {/* Background Elements */}
            <motion.div
                className="absolute top-4 right-4 text-yellow-400"
                animate={{ rotate: 360 }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            >
                <Sun size={48} />
            </motion.div>

            {/* Irrigation Pipe (Dopamine Reward) */}
            {hasIrrigation && (
                <motion.div
                    initial={{ x: -50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    className="absolute bottom-2 left-8 text-blue-500 flex flex-col items-center"
                >
                    <Droplets className="animate-bounce mb-1" size={24} />
                    <div className="w-2 h-16 bg-gray-400 rounded-t-lg border-2 border-gray-600"></div>
                </motion.div>
            )}

            {/* Main Tree */}
            <motion.div
                initial={{ scale: 0.5, y: 50 }}
                animate={{ scale: 1, y: 0 }}
                transition={{ type: "spring", bounce: 0.4 }}
                style={{
                    filter: health < 50 ? 'grayscale(0.8) sepia(0.4)' : 'none',
                    opacity: health < 20 ? 0.6 : 1
                }}
            >
                {getTreeIcon()}
            </motion.div>

            {/* Fertilizer Indicator (Dopamine Reward) */}
            {hasFertilizer && (
                <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute bottom-4 right-12"
                >
                    <Flower2 size={32} className="text-pink-500 animate-pulse" />
                </motion.div>
            )}

            {/* Health Bar Overlay */}
            <div className="absolute top-2 left-2 w-32 bg-white/50 backdrop-blur rounded-lg p-1">
                <div className="text-xs font-bold mb-1 opacity-70">Tree Health</div>
                <div className="w-full h-2 bg-gray-300 rounded-full overflow-hidden">
                    <motion.div
                        className="h-full bg-green-500"
                        animate={{ width: `${health}%` }}
                        style={{ backgroundColor: health < 30 ? 'red' : 'green' }}
                    />
                </div>
            </div>

            {hasIrrigation && (
                <div className="absolute top-12 left-2 bg-blue-100 text-blue-800 text-[10px] px-2 py-1 rounded-full font-bold shadow-sm border border-blue-200">
                    AUTOMATED IRRIGATION ON
                </div>
            )}
        </div>
    );
};
