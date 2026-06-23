# Fitness & Healthcare Tracker

A comprehensive static website for fitness tracking, built using modern HTML, modular CSS (Vanilla), and JavaScript.

## 🚀 Features

- **Responsive Design**: Looks great on Mobile, Tablet, and Desktop devices.
- **Dark & Light Mode**: Seamless theme toggling with preference saved in `localStorage`.
- **Health Calculators**: Interactive BMI Calculator to help monitor weight metrics.
- **Weather Mini App**: Integrates with Open-Meteo API to fetch local weather and suggest suitable workouts (indoor/outdoor).
- **Daily Fitness Tracker**: A To-Do list mini app utilizing `localStorage` to persist your workout tasks. Includes filtering (All, Active, Completed).
- **Interactive UI Components**: 
  - Image slider for workout routines.
  - Animated stat counters.
  - Smooth scrolling and "Back to Top" functionality.
  - Form validations for the Contact page.
  - Google Maps integration on the Contact page.

## 📁 Project Structure

```
/
├── index.html           # Home page (Hero, Stats, Categories, Calculators, Weather)
├── about.html           # About page (Mission and Story)
├── fitness-plans.html   # Workout plans, Image Gallery, Daily Tracker
├── contact.html         # Contact form and Google Maps
├── css/
│   ├── styles.css       # CSS Variables, Design Tokens, Base Styles
│   ├── layout.css       # Nav, Footer, Grids, Responsive Media Queries
│   └── components.css   # Buttons, Cards, Forms, Sliders, Badges
└── js/
    ├── main.js          # Dark mode toggle, Mobile Menu, Form Validation
    ├── calculators.js   # BMI logic
    ├── weather.js       # Open-Meteo API logic and DOM manipulation
    ├── tracker.js       # Daily fitness to-do list logic using localStorage
    └── ui-enhancements.js # Animated counters, Sliders, Back to top
```

## 🛠️ Setup & Running Locally

1. **Clone or Download** the repository to your local machine.
2. Ensure you have an editor like VS Code installed.
3. Use the **Live Server** extension in VS Code. Right-click on `index.html` and select **"Open with Live Server"**.
4. The site will open in your default browser at `http://127.0.0.1:5500`.

## 🌐 Deployment to Netlify

To deploy this project to Netlify (as per Task 5 requirements):

1. Create a free account at [Netlify](https://app.netlify.com/).
2. Drag and drop the entire project folder (containing `index.html`) into the "Sites" tab, OR connect your GitHub repository to Netlify for automatic deployments.
3. Netlify will generate a live URL for your website instantly.

## 📹 Demo Video Instructions

When recording your demo video (3-5 minutes):
1. **Showcase the Homepage**: Scroll through the hero section and animated stats.
2. **Toggle Dark/Light Mode**: Show that it switches cleanly.
3. **BMI Calculator**: Enter dummy data and show the result.
4. **Weather App**: Type in a city (e.g., "London" or "Delhi") and show the real-time weather update and workout suggestion.
5. **Fitness Tracker**: Navigate to the "Plans" page. Add a task, check it off, and delete another. Show the filtering tabs.
6. **Responsive Design**: Open Chrome DevTools (F12), toggle the device toolbar (Ctrl+Shift+M), and show how the layout adapts (Hamburger menu, grid changes).

## 📝 Performance & SEO

- Meta tags are added to all HTML pages for SEO.
- Clean semantic HTML layout.
- Modular CSS to prevent bulky files.
- JavaScript logic is separated into meaningful files to maintain clean code architecture.
