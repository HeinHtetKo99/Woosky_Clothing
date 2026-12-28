# Woosky Clothing

A React Native shopping app built as a project for an online class. It uses Expo, Expo Router, Gluestack UI, and NativeWind.

## Features

- Browse product categories and a paginated product list
- View product details and toggle favourites
- Access cart, checkout, and profile screens
- Sign in, register, and verify an account
- Refresh product results with pull-to-refresh

## Getting started

### Requirements

- Node.js and npm
- The API URL and image URL provided for the class project
- Expo Go or an iOS/Android development environment

### Install and run

```bash
npm install
npx expo start
```

Use the Expo CLI prompts to open the app on a device, simulator, or web browser.

## API configuration

Create a `.env` file in the project root and set the API endpoints supplied for the class:

```dotenv
EXPO_PUBLIC_BASE_URL=<class-api-base-url>
EXPO_PUBLIC_IMG_URL=<class-image-base-url>
```

The `.env` file is ignored by Git. Do not commit private credentials or environment-specific values.

## Useful commands

```bash
npm run web       # Start the web version
npm run ios       # Run on an iOS simulator/device
npm run android   # Run on an Android emulator/device
npm run build     # Export the web build
```

## Learning project

This app is intended for online-class practice and demonstration. Configure it with the class API before using features that load or update server data.
