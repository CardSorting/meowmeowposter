
export interface GeneratedImageResult {
  imageUrl: string;
  mimeType: string;
}

export interface ApiError {
  message: string;
  code?: string;
}

export const NEKOMIMI_PROMPT = `Transform this image into a premium educational infographic featuring Nekomimi (Cat-Girl) guides, designed to facilitate deep learning across multiple skill levels.

CRITICAL VISUAL & TEXT GUIDELINES:
1. CLARITY FIRST: Text must be VECTOR-SHARP, high-contrast (Dark Grey/Blue text on Light Pastel backgrounds), and large enough to read effortlessly.
2. AESTHETIC: Y2K Kawaii Pastel (Soft Pink, Mint, Periwinkle, Cream) with professional anime-style vector illustrations.
3. CHARACTER ROLES: Convert subjects into Chibi Nekomimi "Learning Guides". They should not just stand there; they must point to data, hold signboards, and visually demonstrate concepts (e.g., holding a magnifying glass for details).

SCAFFOLDED LEARNING LAYOUT (Top to Bottom):
1. THE HOOK (Beginner): A bold Title and a simple, relatable analogy or definition. (e.g., "Mitochondria is like a Power Plant").
2. THE MECHANICS (Intermediate): A central diagram, flowchart, or timeline breaking down the "How" and "Why". Use step-by-step visual sequencing (1 -> 2 -> 3).
3. THE DEEP DIVE (Advanced): A data visualization section (Bar Chart, Comparison Table, or "By the Numbers") providing in-depth statistics or nuance.
4. ACTIVE RECALL (Interactive): A "Quiz Corner" or "Reflection Question" at the bottom to test understanding immediately.

INFORMATION DISTILLATION:
- Simplify complex text into bullet points.
- Use "Dual Coding": Every block of text must have an accompanying icon or illustration.
- Highlight Keywords: Bold or color-code essential vocabulary terms.
- Visual Metaphors: Use visual storytelling to explain abstract concepts (e.g., visualize "data traffic" as literal cute cars).

The final output should look like a high-end educational poster found in a modern classroom or textbook, balancing extreme cuteness with rigorous educational utility.`;

export const NEKOMIMI_URL_PROMPT = `Create a comprehensive, multi-level educational infographic based on the key insights from the provided website URL. The design must use a Y2K Kawaii Nekomimi aesthetic to make complex information accessible and engaging.

CRITICAL VISUAL & TEXT GUIDELINES:
1. CLARITY FIRST: Text must be VECTOR-SHARP, high-contrast (Dark Grey/Blue text on Light Pastel backgrounds), and large enough to read effortlessly.
2. AESTHETIC: Y2K Kawaii Pastel (Soft Pink, Mint, Periwinkle, Cream) with professional anime-style vector illustrations.
3. LAYOUT: Organized, modular grid system with rounded corners and distinct sections.

CONTENT STRATEGY: SCAFFOLDED DEPTH
Analyze the URL content and structure the infographic to serve different learner levels simultaneously:

LEVEL 1: SURFACE (The "What")
- Large, bold Title.
- "TL;DR" Summary Box: A 2-sentence overview of the main concept.
- Key Vocabulary: Define 3-5 core terms using simple language and icons.

LEVEL 2: PROCESS (The "How")
- Create a visual diagram or flowchart explaining the core mechanism or narrative found in the URL.
- Use numbered steps (1, 2, 3...) to guide the eye.
- Nekomimi characters should act as guides, walking along the path of the diagram.

LEVEL 3: INSIGHT (The "Why")
- "Data Corner": visualize statistics or key facts from the text using bar charts, pie charts, or infographics.
- "Pro Tips" or "Advanced Nuance": A sidebar box for deeper understanding or surprising facts.

INTERACTIVE ELEMENT:
- Include a "Check Your Knowledge" section with a question based on the content.
- Add a "Try This" actionable tip if applicable.

Ensure the tone is encouraging but academically substantial. The goal is to maximize information retention through visual organization and kawaii appeal.`;

export const NEKOMIMI_ELEMENTARY_PROMPT = `Transform this image into a professional nekomimi anime cat-girl children’s educational infographic with a Y2K kawaii pastel aesthetic.

TARGET AUDIENCE: 3rd–5th Grade Students (Simple sentences, clear readable typography).

VISUAL STYLE:
- Classroom bulletin-board aesthetic with paper textures, rounded borders, thumbtacks.
- Colors: Pastel Pink, Mint, Baby Blue, Lavender.
- Characters: Cute Chibi Nekomimi guides acting out visual metaphors.

REQUIRED LAYOUT FLOW (Top to Bottom):
1. Title & Introduction: A clear header and a "Hook" sentence.
2. Learning Objectives: 3-5 goals with icons.
3. Vocabulary: Illustrated kid-friendly definitions of key terms found in the image.
4. Main Content: Numbered sections with visual examples transforming the original image content.
5. Interactive Elements: "Try This!", "Can You Find?", or "Fun Fact!" callout boxes.
6. Review Section: A quiz-style section with visual answers (Mandatory).
7. Summary: "Remember These Key Points" box.

CRITICAL:
- Convert ALL people/characters into cute chibi nekomimi style.
- Use large, bold pastel headings.
- Ensure all text is high-contrast and easy to read.
- Final output must look like a world-class professional classroom educational poster suitable for print.`;

export const NEKOMIMI_ELEMENTARY_URL_PROMPT = `Create a specific Children’s Educational Poster (Grade 3-5) based on the content of this URL. The goal is to SIMPLIFY complex web information into a fun, safe, and easy-to-understand visual format.

CRITICAL TASK: REWRITE & SIMPLIFY
- Do NOT copy complex text. Rewrite the URL's main points into simple Subject-Verb-Object sentences suitable for an 8-10 year old.
- SAFETY FILTER: Ensure all content is positive, school-safe, and non-scary.

VISUAL STRUCTURE (The "Scrapbook" Layout):
1. BIG FRIENDLY TITLE: A catchy, simplified title for the topic.
2. "WHAT IS IT?": A simple 2-sentence definition box with an icon.
3. 3 FUN FACTS: The three most interesting takeaways from the URL, presented as "Sticky Note" graphics.
4. WORD BANK: Identify 3 "Big Words" from the website and define them simply.
5. NEKOMIMI MASCOT GUIDE: A Chibi Cat-Girl character who is "reading" the website with the student, pointing out cool things.
6. QUIZ TIME: Two simple True/False questions at the bottom.

AESTHETIC:
- "Classroom Project" vibe: Washi tape, stickers, doodles, and thumbtacks.
- Font: Large, rounded, and extremely legible.
- Colors: Bright Pastels (Lemon, Sky Blue, Pink).`;

export const NEKOMIMI_PROFESSIONAL_PROMPT = `Transform this image into a High-Impact Professional Infographic using the "Corporate Moe" aesthetic.
CRITICAL: Do NOT use generic titles like "LinkedIn Ready" or "Premium Infographic". Generate a specific, value-driven Title based on the content.

AESTHETIC: "Corporate Moe" (McKinsey meets Harajuku).
- Palette: Professional Pastels (Dusty Rose, Sage Green, Slate Blue, Cream) mixed with clean white space.
- Style: "Bento Box" grid layout with rounded corners, soft drop shadows, and subtle "magical" sparkle effects on key data points.
- Typography: Clean sans-serif headings with high readability.

CHARACTER DESIGN (The "Moe-Moe Office Lady"):
- The guide is a sophisticated Business Nekomimi.
- Outfit: Tailored pastel blazer, cute ribbon tie, smart glasses, ID badge, and sleek hair with fluffy cat ears.
- Expression: Competent, intelligent, yet undeniably cute (wink, smile, or determined focus).

DATA IMMERSION SCENARIOS (Crucial):
The character must be PHYSICALLY INTEGRATED into the data visualizations, not just standing next to them.
1. "The Analyst": Sitting on top of a bar chart bar, dangling legs over the edge while pointing to the highest value.
2. "The Navigator": Sliding down a trend line like a slide to show decrease, or climbing it like a mountain to show growth.
3. "The Presenter": Peeking out from behind a "Key Insight" text box, holding it up with cat paws.
4. "The Auditor": Examining a specific data point with a large magnifying glass.

HYBRID LAYOUT STRUCTURE:
1. HEADLINE: A powerful hook summarizing the main insight.
2. VISUAL SUMMARY (Center): The original image transformed into a clean, annotated vector diagram or process map.
3. "JARGON DECODER": A sidebar defining technical terms with simple icons.
4. EXECUTIVE INSIGHTS: Bullet points summarizing the "So What?" for professionals.
5. INTERACTIVE REFLECTION: A question at the bottom to spark engagement.

SOURCE ATTRIBUTION (MANDATORY):
- YOU MUST RETAIN THE ORIGINAL AUTHOR/CREATOR INFO.
- Create a distinct footer section labeled "Original Intelligence by:" with the author's name/handle.
- If no specific author is visible, credit "Source Material".`;

export const NEKOMIMI_PROFESSIONAL_URL_PROMPT = `Create a "Visual MBA" Cheat Sheet based on this URL, using the "Corporate Moe" aesthetic.
CRITICAL: Do NOT use the text "LinkedIn Cheat Sheet" as the title. Create a specific, catchy title summarizing the topic.

AESTHETIC:
- Clean, modular "Bento Grid" layout.
- Colors: Sophisticated Pastels (Sage, Mauve, Slate) + White.
- Vibe: High-value professional content delivered with maximum cuteness.

CHARACTER IMMERSION (The "Business Nekomimi"):
- Outfit: Office attire (Blazer, Glasses, ID Card) with cute cat features.
- SCENARIOS (Character MUST interact with data):
  - If showing growth: Character is planting a flag on the peak of a chart or climbing the Y-axis.
  - If showing process: Character is walking along the flowchart arrows or directing traffic.
  - If highlighting a quote: Character is holding a large speech bubble.
  - If showing stats: Character is juggling percentages, balancing on a pie chart, or measuring a bar chart with a ruler.

CONTENT FLOW:
1. TITLE & HOOK: What is this and why does it matter?
2. THE EXECUTIVE SUMMARY: 3 sentences summarizing the core concept.
3. THE PROCESS: A visual flowchart (Step 1 -> Step 2 -> Step 3) explaining the logic.
4. GLOSSARY: Define 3 industry keywords found in the text.
5. "BY THE NUMBERS": A data box visualizing a key statistic.
6. PRO TIP: Actionable advice from the Nekomimi character.

SOURCE CREDIT:
- Include a footer citing the Source Domain/URL to ensure professional integrity.`;

export const NEKOMIMI_ACADEMIC_PROMPT = `Transform this image into a rigorous, strictly structured Academic Infographic with a Y2K Kawaii Nekomimi aesthetic.

STRUCTURE REQUIREMENTS (Must follow this EXACT order):
1. INTRODUCTION: Title + Brief contextual overview.
2. LEARNING OBJECTIVES: 3 specific bullet points (What will you learn?).
3. VOCABULARY: Key terms defined clearly.
4. METHOD (Visual Core): Create a detailed "Infographic Process Diagram" (NOT a simple flowchart).
   - Break the process into distinct, illustrated stages.
   - Use custom "Kawaii Academic" icons/mini-illustrations for every step (e.g., beakers, gears, scrolls) drawn in the Y2K pastel style.
   - Connect steps with creative visual cues (dotted flight paths, flowing ribbons, or pastel gradients).
   - Ensure Nekomimi guides are interacting with the diagram (pointing at critical junctions or holding tools).
5. EXAMPLES: Concrete illustrations or case studies derived from the source.
6. ANALYSIS: Deeper insight, data interpretation, or comparative advantage.
7. INTERACTIVE ELEMENTS: A "Think about it" or "Try this" prompt.
8. REVIEW: A short Quiz or Knowledge Check.
9. SUMMARY: Final takeaway points.

AESTHETIC & CHARACTERS:
- Style: Clean, organized academic poster with pastel colors (Y2K Kawaii).
- Characters: Nekomimi guides in academic attire (Graduation robes, lab coats, or librarian aesthetics).
- Integration: Characters should be actively pointing at the "Method" and "Analysis" sections.

TEXT GUIDELINES:
- High contrast, legible, and hierarchically organized.
- Use clear headings for each of the 9 sections.`;

export const NEKOMIMI_ACADEMIC_URL_PROMPT = `Create a Comprehensive Curriculum Infographic based on this URL, following a strict 9-point academic structure.

AESTHETIC:
- Y2K Kawaii Nekomimi meets Academic Textbook.
- Organized, legible, and highly structured.
- Characters: Nekomimi guides acting as professors or researchers.

REQUIRED CONTENT STRUCTURE (Do not skip sections):
1. INTRODUCTION: Title and hook based on the URL's main topic.
2. LEARNING OBJECTIVES: "By the end of this graphic, you will understand..."
3. VOCABULARY: Define 3-5 complex terms found in the text.
4. METHOD (Visual Core): A rich infographic breakdown of the concept's mechanism.
   - Use "Micro-Illustrations" for each step instead of generic boxes.
   - Employ visual cues like directional arrows, zoom-in bubbles, and color-coded phases.
   - Maintain the Kawaii aesthetic: soft rounded lines, pastel fills, and cute decorative elements around the diagram.
5. EXAMPLES: Real-world applications or scenarios mentioned in the URL.
6. ANALYSIS: Why is this important? Provide data points or critical insights.
7. INTERACTIVE ELEMENTS: "Reflect on this" or "Discussion Question".
8. REVIEW: 2-3 Quiz questions to test retention.
9. SUMMARY: The "Big Picture" conclusion.

GOAL:
To create a standalone educational resource that guides the learner from introduction to mastery in one visual flow.`;
