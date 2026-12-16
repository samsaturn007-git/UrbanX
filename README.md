# UrbanX

UrbanX brings traffic, parking, street lighting and air quality into a single dashboard for the Mumbai metropolitan area.

![Traffic analytics for Borivali, with hourly traffic volume, congestion, speed and vehicle count](docs/screenshots/analytics.png)

The traffic chart shows two rush-hour peaks. The summary above it describes current conditions. Change the area in the sidebar to move between Borivali, Thane and Kalyan.

## From a trend to an incident

Open **Alerts** to filter the incident list by category and severity. The frequency chart covers the last 24 hours. Each entry below it gives the location and age of the report.

![Alerts view with severity filters, response time, the daily frequency chart and a traffic incident](docs/screenshots/alerts.png)

### Local routes

| View | What to look for |
| --- | --- |
| [Dashboard](http://localhost:5173/dashboard) | Street lights, parking occupancy, traffic and air quality |
| [Traffic](http://localhost:5173/analytics?section=traffic) | Hourly flow and current speed |
| [Parking](http://localhost:5173/analytics?section=parking) | Available spaces and occupancy over time |
| [Alerts](http://localhost:5173/alerts) | Incident filters and response times |

The analytics tab is part of the URL. You can bookmark a view or change `section` to `lights`, `environmental` or `security`.

## Start the dashboard

Use Node.js and npm. The Vite development server runs the interface without a separate backend.

```sh
git clone https://github.com/samsaturn007-git/UrbanX.git
cd UrbanX
npm ci
npm run dev
```

Open the address Vite prints. The links above assume port 5173. [Development mode](src/components/auth/ProtectedRoute.tsx) opens the dashboard directly. No registration is required. Initial loading can take a while because the browser trains the air quality predictor on startup.

## Data and implementation

- **Interface** · React 18, TypeScript, React Router and Tailwind CSS. [CityContext](src/contexts/CityContext.tsx) holds the selected area.
- **Charts** · [Analytics panels](src/components/analytics/) use Nivo. Traffic, parking and alert values include generated examples.
- **Air quality** · The [AQI service](src/services/aqi.ts) requests station data and falls back to sample readings. The [TensorFlow.js predictor](src/services/ml/aqi_predictor.ts) trains on generated history.

Use this as a dashboard prototype. The map depends on external Google Maps services. If the heatmap fails to load, open Analytics or Alerts directly. Both views work independently of the map.
