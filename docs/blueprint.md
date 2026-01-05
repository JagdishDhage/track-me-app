# **App Name**: Discipline Mirror

## Core Features:

- Floating Task Controller: A system-level floating UI for task management (start, pause, resume, end) with category selection.  Persistent across apps and reboots.
- Task Engine: Background service to accurately track task durations, idle time, and interruptions. Handles task restoration after app kill or device reboot.
- Firestore Integration: Data storage in Firestore with offline persistence.  Includes data structure, optimized queries, and batched writes.
- Daily Timeline: A chronological visualization of daily tasks with color-coded categories, duration display, and highlighted gaps/idle time.
- Productivity Metrics: Automatic computation of key metrics: productive time, distraction time, focus ratio, deep work blocks, discipline/consistency scores.  Stored daily in Firestore.
- AI Analysis and Feedback: Analyzes time wastage patterns, habit loops and lifestyle imbalances by leveraging ChatGPT, and delivers strict, data-driven feedback on improvement plans using the output of the AI tool.
- AI Prompt Generation: Dynamically generates context-aware prompts for the AI analysis system, tailoring the AI's output for maximum relevance and actionable insights.

## Style Guidelines:

- Primary color: Dark slate blue (#37474F) for a serious and analytical feel.
- Background color: Light gray (#ECEFF1), nearly white to ensure focus on data.
- Accent color: Vivid red-orange (#FF5722) for warnings and critical alerts, grabbing the user's attention.
- Body font: 'Inter', sans-serif for clean readability of analysis and data. Headline Font: 'Space Grotesk' to provide a clear indication of the text hierarchy.
- Minimalist icons to represent task categories, focus modes, and alerts. Use color sparingly, and ensure high contrast.
- Clean and data-focused dashboard layout. Emphasize clarity, organization, and scannability. Use of card-based layouts for different metrics.
- Subtle animations and transitions to enhance user experience.  Avoid excessive animations to maintain focus on content.