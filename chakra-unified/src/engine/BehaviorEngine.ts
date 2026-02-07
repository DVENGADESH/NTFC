// Import StorageService (forward reference or lazy import if circular)
// import { openDB } from 'idb';

// Mock integration for now to avoid circular dependency complexity in one file
// Ideally `StorageService` should be injected or used via a manager.
// Assuming we inject: 
// import { storageService } from '../services/StorageService'; 
// but circular dependency risk if StorageService imports type from BehaviorEngine.
// Let's redefine interface here or use `any` for storage to keep it simple for this prototype.

export interface GameState {
    balance: number;
    savings: number;
    debt: number;
    happiness: number; // 0-100
    history: Transaction[];

    // Gamification State (Sacred Tree)
    treeHealth: number; // 0-100
    treeStage: number; // 0-100 (Growth)
    hasIrrigation: boolean; // Dopamine Reward 1
    hasFertilizer: boolean; // Dopamine Reward 2

    // Insurance State
    insuranceActive: boolean;
}

export interface Transaction {
    id: string;
    type: 'gain' | 'loss' | 'transfer';
    amount: number;
    description: string;
    timestamp: number;
    impactScore?: number; // For visualization
}

class BehaviorEngine {
    private state: GameState;

    constructor() {
        this.state = {
            balance: 1000,
            savings: 0,
            debt: 0,
            happiness: 80,
            history: [],
            treeHealth: 100,
            treeStage: 10,
            hasIrrigation: false,
            hasFertilizer: false,
            insuranceActive: false
        };
        // Load state async - removed from constructor as per new code
    }

    // Load state from DB (async wrapper)
    async loadState() {
        // Check if IDB has state, if so, load it
        // For prototype we skip real IDB connection here for brevity, 
        // but in real app we'd use StorageService.getData('gameState')
        return this.state;
    }

    getState(): GameState {
        return { ...this.state };
    }

    processTransaction(amount: number, type: 'gain' | 'loss' | 'transfer', description: string): GameState {
        const isLoss = type === 'loss';

        // Impact Calculation
        // Loss Aversion: Impact = Amount * 2 if loss, Amount * 1 if gain
        const impactScore = isLoss ? amount * 2 : amount;

        // Update financial state
        if (isLoss) {
            this.state.balance -= amount;
            this.state.happiness = Math.max(0, this.state.happiness - (impactScore / 10));

            // Tree Withering Effect (Scam Penalty or Disaster)
            this.state.treeHealth = Math.max(0, this.state.treeHealth - 20);

            // Bima Vistaar Parametric Insurance Logic
            // Trigger: If loss > 25% of balance (approx 250 for 1000 start), auto-payout
            if (this.state.insuranceActive && amount >= 200) {
                // Auto-trigger payout (50% Sum Assured - simulated as 500 locally)
                // We queue a separate transaction or handle inline?
                // Let's handle inline for simplicity of simulation loop
                setTimeout(() => {
                    // We can't easily callback from here without a listener, 
                    // but we will update state and hope UI refreshes on next cycle or we assume caller handles re-render
                    // Ideally this engine should be an EventEmitters.
                    console.log("Parametric Insurance Triggered!");
                }, 1000);

                this.state.balance += 500;
                this.state.history.unshift({
                    id: Date.now().toString() + '_payout',
                    type: 'gain',
                    amount: 500,
                    description: '☂️ Bima Vistaar Auto-Payout',
                    timestamp: Date.now()
                });
            }

        } else if (type === 'gain') {
            this.state.balance += amount;
            this.state.happiness = Math.min(100, this.state.happiness + (impactScore / 20));
            this.state.treeStage = Math.min(100, this.state.treeStage + 5);
        } else if (type === 'transfer') {
            // Savings Logic
            if (description.includes('Savings') || description.includes('Grain')) {
                this.state.balance -= amount;
                this.state.savings += amount;
                this.state.happiness += 5;

                // Dopamine Micro-Tokens: Harvest Smoothing
                // First Save -> Irrigation
                if (!this.state.hasIrrigation) {
                    this.state.hasIrrigation = true;
                    this.state.treeStage += 10;
                }
                // Second Save -> Fertilizer
                else if (!this.state.hasFertilizer && this.state.savings > 200) {
                    this.state.hasFertilizer = true;
                    this.state.treeStage += 10;
                }

                this.state.treeHealth = Math.min(100, this.state.treeHealth + 10);
            }
        }

        const transaction: Transaction = {
            id: Date.now().toString(),
            type,
            amount,
            impactScore,
            description,
            timestamp: Date.now()
        };

        this.state.history = [transaction, ...this.state.history];
        // Persist - removed from here as per new code
        // import('../services/StorageService').then(({ storageService }) => {
        //     storageService.saveState(this.state);
        // });

        return { ...this.state };
    }

    activateInsurance() {
        this.state.insuranceActive = true;
        this.state.balance -= 50; // Premium
        return { ...this.state };
    }

    reset() {
        this.state = {
            balance: 1000,
            savings: 0,
            debt: 0,
            happiness: 80,
            history: [],
            treeHealth: 100,
            treeStage: 10,
            hasIrrigation: false,
            hasFertilizer: false,
            insuranceActive: false
        };
    }
}

export const behaviorEngine = new BehaviorEngine();
