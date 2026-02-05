#!/usr/bin/env node

const { Command } = require('commander');
const axios = require('axios');
const chalk = require('chalk');
const Table = require('cli-table3');

const program = new Command();

// Raleigh, NC coordinates
const RALEIGH_LAT = 35.7796;
const RALEIGH_LON = -78.6382;
const RADIUS_KM = 50;

// API endpoint
const API_URL = `https://api.adsb.lol/v2/lat/${RALEIGH_LAT}/lon/${RALEIGH_LON}/dist/${RADIUS_KM}`;

async function fetchAircraft() {
  try {
    console.log(chalk.cyan(`\n🛫 Fetching aircraft within ${RADIUS_KM}km of Raleigh, NC...\n`));
    
    const response = await axios.get(API_URL, {
      timeout: 10000,
      headers: {
        'User-Agent': 'raleigh-flights-cli/1.0'
      }
    });

    if (!response.data || !response.data.ac) {
      console.log(chalk.yellow('No aircraft data received.'));
      return;
    }

    const aircraft = response.data.ac;
    
    if (aircraft.length === 0) {
      console.log(chalk.yellow('No aircraft currently in range.'));
      return;
    }

    displayAircraft(aircraft);
    
  } catch (error) {
    if (error.code === 'ECONNABORTED') {
      console.error(chalk.red('Error: Request timed out. Please check your internet connection.'));
    } else if (error.response) {
      console.error(chalk.red(`Error: API returned ${error.response.status} - ${error.response.statusText}`));
    } else if (error.request) {
      console.error(chalk.red('Error: No response from API. Please check your internet connection.'));
    } else {
      console.error(chalk.red(`Error: ${error.message}`));
    }
    process.exit(1);
  }
}

function displayAircraft(aircraft) {
  // Create table with custom styling
  const table = new Table({
    head: [
      chalk.bold.white('Callsign'),
      chalk.bold.white('Altitude (ft)'),
      chalk.bold.white('Speed (kts)'),
      chalk.bold.white('Heading'),
      chalk.bold.white('Aircraft Type')
    ],
    style: {
      head: [],
      border: ['cyan']
    }
  });

  // Sort by altitude (highest first)
  const sortedAircraft = aircraft.sort((a, b) => {
    const altA = a.alt_baro || a.alt_geom || 0;
    const altB = b.alt_baro || b.alt_geom || 0;
    return altB - altA;
  });

  sortedAircraft.forEach(ac => {
    const callsign = ac.flight ? ac.flight.trim() : chalk.dim('N/A');
    const altitude = ac.alt_baro || ac.alt_geom || chalk.dim('N/A');
    const speed = ac.gs || chalk.dim('N/A');
    const heading = ac.track !== undefined ? `${Math.round(ac.track)}°` : chalk.dim('N/A');
    const aircraftType = ac.t || chalk.dim('N/A');

    // Color code altitude
    let altDisplay;
    if (typeof altitude === 'number') {
      if (altitude > 30000) {
        altDisplay = chalk.green(altitude.toLocaleString());
      } else if (altitude > 10000) {
        altDisplay = chalk.yellow(altitude.toLocaleString());
      } else {
        altDisplay = chalk.red(altitude.toLocaleString());
      }
    } else {
      altDisplay = altitude;
    }

    // Color code speed
    let speedDisplay;
    if (typeof speed === 'number') {
      if (speed > 400) {
        speedDisplay = chalk.cyan(speed);
      } else if (speed > 200) {
        speedDisplay = chalk.white(speed);
      } else {
        speedDisplay = chalk.gray(speed);
      }
    } else {
      speedDisplay = speed;
    }

    table.push([
      callsign,
      altDisplay,
      speedDisplay,
      heading,
      aircraftType
    ]);
  });

  console.log(table.toString());
  console.log(chalk.cyan(`\n✈️  Total aircraft: ${chalk.bold(aircraft.length)}\n`));
}

program
  .name('raleigh-flights')
  .description('Track aircraft near Raleigh, NC using ADS-B data')
  .version('1.0.0')
  .action(fetchAircraft);

program.parse(process.argv);
