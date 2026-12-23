<div align="center">

# ✂️ GOOD TROUBLE BARBER

**Barbershop Landing Page & Private Session Booking System**

*Good Cuts. No Bad Days.*

A web application designed for a private, appointment-based barbershop in Bintaro, Indonesia.

[![Live Demo](https://img.shields.io/badge/LIVE_DEMO-Visit_Website-FFCC00?style=for-the-badge&logo=vercel&logoColor=black)](https://goodtroublebarber.vercel.app/)
[![GitHub](https://img.shields.io/badge/GITHUB-Source_Code-181717?style=for-the-badge&logo=github)](https://github.com/dmstrio/Booking-System---Good-Trouble-Barber)

[Overview](#overview) · [Features](#features) · [Booking Flow](#booking-flow) · [Tech Stack](#tech-stack) · [Getting Started](#getting-started)

</div>

<!-- When your portfolio mockup is uploaded, uncomment the following lines:
<p align="center">
  <img src="docs/preview.jpg" alt="Good Trouble Barber website and booking system preview" width="600" />
</p>
-->

---

## Overview

**Good Trouble Barber** is a landing page and online booking system built for a one-chair, one-barber private session concept. Unlike a conventional walk-in barbershop experience, customers can explore available services, select their preferred appointment, and proceed to payment from a single website.

The project combines a branded black-and-yellow interface with a practical reservation experience for a small, appointment-based business.

### The Problem

Traditional manual bookings can require repeated messages to confirm available schedules, services, and appointment details. For a private barbershop with limited daily capacity, clear scheduling is especially important.

### The Solution

A centralized booking interface that helps customers select a service, calculate an estimated price, choose a date and session, and complete their booking details through one streamlined flow.

| Business model | Details |
| --- | --- |
| Location | Bintaro, Indonesia |
| Service model | 1 chair · 1 barber · private sessions |
| Operating hours | Daily, 19:00–23:00 WIB |
| Appointment capacity | 4 night sessions per day |

## Features

| Feature | Description |
| --- | --- |
| **Branded landing page** | Introduces the barbershop, its private-session concept, barber profile, and haircut gallery. |
| **Interactive service selection** | Customers can choose a main haircut service and optional grooming add-ons. |
| **Price estimation** | Displays the estimated total based on the selected services and add-ons. |
| **Date and session selection** | Presents available dates and four nightly appointment slots. |
| **Booking form** | Collects customer name, WhatsApp number, and optional email. |
| **QRIS payment flow** | Provides a payment step using Indonesia's QRIS payment standard. |
| **Digital booking pass** | Booking confirmation design includes a reservation code, service details, schedule, and total price. |

## Booking Flow

```mermaid
flowchart TD
    A[Visit website] --> B[Select haircut service]
    B --> C[Choose optional grooming add-ons]
    C --> D[Review estimated price]
    D --> E[Select date and available session]
    E --> F[Enter customer details]
    F --> G[Proceed to QRIS payment]
    G --> H[Booking confirmation]
```

The booking experience is organized around four nightly sessions:

| Session | Time (WIB) |
| --- | --- |
| Session 01 | 19:00 |
| Session 02 | 20:00 |
| Session 03 | 21:00 |
| Session 04 | 22:00 |

## Tech Stack

<div align="left">

![Astro](https://img.shields.io/badge/Astro-BC52EE?style=flat-square&logo=astro&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-3FCF8E?style=flat-square&logo=supabase&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=flat-square&logo=vercel&logoColor=white)
![QRIS](https://img.shields.io/badge/Payment-QRIS-FFCC00?style=flat-square)

</div>

| Technology | Role |
| --- | --- |
| **Astro** | Web development framework |
| **Tailwind CSS** | UI styling and layout |
| **Supabase** | Backend and database services |
| **Vercel** | Hosting and deployment |
| **QRIS** | Customer payment method |

## Getting Started

### Prerequisites

- Node.js and a compatible package manager.
- Access to the project's Supabase configuration.
- Any additional configuration required by the booking and payment flow.

### 1. Clone the repository

```bash
git clone https://github.com/dmstrio/Booking-System---Good-Trouble-Barber.git
cd Booking-System---Good-Trouble-Barber
```

### 2. Install dependencies

If the project uses npm:

```bash
npm install
```

Use the package manager indicated by the repository's lockfile if it differs.

### 3. Configure the environment

Check the repository's environment-variable template or source configuration for the required Supabase and payment settings. Configure the appropriate local environment file before starting the application.

> Never commit private credentials, service-role keys, or other secrets to the repository. Keep server-only credentials out of client-side code.

### 4. Start the development server

For a standard Astro development setup:

```bash
npm run dev
```

Open the local URL printed in the terminal. Refer to `package.json` for the project's exact available commands.

### 5. Build for production

If the standard Astro build script is configured:

```bash
npm run build
```

## Deployment

The live application is hosted on Vercel.

**Live website:** [goodtroublebarber.vercel.app](https://goodtroublebarber.vercel.app/)

To deploy a separate instance, configure the necessary environment variables and backend services in your hosting environment before enabling the booking flow.

## Project Highlights

- Real-world application of web development for a service-based business.
- A booking-oriented user experience tailored to a private barbershop's limited capacity.
- A cohesive visual identity across the customer journey, from the landing page to the digital booking pass.
- Integration of service selection, scheduling, price estimation, and a payment step within a single experience.

## Developer

**@dimasatrio**  
Web development project · 2026

[GitHub](https://github.com/dmstrio) · [Instagram](https://www.instagram.com/dimasatrio/) · [Live Project](https://goodtroublebarber.vercel.app/)

---

<div align="center">

**GOOD TROUBLE BARBER** ✂️  
*Good Cuts. No Bad Days.*

Built by [@dmstrio](https://github.com/dmstrio).

</div>
