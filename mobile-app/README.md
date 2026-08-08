# ហាងមាសពេជ្រ ងួនលី (NgounlyJewelry) - Mobile POS System

A state-of-the-art Khmer Gold & Jewelry Point-of-Sale (POS) system built for **ហាងមាសពេជ្រ ងួនលី**, feature-packed with live market price tickers, traditional Khmer gold weight metrics (ដំឡឹង / ជី / ហ៊ុន), pure gold trading, custom jewelry transactions, trade-in/pawn estimation engines, and cashier shift closure drawer audits.

---

## 🌟 Key Features

1. **Live Gold Rate Engine (`/api/gold-price`)**:
   - Fetches live gold spot prices with live conversion rates for **Damlung (ដំឡឹង)**, **Chi (ជី)**, and **Hun (ហ៊ុន)** in both USD (`$`) and KHR (`៛`).
   - Supports inline price editing directly from header rate badges.

2. **Pure Gold POS (មាសគីឡូ / មាសស្លឹក)**:
   - High-precision calculation engine for 99.99% pure gold bars & leaves.
   - Automatic currency toggle between USD and KHR.

3. **Jewelry POS (គ្រឿងអលង្ការ)**:
   - Itemized gold weight, gemstone cost, and craftsmanship labor fee (`ឈ្នួល`) calculations.

4. **Trade-In & Pawn Engine (ដោះដូរ / បញ្ចាំ)**:
   - Automated trade-in estimation with customizable melt/loss percentage deductions.

5. **Shift Closure & Cash Drawer Audit (បិទវេន)**:
   - Side-by-side cash drawer audit cards for USD and KHR with baseline height alignment and standard Shadcn input styling.

6. **System Audit Logs**:
   - Comprehensive historical activity timeline for manager review and compliance.

---

## 🚀 Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Styling**: Tailwind CSS v4
- **UI Components**: Shadcn UI Primitives
- **Icons**: Lucide React

---

## 📦 Getting Started

### 1. Install Dependencies
```bash
cd mobile-app
npm install
```

### 2. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Build for Production
```bash
npm run build
```

---

## 🌐 Deployment on Vercel

When deploying to Vercel, ensure the project's **Root Directory** is configured to **`mobile-app`**:

1. Go to **Vercel Project Settings** $\rightarrow$ **General**.
2. Set **Root Directory** to `mobile-app`.
3. Save and trigger deployment.
