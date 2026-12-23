export const mockDelay = (ms = 800): Promise<void> => new Promise((resolve) => setTimeout(resolve, ms));
