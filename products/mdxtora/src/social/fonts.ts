import { loadFont as loadTamil } from "@remotion/google-fonts/NotoSansTamil";

// Tamil glyphs are not in Space Grotesk / Inter, so Tamil lines use Noto Sans Tamil.
export const tamil = loadTamil("normal", { weights: ["700"], subsets: ["tamil", "latin"] }).fontFamily;
