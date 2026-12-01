
# IT 313 - Styling and Layout in React Native

**Student:** Eric John Elcamel  
**Section:** IT3R2  
**Project:** Course Catalog Mobile Application

## Project Description

This project is a React Native mobile application that displays a catalog of IT courses. It demonstrates styling, layout, Flexbox, responsive design, and platform-specific styling.

## Features

- Displays five IT courses.
- Uses reusable CourseCard and CourseCatalog components.
- Uses ScrollView to display and scroll through courses.
- Uses Flexbox for arranging course information.
- Uses StyleSheet.create() to organize styles.
- Uses useWindowDimensions() for responsive layouts.
- Uses Platform.select() for Android and iOS shadows.

## Components

### CourseCard.tsx

Displays an individual course, including its course code, title, units, schedule, and tags.

### CourseCatalog.tsx

Stores and displays the list of courses. It uses ScrollView and calculates the card width based on the device screen width.

### index.tsx

Displays the CourseCatalog component as the application's home screen.

## Technologies Used

- React Native
- Expo
- TypeScript
- JavaScript
- Flexbox

## How to Run the Project

1. Install Node.js.
2. Open the project folder in VS Code.
3. Open the terminal.
4. Install dependencies:

   ```bash
   npm install
   ```

5. Start the Expo development server:

   ```bash
   npx expo start
   ```

6. Scan the QR code using Expo Go to open the application.

## Responsive Design

The application uses useWindowDimensions() to detect screen width changes. The course cards use 92% of the available screen width.

## Platform-Specific Styling

Platform.select() applies iOS shadow properties and Android elevation to the course cards.
