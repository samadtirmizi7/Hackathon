---
description: How to run both Frontend and Backend
---

To run the full application, follow these steps:

### 1. Start the Backend
Open a terminal in the `Backend` directory and run:
```bash
npm run dev
```
This will start the Express server on port 5000 (unless changed in `.env`). It will also initialize the `data/` folder for JSON storage.

### 2. Start the Frontend
Open a **separate** terminal in the `Frontend` directory and run:
```bash
npm start
```
This will start the Expo development server. You can then:
- Press **a** to open in an Android Emulator.
- Press **i** to open in an iOS Simulator.
- Press **w** to open in your Web Browser.
- Scan the QR code with the **Expo Go** app on your physical phone.

### 💡 Tips
- Keep both terminals running while you test the app.
- The Backend must be running for features like Login, SignUp, Appointments, and Records to work correctly.
