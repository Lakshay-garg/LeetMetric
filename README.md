# LeetMetric

A clean dashboard that pulls any LeetCode profile and visualizes their
problem-solving stats — solved counts by difficulty and submission totals.

## Features

- Look up any LeetCode user by username
- Animated SVG progress rings for Easy / Medium / Hard
- Submission breakdown cards
- Input validation and friendly error states
- Responsive down to mobile

## Tech Stack

- HTML
- CSS (custom properties, SVG animation)
- Vanilla JavaScript (Fetch API, LeetCode GraphQL)

## How It Works

The app sends a GraphQL query to LeetCode's public API and renders the
returned stats. Requests are routed through a CORS proxy.

## Running Locally

1. Clone the repo:
   `git clone https://github.com/yourusername/leetmetric.git`
2. Open `index.html` in your browser.

> Note: the demo uses a public CORS proxy that may be rate-limited.
> For production, swap in your own proxy or a small backend.

## Screenshots

![alt text](image.png)
