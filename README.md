# Hakini: Arabic Login Screen

A right-to-left Arabic login screen built with React Native and Expo.

<p align="center"><img src="docs/login-screen.png" width="300" alt="Arabic login screen with email and password fields, a forgot password link and a sign-in button" /></p>

## What is on the screen

- Arabic welcome heading and right-aligned layout
- Email and password fields
- Remember-me checkbox and forgot-password link
- Sign-in button and a sign-up prompt
- Arabic fonts (Kufam and Samim) bundled with the app
- One shared colour file for the whole screen

This is an interface demo. The sign-in button shows a message and is not connected to a server.

## Built with

React Native 0.70, Expo 47, and Expo Font.

## Run it locally

You need Node.js and a phone or emulator that can run an Expo 47 app.

```sh
git clone https://github.com/YazanNazzal/HakiniScreen.git
cd HakiniScreen
npm install
npm start
```

Then press `a` for Android or `i` for iOS (macOS only).

## Project layout

```text
App.js                     Opens the screen
Screen/WelcomeScreen.js    The login screen and its fonts
Component/Colors.js        Colours
Component/icons.js         Icons
assets/Fonts/              Arabic fonts
```

## Author

Yazan Nazzal: [Portfolio](https://yazan-nazzal.vercel.app/) | [LinkedIn](https://www.linkedin.com/in/yazan-nazzal-dev/)
