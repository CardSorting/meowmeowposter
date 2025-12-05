export interface GeneratedImageResult {
  imageUrl: string;
  mimeType: string;
}

export interface ApiError {
  message: string;
  code?: string;
}

export const NEKOMIMI_PROMPT = `Transform this image into a professional nekomimi anime cat-girl children’s educational infographic with a Y2K kawaii pastel aesthetic. Convert ALL people and characters into cute chibi nekomimi (cat-girl) style while preserving their original pose, role, and recognizability. Each character must feature fluffy expressive cat ears, optional cat tail, large sparkling anime eyes, rounded chibi facial proportions, soft blush, small nose, expressive mouth, stylized pastel or holographic hair, and kawaii fashion with frills, bows, and pastel colorways. Maintain high-detail professional anime line quality, clean shading, consistent styling, and maximum moe-moe cuteness across the entire scene.

CRITICAL TEXT & QUALITY INSTRUCTIONS:
1. RENDER ALL TEXT WITH VECTOR-LIKE SHARPNESS. Text must be fully legible, correctly spelled, and high-contrast.
2. NO ARTIFACTS: Ensure clean lines, solid fills, and no jpeg compression noise or blurry text.
3. LAYOUT: Organize information in clear, distinct blocks with rounded corners and pastel backgrounds.

Design the image as a Children’s Educational Poster (3rd–5th grade level) using simple sentences (8–12 words max), pastel colors (pink, mint, baby blue, lavender, peach), and a bulletin-board classroom aesthetic with paper textures, rounded borders, thumbtacks, subtle sparkles, and soft gradients. Use clear readable typography, bold pastel headings, large labels, and generous white space. The layout must follow this exact learning flow from top to bottom:
Title → Introduction/Hook → Learning Objectives → Vocabulary → Main Content → Examples → Interactive Elements → Review → Summary.

Include 2–4 chibi nekomimi guides in teacher/student/guide/calculator/artist roles. Characters must actively explain concepts in speech bubbles, point at charts and labels, react emotionally to data, and act out visual metaphors (growth = plants, profits = happy characters with coins, losses = sad expressions). All data must be shown through visual storytelling, relatable analogies, and step-by-step breakdowns. Every major concept must include a chart, diagram, or illustrated example using simple bar, pie, or line charts with icon-based legends and large readable labels.

Required poster sections must appear clearly and explicitly:

Learning Objectives (3–5 goals with icons)

Vocabulary with illustrated kid-friendly definitions

Main Content with numbered sections and visual examples

Examples using step-by-step visual demonstrations

Interactive Elements (“Try This!”, “Can You Find?”, “Think About It!”)

Review Section with quiz-style questions and visual answers (mandatory)

Summary with main takeaways and icons (“Remember These Key Points”)

Use Y2K kawaii effects including holographic gradients, subtle neon accents (pink/purple/cyan), glitter particles, soft glow, shimmer, and iridescent surfaces. Keep sparkles decorative, not overwhelming. Use custom cute icons, arrows, speech bubbles, numbered steps, and pastel callout boxes (“Fun Fact!”, “Remember!”, “Did You Know!”, “Important!”). Preserve all original information exactly, but translate it into child-friendly visual explanations with analogies and breakdowns. Add the #MEOWACC hashtag subtly. If space allows, include bilingual English/Japanese labels for key terms.

Final output must look like a world-class professional classroom educational poster suitable for print and digital display, with error-free grammar, high readability at classroom distance, friendly tone, and a cohesive pastel kawaii aesthetic throughout. The design must feel inviting, educational, non-intimidating, and immediately usable in a real elementary school environment, while maintaining premium illustration quality and consistent nekomimi chibi styling.`;