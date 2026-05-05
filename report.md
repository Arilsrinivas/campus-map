# Abstract
The MCE Student Companion, featuring the MCE Campus Navigator, is a mobile-first, web-based application designed to streamline campus navigation for students, faculty, and visitors. Built using modern web technologies like React (Next.js) and Tailwind CSS, the application offers an intuitive, minimalist interface that provides visual macro-routing via SVG paths and detailed text-based instructions for indoor micro-routing. By mapping campus nodes to a percentage-based coordinate system and utilizing dynamic rendering, the system effectively guides users from main campus entrances to specific rooms, solving the common challenge of navigating complex campus environments.

# Acknowledgement
We would like to express our profound gratitude to the faculty and administration of Malnad College of Engineering (MCE) for their continuous support and guidance throughout the development of the MCE Student Companion project. We also extend our thanks to our peers for their valuable feedback and testing, which significantly contributed to refining the user experience.

# 1. Introduction

## 1.1. Introduction to MCE Student Companion
The MCE Student Companion is an integrated digital platform aimed at enhancing the campus experience for students. Its flagship module, the Campus Navigator, addresses the critical need for an accessible and accurate campus map, specifically tailored to the architectural layout of the institution.

### 1.1.1. Co-authorship
This project is a collaborative effort, combining expertise in frontend development, UI/UX design, and data structuring to deliver a cohesive and highly functional application.

## 1.2. About Project
The MCE Campus Navigator is a comprehensive mapping solution that bridges the gap between general geographic maps and the specific, localized needs of a college campus. It leverages a custom map design with SVG overlays and a robust JSON-based data structure to manage location data.

### 1.2.1. Problem statement
Navigating a large college campus can be daunting for new students, staff, and visitors. Traditional maps often lack the granularity required to locate specific rooms within multi-story buildings, and general-purpose navigation apps (like Google Maps) do not provide indoor routing or localized campus details.

### 1.2.2. Objective
The primary objective of this project is to develop a highly responsive, mobile-first web application that provides:
- Visual macro-routing from campus gates to specific buildings using animated SVG paths.
- Step-by-step, text-based micro-routing instructions for navigating inside buildings to exact room locations.
- A fast, intuitive search interface for querying room numbers and facilities.
- An ultra-minimalist, aesthetically pleasing design utilizing a glassmorphic UI.

# 2. Literature Survey
A review of existing navigation solutions reveals a dichotomy between global mapping services and localized needs. While platforms like Google Maps and OpenStreetMap excel in outdoor, city-level navigation, they generally lack the detailed indoor floor plans and specific routing paths required for a college campus. Previous attempts at campus mapping often involve static PDF maps or basic image overlays, which are not interactive and fail to provide dynamic routing. Recent advancements in web technologies, such as React for component-based UI, Tailwind CSS for responsive styling, and scalable vector graphics (SVG) for interactive map overlays, present an opportunity to build a lightweight, highly accurate, and interactive custom navigation system without relying on heavy geographic information system (GIS) backends.

# 3. Project Design

## 3.1. Design Architecture
The system architecture is designed as a purely static, client-side frontend application to ensure maximum performance and accessibility.
- **Frontend Framework**: React (Next.js) for building a fast, component-driven user interface.
- **Styling**: Tailwind CSS for a responsive, mobile-first, and ultra-minimalist Apple-inspired aesthetic.
- **Data Layer**: Static JSON schemas map room numbers to building IDs, floors, coordinates, and specific textual navigation instructions.
- **Map Rendering**: A custom coordinate system maps campus graph nodes to a percentage-based layout, allowing SVG overlay paths to render dynamically over the base map image, animating the route from origin to destination.

# 4. Implementation
The implementation focused on developing key functional components: a responsive search bar, a dynamic map viewer, and an interactive instruction drawer. The macro-routing relies on a pathfinding algorithm that calculates the optimal route across campus nodes, which is then visually represented by animating an SVG line. Micro-routing retrieves predefined textual instructions based on the selected destination room.

## 4.1. Flowchart

```mermaid
graph TD
    A[User opens application] --> B{Search for Room/Facility}
    B --> C[Enter Room Number]
    C --> D[Query JSON Data Structure]
    D --> E[Retrieve Building, Floor & Coordinates]
    E --> F[Calculate SVG Path on Map]
    F --> G[Animate Route on UI]
    G --> H[Display Glassmorphic Instruction Drawer]
    H --> I[Show Indoor Navigation Steps]
    I --> J[User Reaches Destination]
```

# 5. Results
The resulting application is a smooth, highly responsive MCE Campus Navigator. It successfully visualizes paths across the campus using accurate SVG overlays that scale flawlessly on different device sizes. The mobile-first design ensures that the interface remains uncluttered, with the search bar and glassmorphic instruction drawer providing necessary information without obscuring the map view. The transition from backend-dependent infrastructure to a fully client-side architecture has significantly improved load times and reliability.

# 6. Conclusion
The MCE Student Companion's Campus Navigator successfully fulfills its objective of providing an intuitive and precise navigation tool for the college community. By combining visually appealing SVG macro-routing with detailed text-based indoor instructions, it offers a superior alternative to traditional campus maps. The minimalist design and mobile-first approach ensure a seamless user experience, making campus navigation effortless and efficient.
