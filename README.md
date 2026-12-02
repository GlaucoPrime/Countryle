# 🌍 Countryle — Country Guessing Game

A geography-based guessing game developed with **HTML5, CSS3 and Vanilla JavaScript**, challenging players to identify a randomly selected country through geographical and demographic clues.

🔗 **Live Demo:** https://countryle1.netlify.app/

## 📌 Overview

Countryle is an interactive browser game in which players must discover a secret country within a maximum of six attempts.

Each guess provides contextual information about the selected country, allowing players to compare its characteristics against those of the target country and progressively narrow down the possibilities.

The project focuses on DOM manipulation, data modeling, conditional logic, state management and interactive user experience without requiring a backend or external API.

## ✨ Features

- **Random country selection:** A target country is selected at the beginning of each game.
- **Six-attempt challenge:** Players have a limited number of attempts to identify the correct country.
- **Dynamic suggestions:** An HTML datalist provides country suggestions while typing.
- **Geographical feedback:** Guesses display hemisphere and continent information, with visual indicators for matching attributes.
- **Population comparison:** Population differences are categorized by proximity, accompanied by directional indicators.
- **Coordinate guidance:** Geographic coordinates and directional arrows help players estimate the target's location.
- **Input validation:** Empty inputs and countries outside the available dataset are handled with feedback messages.
- **Game state control:** Once the game ends, further guesses are disabled.
- **Theme switching:** A toggle allows players to switch between light and dark themes.

## 🧠 Game Mechanics

The game follows a simple feedback-driven interaction cycle:

1. A country is randomly selected from the local dataset.
2. The player enters a country name.
3. The application validates the input against the available countries.
4. The submitted country is compared with the target.
5. The interface displays geographical and demographic clues.
6. The process repeats until the player identifies the target or reaches the attempt limit.

### Feedback System

| Attribute | Feedback |
|---|---|
| Hemisphere | Indicates whether the guessed country shares the target's hemisphere |
| Continent | Identifies whether both countries belong to the same continent |
| Population | Classifies population proximity and indicates whether the guessed country has a larger or smaller population |
| Coordinates | Displays latitude and longitude with directional guidance |

The population comparison uses a relative difference threshold of 20% to identify approximate proximity.

## 🛠️ Technology Stack

| Technology | Responsibility |
|---|---|
| HTML5 | Semantic structure and game components |
| CSS3 | Layout, visual feedback, themes and responsive styling |
| JavaScript (ES6+) | Game logic, state management, validation and DOM manipulation |

### Architecture

The application follows a lightweight client-side architecture, separating presentation, styling and game behavior into independent files.

- `index.html` — Application structure and interface elements.
- `style.css` — Visual design, CSS variables, theme definitions and component styling.
- `script.js` — Dataset, target selection, validation, feedback calculations and game lifecycle.

## 📂 Project Structure

```text
Countryle/
├── index.html
├── script.js
└── style.css
```

## 🚀 Getting Started

### Prerequisites

- A modern web browser.
- Git (optional).
- A local development environment.

### Installation

Clone the repository:

```bash
git clone https://github.com/GlaucoPrime/Countryle.git
```

Navigate to the project directory:

```bash
cd Countryle
```

Open `index.html` in your browser.

Alternatively, use the Live Server extension in Visual Studio Code for local development.

## 🔍 Technical Highlights

This project demonstrates practical application of:

- Array manipulation and object-based data modeling.
- Randomized selection algorithms.
- DOM manipulation and dynamic element creation.
- Event-driven programming.
- Conditional logic and comparative calculations.
- Client-side state management.
- CSS custom properties for theme management.
- Input validation and user feedback.

## 🔮 Potential Improvements

Possible future enhancements include:

- Expanding the country dataset to cover all internationally recognized countries.
- Implementing a daily challenge mode.
- Adding persistent statistics and player performance tracking.
- Supporting multiple languages and country name aliases.
- Introducing a restart mechanism and improved accessibility.
- Adding automated tests for game logic and comparison rules.

## 👨‍💻 Author

**Glauco Vinícius Barbosa Telino**

Systems Analysis and Development student at IFPE, interested in software engineering, web development and interactive applications.

- GitHub: https://github.com/GlaucoPrime
- LinkedIn: https://linkedin.com/in/glauco-telino

---

*Countryle was developed as a practical project to explore interactive web development, data-driven interfaces and game logic using native web technologies.*
