# High-Level Design (HLD)

## 1. Project

Grand Aster Hotel Menu

## 2. Architecture Overview

The application follows a client-side React architecture.

The main parts of the application are:

- React UI
- React Router
- Context API
- Menu data
- Local Storage
- Tailwind CSS

## 3. High-Level Architecture

```text
User
  |
  v
React Application
  |
  +-------------------+
  |                   |
  v                   v
Pages             Reusable Components
  |                   |
  +---------+---------+
            |
            v
      Context API
       /       \
      /         \
 Menu State   Cart State
      |           |
      +-----+-----+
            |
            v
       Local Storage