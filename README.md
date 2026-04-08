# Wall Calendar

A realistic, interactive 3D wall calendar built with Next.js, Framer Motion, and Tailwind CSS. Features an intuitive page-flip animation, date-range selection, persistent notes, and customizable ICS holiday support.

## Screenshots

<div align="center">
   <img src="screenshots/01.png" alt="Screenshot 1" width="800">
   <!-- <img src="screenshots/02.png" alt="Screenshot 2" width="800"> -->
</div>

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the calendar.

## Features

- **3D Page Flip** physically simulates turning a wall calendar month.
- **Responsive Toolbar** elegantly adapts to desktop and mobile environments.
- **Persistent Notes** via lightweight `localStorage` hooks.
- **Custom ICS Integration** utilizing a 0-dependency parser for Google/Apple calendar payloads.
- **Dark Mode** seamlessly toggles CSS variables for day/night themes.

## License

This project is licensed under the MIT License.
