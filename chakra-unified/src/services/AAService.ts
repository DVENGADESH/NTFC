export interface BankAccount {
    bankName: string;
    mask: string;
    balance: number;
    type: 'SAVINGS' | 'MH_LOAN' | 'KCC';
}

export const AAService = {
    fetchConsent: async (): Promise<boolean> => {
        // Simulate AA Consent Flow delay
        return new Promise(resolve => setTimeout(() => resolve(true), 1500));
    },

    fetchAccounts: async (): Promise<BankAccount[]> => {
        // Simulate data fetch delay
        await new Promise(resolve => setTimeout(resolve, 2000));

        // Mock Data based on typical rural profile
        return [
            { bankName: "SBI Kiosk", mask: "xx44", balance: 520, type: "SAVINGS" },
            { bankName: "Grameen Bank", mask: "xx89", balance: 15000, type: "KCC" } // KCC Loan often negative but here represented as limit? No, balance usually implies asset or liability. Let's say positive for simplicity or handle in UI.
        ];
    }
};
