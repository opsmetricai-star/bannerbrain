/** Set NEXT_PUBLIC_IMAGE_GENERATION=on once a paid Gemini image key is connected. */
export const imageGeneration = process.env.NEXT_PUBLIC_IMAGE_GENERATION === "on";
const imageOnly = ["/generate-product-photoshoots", "/fashion-photoshoots", "/ai-images", "/app/photoshoots", "/app/images"];
export const available = (href: string) => imageGeneration || !imageOnly.includes(href.split("?")[0]);
