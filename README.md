# 🌦️MausamMitra(Weather Alert) App

A simple website that shows the weather of any city and **warns you when conditions may be unsafe**, such as extreme heat, cold, strong wind, rain, thunderstorm or polluted air.


---

## 1. Why this project?

Most weather websites show a lot of numbers. This app also tells you, in simple words, **whether you need to be careful** and what to do, for example "wear a mask" or "carry an umbrella".

---

## 2. What can it do?

| Feature | What it means for you |
|---|---|
| 🔍 City search | Type a city name. Suggestions appear while you type. |
| 📍 My Location | Shows the weather where you are. |
| 🏙️ Default city | If location is blocked or unavailable, Lucknow is shown. |
| 🌡️ Current weather | Temperature, feels like, humidity, wind, UV index, sunrise and sunset. |
| 🍃 Air quality | Shows how clean or polluted the air is. |
| 📅 5-day forecast | High and low temperature and chance of rain. |
| ⚠️ Alerts | Coloured warnings for risky conditions. |
| 💡 Advice | A short, practical tip. |
| 🔁 °C / °F | Change the temperature unit. |
| ⭐ Favourite cities | Save cities and open them with one click. |
| 🕘 Recent searches | Your last 5 searches, with a Clear button. |
| ⚖️ Compare | See two cities side by side. |
| 🗺️ Map | Shows the searched city on a map. |
| 🎨 Themes | Background changes for sunny, cloudy, rainy and night. |

---

## 3. How to use the website

1. **Open the website.** Allow location access to see your local weather. If you do not, you will see Lucknow.
2. **Search a city.** Type a name such as `Delhi` and press **Search**.
3. **Read the result.** Check the temperature, air quality, alerts and advice.
4. **Look ahead.** Scroll to see the 5-day forecast and the map.
5. **Save a favourite.** Use the star option. Click the city's name later to open it again, or `×` to remove it.
6. **Compare.** Click **Compare** and enter two cities.
7. **Change the unit.** Use the **°C / °F** button.
8. **Clear history.** Click **Clear** beside Recent Searches.

---

## 4. What is used to build it?

**MERN** means MongoDB, Express, React and Node.js.

| Tool | Simple meaning | Its job here |
|---|---|---|
| **React** | Builds the screens | Search box, cards and buttons |
| **Vite** | Runs and builds the React app | Makes development fast |
| **Node.js** | Runs JavaScript outside the browser | Runs the server |
| **Express** | Helps create a server | Receives requests and sends replies |
| **MongoDB Atlas** | A database on the internet | Stores searches and favourites |
| **Mongoose** | Connects Node.js to MongoDB | Saves and reads data |
| **Open-Meteo** | Free weather service, no API key | City, weather and air quality data |
| **Leaflet + OpenStreetMap** | Free map tools | Shows the map |
| **CSS** | Styles web pages | Colours, layout and themes |

---

## 5. How does it work?

```text
You  →  React (screen)  →  Open-Meteo (geocoding, weather & air quality)
              ↓
        Express (server)  →  MongoDB Atlas (history & favourites)
```

1. You type a city (or allow browser location).
2. React (`weatherApi.js`) calls Open-Meteo directly from your browser to get coordinates, weather, 5-day forecast, and air quality.
3. React checks the alert rules and builds the advice line—so weather still works even if the backend server is asleep or offline.
4. For manual searches and favourites, React calls the Express server to save/load data in MongoDB (automatic initial loads are not saved).

### Server API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| `GET` | `/api/history` | Get last 5 recent searches |
| `POST` | `/api/history` | Save a manual search (deduplicated, newest first, max 5) |
| `DELETE` | `/api/history` | Clear recent searches |
| `GET` | `/api/favorites` | Get saved favourite cities |
| `POST` | `/api/favorites` | Add a favourite city |
| `DELETE` | `/api/favorites/:city` | Remove a favourite city |

---

## 6. Alert rules

| Alert | When it appears |
|---|---|
| 🔥 Heat | Temperature is 40°C or more |
| ❄️ Cold | Temperature is 5°C or less |
| 💨 Strong wind | Wind is 40 km/h or faster |
| 🌧️ Rain | It is raining or drizzling |
| ⛈️ Thunderstorm | There is a thunderstorm |
| 😷 Poor air | Air Quality Index (US AQI) is above 150 |
| ✅ No alerts | None of the above |

> These are simple rules made for this project. They are **not official government warnings**.

---

## 7. MongoDB explained

### What is stored?
- **Recent searches:** the cities you searched.
- **Favourite cities:** the cities you saved.

No passwords or personal accounts are stored by the app. It has no login, so **everyone using the same website sees the same history and favourites**.

### Set up MongoDB Atlas
1. Create a free account at [mongodb.com/atlas](https://www.mongodb.com/atlas).
2. Create a **free cluster**. A cluster is your database server on the internet.
3. Under **Database Access**, create a database user and password.
4. Under **Network Access**, add your current IP address.
5. Click **Connect → Drivers** and copy the connection string (also called the URI).

### What is the URI?
It is the **address of your database**.

```text
mongodb+srv://USERNAME:PASSWORD@YOUR-CLUSTER.mongodb.net/weatherdb?retryWrites=true&w=majority
```

| Part | Meaning |
|---|---|
| `USERNAME` and `PASSWORD` | Your database user |
| `YOUR-CLUSTER.mongodb.net` | Where your database is |
| `weatherdb` | Database name |

### See your data
In Atlas, open **Data Explorer → your cluster → weatherdb**, then click refresh.

---

## 8. Run it on your computer

**You need:** Node.js (version 22 or newer), a MongoDB Atlas account and an internet connection.

### Step 1: Add your database address
Create a file named `.env` inside the `server` folder:

```text
MONGODB_URI=your_connection_string_here
```

⚠️ Never share this file or upload it to GitHub.

### Step 2: Start the server
```bash
cd server
npm install
node --env-file=.env server.js
```

### Step 3: Start the website
Open a second terminal:

```bash
cd client
npm install
npm run dev
```

### Step 4: Open it
Go to `http://localhost:5173`.

---

## 9. Put it online

**Live website:** `https://YOUR-SITE.vercel.app`
**Backend:** https://mausammitra-2iax.onrender.com

The app is deployed in two parts:
- **Frontend** (what you see) on **Vercel**
- **Backend** (server and database connection) on **Render**

### Step 1: Upload to GitHub
Push the project to GitHub **without** the `.env` file.

### Step 2: Allow database access
In MongoDB Atlas, open **Network Access** and add `0.0.0.0/0` so Render can connect. This allows any IP address, so use a strong password.

### Step 3: Deploy the backend on Render
Create a **New → Web Service**, select the repository and use these settings:

| Setting | Value |
|---|---|
| Root Directory | `server` |
| Build Command | `npm install` |
| Start Command | `node server.js` |
| Environment Variable | `MONGODB_URI` = your connection string |

### Step 4: Connect frontend and backend
The file `client/vercel.json` sends every `/api` request to the backend:

```json
{
  "rewrites": [
    {
      "source": "/api/:path*",
      "destination": "https://mausammitra-2iax.onrender.com/api/:path*"
    }
  ]
}
```

### Step 5: Deploy the frontend on Vercel
Choose **Add New → Project**, import the repository and use these settings:

| Setting | Value |
|---|---|
| Root Directory | `client` |
| Framework Preset | Vite |
| Build Command | `npm run build` |
| Output Directory | `dist` |

> A free Render service sleeps when unused. History and favourites may take about a minute to respond on the first visit.

---

## 10. Folder structure

```text
weather-alert/
├── client/              # What you see (React)
│   └── src/
│       ├── App.jsx      # Main screen and logic
│       ├── App.css      # Design
│       └── main.jsx     # Starts React
├── server/              # Behind the scenes (Express)
│   ├── models/          # Shape of the saved data
│   ├── server.js        # Routes and alert rules
│   └── .env             # Secret database address (not uploaded)
└── README.md            # This guide
```

---

## 11. Main server routes (API)

A route is an address the website uses to ask the server for something.

| Method | Route | What it does |
|---|---|---|
| GET | `/api/suggest?q=...` | Suggests city names |
| GET | `/api/weather/:city` | Gets weather, air quality and alerts |
| GET | `/api/history` | Gets recent searches |
| DELETE | `/api/history` | Clears recent searches |

Routes for location and favourites are also in `server/server.js`.

---

## 12. Common problems

| Problem | What to do |
|---|---|
| "MONGODB_URI is blank" | Start with `node --env-file=.env server.js` |
| "bad auth" | Check the database username and password |
| Connection timeout | Check Atlas **Network Access** |
| Nothing in Atlas | Search a city, then refresh Data Explorer |
| My Location not working | Allow location in your browser |
| Map is empty | Check your internet connection |

---

## 13. Limitations

- Needs an internet connection.
- No user login.
- Weather values may differ slightly from other weather websites.
- Alerts appear only on the website; no message is sent to you.

---

## 14. Future scope

| Idea | In simple words |
|---|---|
| 👤 User login | Each person gets their own favourites and history |
| 🔔 Notifications | Get a warning on your phone or by email |
| 🎚️ Personal alert limits | Choose when you want to be warned |
| 📈 Hourly graph | See how temperature changes during the day |
| 🌐 Hindi and other languages | More people can use it |
| 📱 Mobile app | Install it like a normal app |
| 📴 Offline mode | See the last result without internet |
| 🤖 Smart advice | Tips based on your daily plans |
