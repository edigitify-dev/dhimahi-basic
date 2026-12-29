import SKY from "@/data/skyline";

// Clip path that keeps only the sky of one video frame, so text can sit behind the house
export const skyClip = (frame) => {
    const row = SKY[Math.min(SKY.length - 1, frame)];
    const points = row.map((y, i) => `${(i / 96) * 100}% ${y / 10}%`).reverse();
    return `polygon(0 0,100% 0,${points.join(",")})`;
};
