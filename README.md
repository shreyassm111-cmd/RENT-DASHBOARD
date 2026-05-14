# BHELARI COMPLEX - Rental Dashboard

A modern, clean, and attractive rental property management dashboard for BHELARI COMPLEX featuring three floors with halls, rooms, and flats.

## 🌟 Features

✅ **Beautiful Hero Section** - Professional landing page with property branding
✅ **Floorwise Management**:
   - Floor 1: 3 Halls (₹15,000/month each)
   - Floor 2: 8 Rooms (₹8,000/month each)
   - Floor 3: 4 Flats (₹12,000/month each)

✅ **Easy Navigation** - Quick access to all floors with color-coded sections
✅ **Monthly Payment Tracking** - 2026 calendar with 12 months
✅ **Visual Payment Status**:
   - 🟢 GREEN button = Payment Received
   - 🔴 RED button = Payment Pending

✅ **Tenant Information** - Store and display tenant names and contact details
✅ **Payment Recording** - Enter amount and date for each month's payment
✅ **Payment History** - View all payment dates and amounts
✅ **Total Collection Summary** - See total collected and months paid at a glance
✅ **Responsive Design** - Works seamlessly on desktop, tablet, and mobile
✅ **Clean UI** - Modern, organized, and easy to use interface

## 🚀 Getting Started

### Prerequisites
- Node.js 16.x or higher
- npm, yarn, or pnpm

### Installation

1. Navigate to the project folder:
```bash
cd "c:\Users\fantasist\Desktop\personal project"
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📁 Project Structure

```
├── app/
│   ├── page.tsx              # Beautiful homepage with hero section
│   ├── layout.tsx            # Root layout
│   ├── globals.css           # Global styles
│   └── floors/
│       ├── floor1/page.tsx   # Floor 1 - 3 Halls
│       ├── floor2/page.tsx   # Floor 2 - 8 Rooms
│       └── floor3/page.tsx   # Floor 3 - 4 Flats
├── components/
│   └── RoomCard.tsx          # Reusable room/unit card component
└── public/                   # Static files
```

## 💡 How to Use

1. **Homepage**: View the BHELARI COMPLEX hero section and select a floor to manage

2. **Floor Pages**: 
   - See all rooms/halls/flats for that floor
   - View tenant names and phone numbers
   - Check total collected amount and payment status

3. **Monthly Payment Tracking**:
   - Click any month button (Jan, Feb, etc.)
   - Green = Already paid
   - Red = Not yet paid
   - Click to record a payment

4. **Recording Payments**:
   - Click on a RED month button to enter payment
   - Enter the amount and date
   - Click "Confirm" to save
   - Month button turns GREEN automatically

5. **View Payment History**:
   - All confirmed payments are displayed below each month
   - Shows payment date and amount

## 🎨 Design Highlights

- **Color-Coded Floors**: Green (Floor 1), Blue (Floor 2), Purple (Floor 3)
- **Quick Visual Status**: Green (Paid) and Red (Unpaid) buttons
- **Clean Cards**: Each room/unit has a clear information layout
- **Responsive Grid**: Automatically adjusts for different screen sizes
- **Smooth Animations**: Interactive buttons with hover effects
- **Professional Look**: Modern gradient headers and clean typography

## 🛠️ Technology Stack

- **Next.js** - React framework for production
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **React Hooks** - State management

## 📦 Building for Production

```bash
npm run build
npm start
```

## 📝 Notes

- All data is stored in browser memory (refreshing the page resets payments)
- To persist data, consider adding a backend database
- Tenant information and monthly rent amounts can be easily customized

## 👨‍💼 For Your Father

This dashboard makes it easy to:
- Track which tenants have paid rent
- Know exactly how much has been collected
- See payment details and dates
- Manage all properties in one place

---

**BHELARI COMPLEX** - Property Rental Management System | Year 2026
