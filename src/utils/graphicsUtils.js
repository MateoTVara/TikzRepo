export const getLatestGraphics = (graphics, n = 5) => {
  return graphics.slice(-n).reverse();
};

export const getRandomGraphics = (graphics, n = 5) => {
  return [...graphics]
    .sort(() => Math.random() - 0.5)
    .slice(0, n);
};
