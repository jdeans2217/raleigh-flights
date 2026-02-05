# Raleigh Flights Tracker 🛫

A Node.js CLI tool for tracking aircraft near Raleigh, NC in real-time using ADS-B data from adsb.lol.

## Features

- 📡 Real-time aircraft tracking within 50km of Raleigh, NC
- 🎨 Color-coded display for easy reading
- 📊 Formatted table showing key flight information
- ⚡ Fast and simple to use

## Installation

```bash
# Install dependencies
npm install

# Make the script executable (already done)
chmod +x bin/raleigh-flights.js

# Optional: Install globally
npm link
```

## Usage

```bash
# Run directly
node bin/raleigh-flights.js

# Or use npm script
npm start

# If installed globally
raleigh-flights
```

## Display Information

The tool displays the following information for each aircraft:

- **Callsign**: Flight identifier
- **Altitude**: Height in feet (color-coded)
  - 🟢 Green: > 30,000 ft (cruise altitude)
  - 🟡 Yellow: 10,000 - 30,000 ft
  - 🔴 Red: < 10,000 ft (takeoff/landing)
- **Speed**: Ground speed in knots (color-coded by speed)
- **Heading**: Direction in degrees
- **Aircraft Type**: ICAO aircraft type code

Aircraft are sorted by altitude (highest first).

## Data Source

This tool uses the free adsb.lol API:
- **API**: https://api.adsb.lol
- **Endpoint**: `/v2/lat/35.7796/lon/-78.6382/dist/50`
- **Coverage**: 50km radius around Raleigh, NC (35.7796°N, 78.6382°W)
- **No authentication required**

## Requirements

- Node.js 14.x or higher
- Internet connection

## Dependencies

- **commander**: CLI framework
- **axios**: HTTP client for API requests
- **chalk**: Terminal color output
- **cli-table3**: Table formatting

## Example Output

```
🛫 Fetching aircraft within 50km of Raleigh, NC...

┌──────────┬──────────────┬─────────────┬─────────┬───────────────┐
│ Callsign │ Altitude (ft)│ Speed (kts) │ Heading │ Aircraft Type │
├──────────┼──────────────┼─────────────┼─────────┼───────────────┤
│ UAL1234  │ 38,000       │ 456         │ 270°    │ B738          │
│ DAL5678  │ 25,000       │ 412         │ 180°    │ A320          │
│ N12345   │ 3,500        │ 120         │ 90°     │ C172          │
└──────────┴──────────────┴─────────────┴─────────┴───────────────┘

✈️  Total aircraft: 3
```

## License

MIT

## Author

Built for tracking aircraft around Raleigh-Durham International Airport (RDU) and the surrounding area.
