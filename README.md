# 🌦️ ClimaNow – Weather Web App

ClimaNow is a simple and modern **weather web application** that allows users to check real-time weather conditions for any city in the world.
The app also provides a **5-day forecast, city autocomplete, dynamic weather backgrounds, dark mode, and location-based weather detection**.

This project is built using **HTML, CSS, and JavaScript**, and integrates with external APIs to fetch weather data and images.

---

# 🚀 Features

### 🌍 Search Weather by City

Users can enter a city name and get real-time weather information including:

* Temperature
* Feels-like temperature
* Humidity
* Wind speed
* Weather description

---

### 📍 Use My Location

The app can detect the user's current location using the **Geolocation API** and display the weather automatically.

---

### 🔎 City Autocomplete

While typing a city name, the app suggests matching cities using the **OpenWeather Geocoding API**.

---

### 📅 5-Day Weather Forecast

Displays a daily forecast showing:

* Day of the week
* Weather icon
* Temperature

---

### 🖼️ Dynamic Weather Backgrounds

Background images change automatically based on weather conditions using the **Unsplash API**.

Examples:

* Sunny
* Cloudy
* Rain
* Snow
* Mist

---

### 🌙 Dark Mode

Users can toggle between **light mode and dark mode** for better viewing.

---

### 🌡️ Temperature Unit Toggle

Switch between:

* Celsius (°C)
* Fahrenheit (°F)

---

### 💾 Remember Last City

The last searched city is saved in **localStorage** so the weather appears automatically when the page reloads.

---

# 🛠️ Technologies Used

* **HTML5** – Structure of the app
* **CSS3** – Styling, layout, animations
* **JavaScript (ES6)** – Application logic
* **OpenWeather API** – Weather data
* **Unsplash API** – Weather background images
* **Geolocation API** – Detect user location

---

# 📁 Project Structure

```
ClimaNow
│
├── index.html      # Main UI structure
├── styles.css      # Styling and layout
├── script.js       # Weather logic and API calls
└── README.md       # Project documentation
```

## 📸 Screenshots

### Main UI

![Main UI](screenshots/UI_app.png)

### City Autocomplete Feature

![Autocomplete](screenshots/autocomplete_feature.png)

### Dark Mode + Fahrenheit Toggle

![Dark Mode](screenshots/op2_darkmode_F.png)

### Weather Search Example

![Weather Result](screenshots/Op1.png)

---

# ⚙️ How to Run the Project

1. Clone the repository

```
git clone https://github.com/yourusername/climanow.git
```

2. Open the project folder

```
cd climanow
```

3. Run the project using **VS Code Live Server** or open:

```
index.html
```

in your browser.

---

# 🔑 API Setup

This project requires two API keys.

### OpenWeather API

Get your key from:
https://openweathermap.org/api

Replace in `script.js`:

```javascript
const WEATHER_API_KEY = "YOUR_API_KEY";
```

---

### Unsplash API

Get your key from:
https://unsplash.com/developers

Replace in `script.js`:

```javascript
const UNSPLASH_KEY = "YOUR_API_KEY";
```

---

# 📈 Future Improvements

Possible enhancements:

* Hourly weather forecast
* Weather charts
* Favorite cities
* Weather alerts
* Progressive Web App (PWA)
* Mobile UI improvements

---

# 👨‍💻 Author
Helinia Sarah


