import { registerSW } from 'virtual:pwa-register'

export function setupPWA() {
    const updateSW = registerSW({
        onNeedRefresh() {
            console.log('New content available, verify to update.')
            // In a real app, show a toast to user
            if (confirm("New content available. Reload?")) {
                updateSW(true);
            }
        },
        onOfflineReady() {
            console.log('App is ready for offline use.')
        },
    })
}
