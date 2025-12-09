# ♾️ Scroll Protocol (Speculative Design)

> "In the future, doomscrolling isn't a bad habit—it's a normalized, supported lifestyle."

**Scroll Protocol** is a speculative design project and VR web experiment. It explores the concept of "Time Distortion" in social media consumption. By separating the experience into **Desktop** (Social UI) and **VR** (Immersive) modes, it critiques how interfaces gamify attention and warp our perception of passing time.

## 🔗 Live Demo
**[Click here to try the experience](https://YOUR-USERNAME.github.io/YOUR-REPO-NAME/)**
*(Replace this link after you activate GitHub Pages)*

## 🧠 The Concept
The application simulates a "doomscroll" loop with a twist:
1.  **Time Distortion:** The interface cheerfully notifies you that hours have passed, even though it has only been seconds.
2.  **Positive Reinforcement:** Instead of warning you to stop, the UI encourages you: *"You have been scrolling for 4 hours. You are doing great!"*
3.  **Dual Perception:**
    * **Desktop Mode:** Represents the "distracted" view with likes, comments, and clutter.
    * **VR Mode:** Represents the "dissociated" view—pure content consumption with no escape.

## 🕹️ How to Use

### 1. Desktop Mode (Presentation)
* **Best for:** Projectors, laptops, mobile phones without headsets.
* **Experience:** Simulates a standard TikTok/Reels interface.
* **Mechanic:** Displays vertical video loops. An HTML popup appears every 10 seconds (simulating 1 hour) to encourage the user to keep scrolling.

### 2. VR Mode (Immersive)
* **Best for:** VR Headsets (Meta Quest, Cardboard, etc.).
* **Experience:** Removes all UI clutter. The user is inside the content bubble.
* **Mechanic:** Displays 360° video loops. A "Heads-Up Display" (HUD) floats in 3D space, showing the time distortion text directly in the user's field of view.

## 📂 Project Structure

```text
/
├── index.html       # Main entry point (Mode selection & A-Frame scene)
├── style.css        # Styles for Desktop UI, Popups, and Layout
├── app.js           # Logic for Timer, Mode Switching, and Video Control
└── videos/          # Video assets (MP4)
    ├── video1.mp4
    └── ...