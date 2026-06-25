# Voice Search & Navigation Guide

This guide documents the implementation of the **Voice Command & Navigation** feature in the ASRAM website. It is designed to be understood by both non-technical stakeholders and developers who wish to implement similar functionality.

---

## 🎯 Feature Overview

The Voice Search feature allows users to interact with the website using spoken commands. It serves three main purposes:
1.  **Smart Navigation:** Users can say commands like *"Open Careers"* or *"Go to About Us"* to instantly navigate to specific pages.
2.  **Voice Search:** Users can dictate search queries (e.g., *"Heart surgery specialists"*) which are then executed in the site's search engine.
3.  **Context Control:** Users can control the page view with commands like *"Scroll Down"*, *"Go Back"*, or *"Go to Top"*.

The system also provides **audio feedback** (Text-to-Speech), mimicking a conversational assistant (like Siri or Google Assistant) by acknowledging commands and announcing actions.

---

## 👤 User Flow

1.  **Activation:**
    *   User clicks the **Microphone Icon** (Found in the Main Header or Search Page).
    *   An overlay appears with a "Speak now" prompt and a pulsing visual, dimming the background to focus attention.
    *   The system says: *"I'm listening..."*

2.  **Voice Command:**
    *   User speaks naturally.
    *   *Navigation:* "Open Academic Calendar"
    *   *Action:* "Scroll down" or "Go back"
    *   *Search:* "Who is the principal?"

3.  **Processing & Feedback:**
    *   The system transcribes speech to text in real-time.
    *   It uses **Fuzzy Matching** (via `fuse.js`) to understand typos (e.g., "Open Acedemics" -> "Academics").
    *   It identifies if the command is a **Navigation**, **Action**, or **Search Query**.

4.  **Action:**
    *   **If Navigation:** The system says *"Opening Academic Calendar..."* and redirects.
    *   **If Action:** The system says *"Scrolling down..."* and performs the UI action.
    *   **If Search:** The system says *"Who is the principal?"* and redirects to Search Results.

---

## ⚙️ Technical Logic (How it Works)

The feature is built using standard Web APIs (**Web Speech API**) and a lightweight fuzzy-search library via **Fuse.js**.

### Core Components

1.  **`voiceNavigation.js` (The Brain)**
    *   **Navigation Index:** A mapping of keywords to URL paths.
    *   **Action Map:** Hardcoded commands for UI control (scroll, back).
    *   **Fuzzy Search (`fuse.js`):** A library that matches spoken words to the index even if they aren't perfect (handles accents/typos).
    *   **`getSmartNavigation(transcript)`**: The central logic function.

2.  **`AsramMainHeader.jsx` (The Interface)**
    *   Handles the UI overlay and Microphone button.
    *   Manages the **Speech Recognition** lifecycle.
    *   Executes the final Action (Navigate, Scroll, or Search).

### The Logic Flow

```mermaid
graph TD
    A[User Clicks Mic] -->|System speaks| B("I'm listening...")
    B --> C{User Speaks}
    C -->|Transcript| D[Analyze Text]
    D --> E{Action Command?}
    E -- Yes (Back/Scroll) --> F[Execute UI Action]
    E -- No --> G{Fuzzy Match in Index?}
    
    G -- Yes (Score < 0.5) --> H[Smart Navigation]
    G -- No --> I[Regular Search]
    
    H -->|System speaks| J("Opening [Page]...")
    J --> K[Redirect to URL]
    
    I -->|System speaks| L(Repeat Query)
    L --> M[Redirect to /search?q=...]
```

---

## 👨‍💻 Developer Implementation Guide

To implement this in another React application, follow these steps:

### 1. Install Fuse.js
```bash
npm install fuse.js
```

### 2. Create the Navigation Strategy (`voiceNavigation.js`)
Create a utility file to define your "Smart Commands" and Fuzzy Logic.

```javascript
// utils/voiceNavigation.js
import Fuse from 'fuse.js';

export const navigationIndex = [
    { keywords: ["home", "main"], path: "/" },
    { keywords: ["contact"], path: "/contact" },
    // ... more items
];

// Configure Fuzzy Search
const fuse = new Fuse(navigationIndex, {
    includeScore: true,
    threshold: 0.4, // Sensitivity (0.0 = exact, 1.0 = match anything)
    keys: ['keywords']
});

export const getSmartNavigation = (transcript) => {
    const query = transcript.toLowerCase();

    // 1. Check for Actions First
    if (query.includes('scroll down')) return { type: 'action', action: 'scrollDown' };
    if (query.includes('go back')) return { type: 'action', action: 'goBack' };

    // 2. Fuzzy Search for Navigation
    const results = fuse.search(query);
    if (results.length > 0 && results[0].score < 0.5) {
        return {
            type: 'navigation',
            path: results[0].item.path,
            label: results[0].item.keywords[0]
        };
    }
    
    return null; // Fallback to Search
};
```

### 3. Implement the Voice Logic (Component)
In your UI component, interpret the result type.

```javascript
// Helper to switch actions
switch (smartNav.action) {
    case 'goBack': navigate(-1); break;
    case 'scrollDown': window.scrollBy({ top: 500, behavior: 'smooth' }); break;
    // ... handles other cases
}
```

### 4. Safety Timeout Pattern (Critical Code)
*Always* use a safety timeout for TTS to prevent app freezing.

```javascript
const speak = (text, onEnd) => {
    // ... setup utterance ...
    
    // CRITICAL: Safety Timeout
    // If voice hangs, force navigation after 4 seconds
    setTimeout(() => {
        if (onEnd) onEnd(); 
    }, 4000);

    window.speechSynthesis.speak(utterance);
};
```

---

## ❓ Frequently Asked Questions (FAQ)

**Q: What library did you use for this feature?**
**A: Native Web APIs + Fuse.js.**

*   **Speech Recognition:** [Web Speech API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API) (Native Browser API).
*   **Text-to-Speech:** [SpeechSynthesis API](https://developer.mozilla.org/en-US/docs/Web/API/SpeechSynthesis) (Native Browser API).
*   **Matching Logic:** [Fuse.js](https://fusejs.io/) (Lightweight, 2kb dependency) for fuzzy string matching (handling typos).

**Why native APIs?**
*   **Zero Cost:** No Google/AWS cloud fees.
*   **Zero Latency:** Runs locally in the browser/OS.
*   **Privacy:** Audio is processed by the browser/OS provider, not sent to our servers.

**Why Fuse.js?**
It allows users to say imperfect commands. If a user says *"Nursng College"*, Fuse.js correctly matches it to *"Nursing College"*, whereas a standard strict match would fail.
