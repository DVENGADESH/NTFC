import { useCallback } from 'react';

export const useHaptics = () => {
    const vibrate = useCallback((pattern: number | number[]) => {
        if (navigator.vibrate) {
            navigator.vibrate(pattern);
        }
    }, []);

    const triggerImpact = (style: 'light' | 'medium' | 'heavy' | 'scam') => {
        switch (style) {
            case 'light':
                vibrate(10);
                break;
            case 'medium':
                vibrate(40);
                break;
            case 'heavy':
                vibrate([50, 50, 50]);
                break;
            case 'scam': // Long, urgent pattern for incoming calls
                vibrate([500, 200, 500, 200, 500]);
                break;
        }
    };

    const stop = () => {
        if (navigator.vibrate) {
            navigator.vibrate(0);
        }
    };

    return { triggerImpact, stop };
};
