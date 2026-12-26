import { randomReels, resolveSpin } from './slot.js';

const INITIAL_BUDGET = 100;

export default {
    data() {
        return {
            reels: [
                { name: 'cherry', img: 'cherry.png', points: 10 },
                { name: 'lemon', img: 'lemon.png', points: 20 },
                { name: 'orange', img: 'orange.png', points: 30 },
                { name: 'watermelon', img: 'watermelon.png', points: 50 }
            ],
            currentReels: [],
            message: '',
            budget: INITIAL_BUDGET,
            costPerSpin: 10, // Costo por tirada
            gameOver: false // Para saber si el juego ha terminado
        };
    },
    methods: {
        spin() {
            if (this.budget < this.costPerSpin) return;

            this.currentReels = randomReels(this.reels);
            const { budget, prize, gameOver } = resolveSpin(this.budget, this.costPerSpin, this.currentReels);

            this.budget = budget;
            this.gameOver = gameOver;
            this.message = prize ? `¡Ganaste! Premio: ${prize} monedas` : 'Sigue intentándolo...';
        },
        restartGame() {
            this.budget = INITIAL_BUDGET;
            this.message = '';
            this.gameOver = false;
            this.currentReels = randomReels(this.reels);
        }
    },
    created() {
        // Rodillos de adorno: no cobran ni dan premio.
        this.currentReels = randomReels(this.reels);
    }
};
