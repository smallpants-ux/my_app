# **Mood Palette Journal (감정 색상 일기장) - Blueprint**

## **1. Overview**
**Mood Palette Journal** is an immersive digital diary that transforms users' daily reflections into living abstract art. By analyzing the emotional tone of journal entries in real-time using the Gemini API, the application dynamically blends colors and textures, creating a unique visual representation of the user's emotional state. It bridges the gap between traditional text journaling and expressive visual art.

## **2. Detailed Outline**

### **Design & Aesthetics**
- **Modern Minimalist UI:** A clean, distraction-free interface that prioritizes the "canvas" (the diary entry area).
- **Dynamic Backgrounds:** Real-time color transitions using CSS variables and multi-layered gradients.
- **Glassmorphism/Frosty Textures:** UI elements like buttons and text areas will use backdrop-filters to feel integrated into the colorful background.
- **Expressive Typography:** High-contrast headings and legible, comfortable body text for journaling.
- **Premium Feel:** Subtle noise textures and deep, soft shadows for a tactile, high-end experience.
- **Responsive Design:** Fluid layouts that adapt perfectly from mobile screens to large desktop monitors.

### **Key Features**
- **Real-time AI Sentiment Analysis:** Uses Gemini API to detect emotional keywords and tones as the user types (with debouncing).
- **Live Color Blending:** Maps emotions (Joy, Sadness, Anger, Calm, etc.) to specific hex codes and generates smooth linear/radial gradients.
- **Abstract Mode:** A dedicated view that hides the text, leaving only the generated color palette and textures—a digital "painting" of the day.
- **Image Export:** Ability to save the abstract canvas as a PNG file.
- **Monthly Emotional Calendar:** A grid view where each day is represented by its dominant mood color/abstract, allowing users to see their emotional trends over time.
- **Local Persistence:** Saving entries to `localStorage` (or IndexedDB) to keep data private and accessible.

### **Technical Stack**
- **Frontend:** Vanilla HTML5, CSS3 (Modern Features: `@container`, `:has()`, `oklch`), Vanilla JavaScript (ES Modules).
- **AI:** Gemini API for natural language processing and emotional mapping.
- **Graphics:** CSS Gradients & Canvas API for the abstract art generation and export.

## **3. Implementation Plan & Steps**

### **Phase 1: Foundation & Core UI**
- [x] Create basic project structure with ES modules.
- [x] Define the global CSS variable system (colors, spacing, shadows).
- [x] Implement the responsive layout: Home view and Journaling view.
- [x] Set up the "Canvas" background component.

### **Phase 2: AI Integration & Color Logic**
- [x] Implement the Gemini API client (simulated keyword-based analysis).
- [x] Develop the debouncing logic for real-time input analysis.
- [x] Create the Emotion-to-Color mapping system.
- [x] Implement the smooth background transition logic (Three.js Shaders).

### **Phase 3: Abstract Mode & Export**
- [x] Build the "Complete Abstract" transition (UI fading, texture enhancement).
- [x] Implement PNG export functionality using Canvas API.
- [ ] Add "Save/Finish" workflow with local storage.

### **Phase 4: History & Calendar View**
- [x] Create the Monthly Calendar component.
- [ ] Implement the logic to retrieve and display historical mood abstracts.
- [ ] Add navigation between the calendar and individual entries.


### **Phase 5: Polish & Refinement**
- [ ] Add noise textures and glassmorphism effects.
- [ ] Refine animations and transitions for a "liquid" feel.
- [ ] Perform accessibility audit and fix issues.
- [ ] Final testing and bug fixes.
