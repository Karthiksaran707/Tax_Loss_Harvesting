# KoinX | Tax Loss Harvesting Tool

A premium, interactive, and fully responsive React dashboard designed to help users optimize cryptocurrency taxes by harvesting losses to offset capital gains.

## 🚀 Features & Deliverables

1. **Comparative Capital Gains Board**:
   - **Pre-Harvesting (Left - Dark Slate)**: Displays current capital gains status (Short-Term and Long-Term profits, losses, net capital gains, and total realized gains) fetched directly from the **Capital Gains API**.
   - **After Harvesting (Right - Gradient Blue)**: Mirroring the pre-harvesting state initially, it dynamically adjusts in real-time as users select/deselect asset rows. It highlights simulated profits, losses, net capital gains, and differential offsets with colored tag badges.
2. **Interactive Holdings Table**:
   - Renders a clean grid list of asset records from the **Holdings API**.
   - Displays token logos, asset names, holdings size, average purchase rates, and split STCG/LTCG gains & balances.
   - Fully interactive checkboxes for bulk selection ("Select All" header toggle) and individual asset triggers.
   - Dynamic **"Amount to Sell"** cell, populating automatically with total holdings size immediately when the row is selected.
   - Core **Sortability**: Easily sort columns by Symbol/Asset, Current Price, STCG, or LTCG in ascending/descending order with visible indicator icons.
   - **View All / Collapse** (Bonus): Default display of 6 records, expanding seamlessly to view all 25 holdings with a single click.
   - Custom search input box and quick "Loss-making Only" toggle buttons.
3. **Animated Savings Banner**:
   - Automatically slides in when simulated tax savings are unlocked.
   - Computes estimated tax savings using a standard **30% flat tax rate** on offset gains (custom VDA tax guidelines).
   - Showcases the before and after realized gains alongside total offset metrics.
   - Premium gold neon backdrop design with execute harvest mock callouts.
4. **Resiliency & Performance (Bonus)**:
   - Elegant Loader cards with simulated shimmer skeletons.
   - Professional Error State components with connection handshake failure retry options.
   - Full **Mobile Responsiveness**: Stacked card panels and fluid horizontal table scrolls optimized for mobile screens.

---

## 🛠️ Architecture & Folder Structure

Built using **React + TypeScript + Vite** for optimal speed, complete type checking, and modular scalability. Designed with **Vanilla CSS Variables** to provide a bespoke, sleek, high-fidelity dark-mode interface.

```
Tax_Loss_Harvesting/
├── public/                 # Static assets
├── src/
│   ├── components/         # Modular Presentation Components
│   │   ├── CapitalGainsCard.tsx  # Dual Pre/Post Harvesting Dashboard
│   │   ├── CapitalGainsCard.css   
│   │   ├── HoldingsTable.tsx     # Sortable, Selectable holding list
│   │   ├── HoldingsTable.css     
│   │   ├── SavingsBanner.tsx     # Animated tax savings visual banner
│   │   ├── SavingsBanner.css     
│   │   ├── Header.tsx            # Navigation header & selections reset
│   │   ├── Header.css            
│   │   ├── Loader.tsx            # Shimmer skeletons loader
│   │   ├── Loader.css            
│   │   ├── ErrorState.tsx        # Dashboard fetching error state
│   │   ├── ErrorState.css        
│   ├── services/           # Backend Data Simulation
│   │   └── mockApi.ts            # Network latency mock layer (Promises)
│   ├── styles/             # Global Design System Tokens
│   │   ├── variables.css         # Theme palettes, gradients, shadows
│   │   └── index.css             # Base resets & general utility classes
│   ├── types/              # TS Type Schemas
│   │   └── index.ts              
│   ├── App.tsx             # Main orchestrator & state manager
│   ├── App.css             
│   ├── main.tsx            # Entry point
│   └── vite-env.d.ts       
├── index.html              # HTML shell with Google Fonts imports
├── package.json            # Dependencies & build pipelines
├── tsconfig.json           # TS Compiler properties
└── vite.config.ts          # Build environment compiler configs
```

---

## 🔬 Mathematical Assumptions & Formulations

The business logic strictly adheres to standard tax loss harvesting math rules:

1. **Net Capital Gains**:
   $$\text{Net STCG} = \text{STCG Profits} - \text{STCG Losses}$$
   $$\text{Net LTCG} = \text{LTCG Profits} - \text{LTCG Losses}$$
   $$\text{Realised Capital Gains} = \text{Net STCG} + \text{Net LTCG}$$

2. **Simulated Harvest Offsets**:
   For each asset holding selected in the table:
   - If the coin STCG gain is positive ($G_{st} > 0$), it is added to simulated Short-Term **profits** ($P_{st}$).
   - If the coin STCG gain is negative ($G_{st} < 0$), its absolute loss value is added to simulated Short-Term **losses** ($L_{st}$).
   - Long-term gain adjustments ($G_{lt}$) follow the exact same positive-to-profits and negative-to-losses routing rules.

3. **Tax Savings Calculation**:
   - India's current Virtual Digital Asset (VDA) flat tax rate is modeled at **30%**.
   - Tax savings are computed only if:
     $$\text{Pre-Harvest Realised Gains} > \text{Post-Harvest Realised Gains}$$
     $$\text{Estimated Tax Saved} = (\text{Pre-Harvest Realised} - \text{Post-Harvest Realised}) \times 30\%$$

---

## 🖥️ Local Setup Instructions

Follow these quick commands to spin up the local development dashboard:

1. **Clone & Navigate**:
   ```bash
   cd Tax_Loss_Harvesting
   ```

2. **Install Dependencies**:
   ```bash
   npm install
   ```

3. **Launch Vite Development Server**:
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173` in your web browser.

4. **Verify TypeScript Compilation**:
   ```bash
   npm run build
   ```

---

## 🌐 Quick Vercel/Netlify Deployment Guidelines

To deploy this repository with a single click:
1. Push this folder to a new repository on your GitHub account.
2. Go to **Vercel** (`vercel.com`) or **Netlify** (`netlify.com`) and choose **Import Project**.
3. Set the following build options:
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Click **Deploy**. Vercel/Netlify will automatically build, provision SSL, and generate a fully functional production link in seconds.
