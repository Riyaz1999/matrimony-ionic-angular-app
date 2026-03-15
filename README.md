# Matrimony App — Ionic + Angular

A fully functional **matrimony application built using Ionic and Angular**, featuring swipe gestures, profile viewing, toast notifications, and `localStorage`-based data persistence.

---

# 🧰 Tech Stack

* **Framework:** Ionic 7
* **Frontend:** Angular 17
* **Language:** TypeScript
* **UI Components:** Ionic Components
* **Icons:** Ionicons
* **Mobile Runtime:** Capacitor
* **Data Management:** localStorage via ProfileService

---

# 🚀 Quick Start

## Prerequisites

Before running the project, ensure the following are installed:

* **Node.js:** 18.x or 20.x (recommended)
* **npm:** 9+
* **Ionic CLI**

Install Ionic CLI globally if not installed:

npm install -g @ionic/cli

(Optional)

npm install -g @angular/cli

---

# ⚠️ Node Version Note

This project was developed using:

Node.js **20.x LTS**
Angular **17**
Ionic **7**

If using **Node 22+**, Angular CLI may show a warning like:

Node: 22.x (Unsupported)

The project will still run, but for best compatibility it is recommended to use **Node 20 LTS**.

---

# Install & Run

Install dependencies:

npm install

Start the development server using **Ionic**:

ionic serve

Application runs at:

http://localhost:8100

---

# Alternative Run (Angular CLI)

You can also run the project using Angular CLI:

ng serve

Application runs at:

http://localhost:4200

---

# ⚠️ Development Server Note

When running `ionic serve`, the browser may open before Angular finishes compiling the application.

If the browser briefly shows **"localhost refused to connect"**, simply wait a few seconds or refresh the page once.

This happens because Angular is still generating the development bundle during the first build.

---

# 📁 Project Structure

src/app/

models/
 profile.model.ts

services/
 profile.service.ts

pages/

 matches/
  matches.module.ts
  matches.page.ts
  matches.page.html
  matches.page.scss

 view-profile/
  view-profile.module.ts
  view-profile.page.ts
  view-profile.page.html
  view-profile.page.scss

 swipe/
  swipe.module.ts
  swipe.page.ts
  swipe.page.html
  swipe.page.scss

app-routing.module.ts
app.module.ts
app.component.ts

src/theme/variables.scss
src/global.scss

---

# 🏗️ Architecture Overview

The application follows a **modular Angular architecture**.

### Pages Layer

Handles UI rendering and user interactions.

Screens include:

Matches Screen
Swipe Recommendation Screen
View Profile Screen

Each page is implemented as an independent Angular module.

### Service Layer

`ProfileService` manages:

* Profile data
* Status updates
* localStorage persistence

### Model Layer

`Profile` interface defines the structure of profile data used across the application.

This separation ensures **maintainability and scalability**.

---

# ✅ Features Implemented

| Requirement                         | Status | Details                            |
| ----------------------------------- | ------ | ---------------------------------- |
| Swipe profiles                      | ✅      | Touch + mouse drag with rotation   |
| View Profile page                   | ✅      | Photo carousel and detail grid     |
| Right swipe / Tick → Interested     | ✅      | Toast + next profile               |
| Left swipe / Cross → Not Interested | ✅      | Toast + next profile               |
| Swipe up / Shortlist → Shortlisted  | ✅      | Toast + next profile               |
| localStorage persistence            | ✅      | Managed by ProfileService          |
| Ionic components only               | ✅      | ion-card, ion-chip, ion-fab-button |
| Responsive design                   | ✅      | Mobile-first responsive layout     |
| Profile navigation                  | ✅      | Auto-advance to next profile       |
| Data-driven UI                      | ✅      | No hardcoded HTML data             |

---

# 🎮 Swipe Gestures

Swipe Right (>80px) → **Interested**
Swipe Left (>80px) → **Not Interested**
Swipe Up (>80px) → **Shortlisted**

Tap card → **Open full profile view**

During swipe interaction visual overlays appear:

INTERESTED
NOT INTERESTED
SHORTLISTED

---

# 🎨 Ionic Components Used

ion-header
ion-toolbar
ion-title
ion-content
ion-grid
ion-row / ion-col
ion-card
ion-chip
ion-button
ion-fab-button
ion-icon
ion-item
ion-badge
ion-note
ToastController

---

# 🗄️ Data Management

All profiles are stored in **localStorage** under the key:

matrimony_profiles_v2

On first launch, `ProfileService` seeds default profiles.

Profile status updates dynamically:

pending → interested
pending → not_interested
pending → shortlisted

To add more profiles, extend the `DEFAULT_PROFILES` array in:

profile.service.ts

---

# 🔧 Customisation

## Change Primary Color

Edit:

src/theme/variables.scss

--ion-color-primary: #YOUR_COLOR;

---

## Add New Profile Fields

1. Update `Profile` interface in `profile.model.ts`
2. Add field to `DEFAULT_PROFILES` in `profile.service.ts`
3. Update `detailItems` in `view-profile.page.ts`