# Fast Multiplication: Carry-Save and Wallace Tree Virtual Lab

**Course:** EEM713 Computer Architecture — Additional Assignment  
**Problem Statement:** 10 — Fast Multiplication: Carry-Save and Wallace Tree  
**Student:** Gaurav Satsangi (Roll No: 2301373, S.No: 19)  
**Team Partner:** Gagan Singh (Roll No: 2301372, S.No: 18)

---

## Overview

This self-contained Virtual Lab (VLab) interactively demonstrates how $n \times n$ unsigned binary multiplication ($n = 4$ to $8$) is accelerated using **Carry-Save Adders (CSAs)** arranged as a **Wallace Tree**. Learners can:

- Explore the **Theory** of partial-product generation, 3:2 (Full Adder) and 2:2 (Half Adder) counters, Wallace tree parallel reduction, and final Carry-Propagate Addition (CPA).
- Follow a guided **Procedure** and test their understanding with **Pre-Test** and **Post-Test** self-check quizzes (5 questions each).
- Run the interactive **Simulation** with decimal or binary inputs, step through every reduction level via **Dot Diagrams**, inspect individual FA/HA counter groupings, view counter/stage statistics, and compare delay against **Sequential Shift-and-Add** and **Array Multiplier** architectures.
- Load **3 Verified Hand-Calculated Test Cases** with one click to cross-check the simulator output.

---

## Project Structure

```text
├── index.html      # Main VLab application structure (Theory, Procedure, Pre-Test, Simulation, Post-Test)
├── styles.css      # Responsive academic UI styling and dot-diagram visualizations
├── app.js          # Wallace Tree reduction engine, delay models, quiz logic, and chart rendering
├── vercel.json     # Vercel static deployment configuration
└── README.md       # Setup, run, and deployment instructions
```

---

## How to Run Locally

Because this VLab is built purely with **HTML + CSS + JavaScript** with zero external build dependencies, you can run it in either of two ways:

### Option 1: Open Directly in Browser
1. Download or extract the project folder.
2. Double-click `index.html` to open it in any modern browser (Chrome, Edge, Firefox, Safari).

### Option 2: Run with a Local HTTP Server (Recommended)
Run any static server in the project directory, for example:
```bash
# Using Python 3
python -m http.server 8080

# Or using Node.js
npx serve .
```
Then open `http://localhost:8080` in your browser.

---

## How to Deploy on Vercel

1. Push the project folder to a GitHub repository (or install the Vercel CLI: `npm i -g vercel`).
2. **Via Vercel Dashboard:** Import the repository at [vercel.com/new](https://vercel.com/new), leave Framework Preset as **Other**, and click **Deploy**.
3. **Via Vercel CLI:** Run `vercel --prod` inside the project directory.
4. Vercel will host `index.html` immediately and provide a live `https://*.vercel.app` URL.
