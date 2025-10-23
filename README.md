# 🌍 Climate Action Pledge Platform

A modern, interactive web application that encourages individuals to take climate action through pledges. Built with React, Vite, and Tailwind CSS, featuring beautiful animations and a certificate generation system.

## ✨ Features

### 🎯 Core Functionality
- **Interactive Pledge Form**: Users can submit climate action commitments across three categories:
  - **Energy**: Switch off lights, use energy-efficient bulbs, unplug idle devices
  - **Waste**: Avoid single-use plastic, compost organic waste, recycle properly  
  - **Lifestyle**: Walk or cycle short trips, carpool when possible, eat more local produce
- **Real-time KPI Dashboard**: Live statistics showing target vs achieved pledges, student/professional breakdown
- **Public Pledge Wall**: Displays all submitted pledges in a searchable table format
- **Digital Certificate Generation**: Automatically generates and allows download of personalized certificates
- **Responsive Design**: Fully responsive across desktop, tablet, and mobile devices

### 🎨 User Experience
- **Smooth Animations**: Powered by Framer Motion for engaging interactions
- **Modern UI**: Dark theme with emerald/green gradient accents
- **Accessibility**: Form validation, clear error messages, and intuitive navigation
- **Data Persistence**: New pledges stored in localStorage (simulates backend functionality)

## 🛠️ Technology Stack

- **Frontend**: React 18.2.0 with Vite 5.0.0
- **Styling**: Tailwind CSS 3.4.7 with custom gradients and animations
- **Animations**: Framer Motion 12.23.24
- **Build Tool**: Vite with React plugin
- **Development**: Hot module replacement, fast builds

## 📁 Project Structure

```
src/
├── components/
│   ├── Hero.jsx              # Landing section with animated Earth
│   ├── KPIs.jsx              # Live statistics dashboard
│   ├── Why.jsx               # Educational content about climate action
│   ├── PledgeForm.jsx        # Interactive pledge submission form
│   ├── PledgeWall.jsx        # Public display of all pledges
│   └── CertificateCanvas.jsx # Certificate generation and download
├── App.jsx                   # Main application component
├── main.jsx                  # Application entry point
└── index.css                 # Global Tailwind styles

public/
└── pledges.json              # Static sample pledges data
```

## 🚀 Getting Started

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd climate-pledge-vite-tailwind
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

### Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build production-ready application
- `npm run preview` - Preview production build locally

## 🎯 How It Works

### Pledge Submission Process
1. Users fill out the pledge form with personal information
2. Select commitments from three environmental categories
3. Form validates required fields (name, email, mobile)
4. Upon submission, pledge is added to the public wall
5. Certificate is automatically generated and displayed
6. Users can download their personalized certificate

### Data Management
- **Static Data**: Sample pledges loaded from `public/pledges.json`
- **Dynamic Data**: New pledges stored in browser localStorage
- **Persistence**: Data persists across browser sessions
- **Privacy**: Email and mobile numbers are never displayed publicly

### Certificate Generation
- **Client-side Canvas**: Certificates generated using HTML5 Canvas API
- **Custom Design**: Beautiful gradient backgrounds with professional typography
- **Personalization**: Includes user name, date, and commitment level (stars)
- **Download Ready**: PNG format for easy sharing and printing

## 🎨 Design Features

### Visual Elements
- **Gradient Backgrounds**: Dark theme with emerald/green accents
- **Animated Earth**: Rotating globe with pulsing glow effects
- **Smooth Transitions**: Framer Motion animations throughout
- **Responsive Grid**: Adaptive layouts for all screen sizes

### Color Scheme
- **Primary**: Emerald/Green gradients (#10b981, #34d399)
- **Background**: Dark grays and slate (#111827, #1e293b)
- **Text**: High contrast whites and grays
- **Accents**: Glowing effects and shadows

## 🔧 Customization

### Adding New Pledge Categories
Edit `src/components/PledgeForm.jsx` to modify the `themes` array:

```javascript
const themes = [
  { title: 'Energy', items: ['Switch off lights', 'Use energy efficient bulbs', 'Unplug idle devices'] },
  { title: 'Waste', items: ['Avoid single-use plastic', 'Compost organic waste', 'Recycle properly'] },
  { title: 'Lifestyle', items: ['Walk or cycle short trips', 'Carpool when possible', 'Eat more local produce'] }
]
```

### Modifying KPI Targets
Update the target values in `src/components/KPIs.jsx`:

```javascript
const target = 1000000  // Change target pledge count
const workshops = 5     // Update workshop count
```

### Certificate Customization
Modify `src/components/CertificateCanvas.jsx` to change:
- Certificate dimensions (canvas width/height)
- Color schemes and gradients
- Typography and text content
- Layout and positioning

## 📱 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Built for climate action awareness and education
- Inspired by global environmental movements
- Designed to encourage individual responsibility for planetary health

---

**🌱 Every small action counts. Together, we can make a difference for our planet.**
