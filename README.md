# UrbanX

UrbanX brings traffic, parking, street lighting and air quality into a single dashboard for the Mumbai metropolitan area.

![Traffic analytics for Borivali, with hourly traffic volume, congestion, speed and vehicle count](docs/screenshots/analytics.png)

The traffic chart shows two rush-hour peaks. The summary above it describes current conditions. Change the area in the sidebar to move between Borivali, Thane and Kalyan.

## Compare two districts

Choose Borivali, note the hour of peak traffic, then switch to Thane and compare the same time window. Open the [district maps](#district-maps) to see how the location list follows the selection. This is a quick way to explore how the [shared area state](src/contexts/CityContext.tsx) connects multiple views.

The dashboard uses sample data for this walkthrough. A change in the chart demonstrates the interaction and does not establish actual traffic conditions.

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

Open the address Vite prints. The links above assume port 5173. [Development mode](src/components/auth/ProtectedRoute.tsx) opens the dashboard directly. No registration is required.

## Data and implementation

- **Interface** · React 18, TypeScript, React Router and Tailwind CSS. [CityContext](src/contexts/CityContext.tsx) holds the selected area.
- **Charts** · [Analytics panels](src/components/analytics/) use Nivo. Traffic, parking and alert values include generated examples.
- **Air quality** · The [AQI service](src/services/aqi.ts) uses sample readings by default. To request station data, set a browser-safe `VITE_WAQI_TOKEN` in `.env.local`. Vite exposes this value to visitors. Set `VITE_ENABLE_AQI_MODEL=true` to train the [experimental predictor](src/services/ml/aqi_predictor.ts) on generated history. Restart Vite after changes.

## District maps

[Map View](http://localhost:5173/map) uses Leaflet and OpenStreetMap tiles. The dashboard shows three sample locations per district and the full maps show five. Hover over a circle to read its sample intensity. The selected area appears first. If tiles are unavailable, the location list stays visible with a retry button.

![Borivali and Thane with sample crowd intensity circles over OpenStreetMap](docs/screenshots/map.png)
