export const REEL_COUNT = 3;
export const PRIZE_MULTIPLIER = 3;

export function randomReels(symbols) {
    return Array.from({ length: REEL_COUNT }, () => symbols[Math.floor(Math.random() * symbols.length)]);
}

// Cobra la tirada y, si todos los rodillos coinciden, suma el premio.
export function resolveSpin(budget, cost, reels) {
    const isWin = reels.every((reel) => reel.name === reels[0].name);
    const prize = isWin ? reels[0].points * PRIZE_MULTIPLIER : 0;
    const newBudget = budget - cost + prize;

    return { budget: newBudget, prize, gameOver: newBudget < cost };
}
