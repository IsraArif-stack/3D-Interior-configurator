# 🏠 3D Interior Design Configurator

A modern web-based **3D Interior Design Configurator** developed using **HTML, CSS, JavaScript, and Three.js**. The application enables users to design and visualize interior spaces by placing interactive 3D furniture models inside a virtual room. Users can customize furniture, change colors, switch between day and night modes, save their designs, browse a furniture catalogue, and generate a quotation.

---

# 📖 Project Description

Interior designing traditionally requires significant time and imagination to visualize how furniture will appear inside a room. This project provides an interactive solution where users can arrange furniture within a 3D environment before making purchasing or design decisions.

The system allows users to create room layouts by adding furniture models, moving them freely, rotating them, changing their appearance, and viewing the final design in real time.

This project was developed as part of an internship to demonstrate practical implementation of **Three.js** for creating interactive web-based 3D applications.

---

# 🎯 Objectives

The main objectives of this project are:

- Develop an interactive 3D room environment.
- Allow users to place multiple furniture models.
- Enable drag-and-drop interaction.
- Allow furniture rotation and repositioning.
- Provide furniture color customization.
- Implement Day/Night lighting mode.
- Save and reload room layouts.
- Display a furniture catalogue.
- Generate a furniture quotation.
- Create a responsive and user-friendly interface.

---

# ✨ Features

## 🏡 Home Page

- Professional landing page
- Navigation bar
- Modern responsive layout
- Start Designing button

---

## 🛋️ Room Designer

- Interactive 3D room
- Floor and walls
- Orbit camera controls
- Grid helper
- Multiple furniture models

Supported furniture:

- Sofa
- Bed
- Wardrobe
- Coffee Table
- Indoor Plant

---

## 🖱️ Furniture Interaction

Users can:

- Add furniture
- Select furniture
- Drag furniture
- Rotate furniture
- Delete furniture
- Move furniture with keyboard
- Snap furniture to grid

---

## 🎨 Customization

- Furniture color changer
- Day mode
- Night mode
- Professional lighting

---

## 💾 Design Management

- Save room design
- Load saved design
- Reset room
- Local Storage support

---

## 📚 Furniture Catalogue

Displays:

- Furniture names
- Description
- Price (PKR)
- Search functionality
- Responsive cards

---

## 💰 Quote Page

Displays:

- Furniture list
- Individual prices
- Total quotation
- Generate Quote
- Print Quote

---

# 🛠️ Technologies Used

## Frontend

- HTML5
- CSS3
- JavaScript (ES6)

## 3D Graphics

- Three.js

### Three.js Components

- Scene
- Perspective Camera
- WebGL Renderer
- OrbitControls
- GLTFLoader
- Raycaster
- Ambient Light
- Directional Light
- Grid Helper

## Storage

- Browser Local Storage

---

# 📁 Project Structure

```
3D-Interior-Configurator/

│
├── css/
│   ├── home.css
│   ├── style.css
│   ├── catalog.css
│   ├── quote.css
│   └── responsive.css
│
├── js/
│   ├── main.js
│   ├── room.js
│   ├── catalog.js
│   └── quote.js
│
├── models/
│   ├── sofa.glb
│   ├── bed.glb
│   ├── wardrobe.glb
│   ├── table.glb
│   └── plant.glb
│
├── images/
│
├── index.html
├── room.html
├── catalog.html
├── quote.html
└── README.md
```

---

# ⚙️ Installation

Clone the repository

```bash
git clone https://github.com/YourUsername/3D-Interior-Configurator.git
```

Go to project directory

```bash
cd 3D-Interior-Configurator
```

Install dependencies (if using Vite)

```bash
npm install
```

Run development server

```bash
npm run dev
```

Open browser

```
http://localhost:5173
```

---

# 🎮 Controls

| Action | Control |
|---------|----------|
| Select Furniture | Mouse Click |
| Drag Furniture | Mouse Drag |
| Rotate Left | Q |
| Rotate Right | E |
| Move | Arrow Keys |
| Delete | Delete Key |

---

# 💡 Future Improvements

The project can be extended by adding:

- User Authentication
- Online Furniture Database
- Firebase Integration
- MySQL Backend
- Shopping Cart
- Furniture Categories
- Texture Library
- Material Library
- PDF Quotation Export
- Screenshot Export
- AI Furniture Recommendation
- AR Room Preview
- VR Walkthrough
- Real-time Collaboration

---


# 🎓 Learning Outcomes

During this project the following concepts were learned:

- Three.js Fundamentals
- 3D Scene Management
- GLB Model Loading
- Raycasting
- Drag and Drop Interaction
- Lighting Techniques
- Camera Controls
- Local Storage
- Responsive Web Design
- DOM Manipulation
- Event Handling

---

# 👩‍💻 Developed By

**Isra Arif**

Bs Software engineering

Internship Project

---

#  Acknowledgements

Special thanks to:

- Three.js Community
- GLTF Model Creators
- Open Source Contributors
- Internship Supervisor

