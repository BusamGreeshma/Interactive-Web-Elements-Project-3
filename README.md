# Venture India: Interactive Travel Planner & Budget Dashboard

Venture India is a premium, single-page interactive travel companion dashboard designed to help travelers plan, organize, and budget their trips to iconic destinations across India. 

Live themes and interactive states morph dynamically to suit each region's specific vibe:
*   **Ooty & Kodaikanal (Misty Hills)**: Theme of Misty Pine Green & Rose Pink.
*   **Majestic Temples Trail**: Theme of Sacred Saffron & Temple Gold.
*   **Golden Triangle**: Theme of Royal Amber & Jaipur Pink.
*   **Kerala Backwaters**: Theme of Teal & Palm Green.
*   **Ladakh Odyssey**: Theme of Ice Blue & Deep Slate.
*   **Goa Coastal Escape**: Theme of Coral Sunset & Surf Blue.

---

## Key Features

1.  **Destination Preset Selector**: 
    Instantly switch between six pre-configured Indian itineraries. Selecting a card dynamically changes the entire app theme, updates the packing list to match region requirements (e.g., heavy woolens for Ladakh, modest wear for Temples), fills the daily schedule, and populates baseline expenses.
2.  **Interactive Budget & Expense Tracker**:
    *   **Live Currency Conversion**: Toggle between Indian Rupees (`₹ INR`), US Dollars (`$ USD`), and Euros (`€ EUR`) to instantly convert all budget values and expense logs.
    *   **Dynamic Donut Chart**: A beautiful, CSS-powered conic-gradient donut chart updates in real-time to show category-wise spending shares.
    *   **Balance Alerts**: Color-coded remaining budget stats that alert you when approaching or exceeding limits.
3.  **Smart Packing Checklist**:
    *   Quick-add custom packing items with category sorting (Clothing, Gear, Toiletries, Documents).
    *   Responsive checked-item progress bars showing packing completeness.
4.  **Day-by-Day Itinerary Timeline**:
    *   Switch between days to view schedules.
    *   Mark activities as "Visited" to cross them off.
    *   Add custom activities with timestamps and estimated costs.
5.  **State Persistence**:
    Uses browser `localStorage` to automatically save all changes. Reloading the page or closing the tab preserves your edits.

---

## Technical Stack

*   **Structure**: Semantic HTML5 markup
*   **Styling**: Modern CSS3 (CSS Variables, Flexbox/Grid, Glassmorphic cards, custom keyframe transitions)
*   **Logic**: Pure Vanilla JavaScript (DOM manipulation, event delegation, client-side state management, and local storage serialization)

---

## Getting Started Locally

Since this is a client-side static web application with no build step required, you can run it instantly:

1.  Clone this repository or download the source files.
2.  Open [index.html](index.html) directly in any modern web browser.
3.  Alternatively, serve it locally using a lightweight server like VS Code Live Server or python:
    ```bash
    python -m http.server 8000
    ```
    Then visit `http://localhost:8000`.

---

## Deployment to Vercel

To deploy this project to Vercel:

### Option 1: Via Vercel CLI (Recommended for fast CLI deploys)
1. Install Vercel CLI:
   ```bash
   npm install -g vercel
   ```
2. Log in and deploy from your project root:
   ```bash
   vercel
   ```

### Option 2: Via GitHub Integration
1. Push this project to a new repository on GitHub.
2. Go to [Vercel Dashboard](https://vercel.com).
3. Click **Import Project** and link it to your GitHub repository.
4. Vercel will automatically detect the static HTML and deploy it on every push to your repository!


🚀 Live Demo & Deployment
This project is deployed live on Vercel:

Production URL: https://venture-india-travel.vercel.app/


Deployment URL: https://vercel.com/greeshmabusam-2220s-projects/venture-india-travel/3D1ABqPQZeAak9qMQhx3EtJgwnAk

