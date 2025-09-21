# FloatChat Frontend

A beautiful, immersive ocean-themed frontend for FloatChat - an AI-powered ocean data intelligence platform. Built with React.js, Three.js, and modern web technologies.

## 🌊 Features

### Immersive Ocean Theme
- **3D Ocean Background**: Interactive Three.js-powered ocean scene with realistic water shaders
- **Dynamic Animations**: Smooth page transitions, floating particles, and wave effects
- **Underwater Mode**: Toggle between surface and underwater views
- **Ocean Depth Indicator**: Real-time depth visualization

### Multilingual Support
- **12 Languages**: English, Hindi, Bengali, Telugu, Marathi, Tamil, Urdu, Gujarati, Kannada, Odia, Malayalam, Punjabi
- **RTL Support**: Right-to-left language support for Urdu
- **Dynamic Language Switching**: Seamless language changes with persistent preferences

### Interactive Components
- **Chat Interface**: Natural language query interface with AI responses
- **Dashboard**: Comprehensive ocean data analytics and metrics
- **Data Visualization**: Interactive maps and charts for ocean data
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices

### Modern UI/UX
- **Glass Morphism**: Beautiful translucent effects with backdrop blur
- **Smooth Animations**: Framer Motion powered transitions and interactions
- **Ocean Color Palette**: Carefully crafted color scheme inspired by ocean depths
- **Accessibility**: WCAG compliant design with proper contrast and navigation

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ 
- npm or yarn
- Modern web browser with WebGL support

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd floatchat-frontend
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

### Build for Production

```bash
npm run build
npm run preview
```

## 🏗️ Project Structure

```
src/
├── components/
│   ├── Layout/
│   │   └── Layout.jsx              # Main layout wrapper
│   ├── Navigation/
│   │   └── Navigation.jsx         # Navigation component
│   ├── Language/
│   │   └── LanguageSwitcher.jsx   # Language selection
│   └── Ocean/
│       ├── OceanBackground.jsx     # 3D ocean scene
│       └── ParticleSystem.jsx      # Floating particles
├── contexts/
│   ├── OceanContext.jsx           # Ocean theme state
│   └── LanguageContext.jsx        # Language state
├── pages/
│   ├── Home.jsx                   # Landing page
│   ├── Chat.jsx                   # Chat interface
│   ├── Dashboard.jsx              # Analytics dashboard
│   └── DataViz.jsx                # Data visualization
├── styles/
│   └── components.css             # Component styles
├── App.jsx                        # Main app component
├── App.css                        # App-specific styles
├── index.css                      # Global styles
├── i18n.js                        # Internationalization config
└── main.jsx                       # App entry point
```

## 🎨 Design System

### Color Palette
- **Ocean Deep**: `#001428` - Deep ocean blue
- **Ocean Surface**: `#0066aa` - Surface water blue  
- **Ocean Mist**: `#00aaff` - Light ocean blue
- **Ocean Crystal**: `#66ccff` - Crystal clear blue
- **Coral**: `#ff6b6b` - Coral accent
- **Seafoam**: `#4ecdc4` - Seafoam green
- **Golden**: `#ffd93d` - Golden accent

### Typography
- **Primary Font**: Inter (clean, modern)
- **Display Font**: Playfair Display (elegant headings)

### Components
- **Buttons**: Multiple variants (primary, secondary, ghost)
- **Cards**: Glass morphism with hover effects
- **Inputs**: Ocean-themed form elements
- **Navigation**: Responsive sidebar with smooth transitions

## 🌐 Internationalization

The app supports 12 languages with full RTL support:

- English (en)
- Hindi (hi) - हिन्दी
- Bengali (bn) - বাংলা
- Telugu (te) - తెలుగు
- Marathi (mr) - मराठी
- Tamil (ta) - தமிழ்
- Urdu (ur) - اردو (RTL)
- Gujarati (gu) - ગુજરાતી
- Kannada (kn) - ಕನ್ನಡ
- Odia (or) - ଓଡ଼ିଆ
- Malayalam (ml) - മലയാളം
- Punjabi (pa) - ਪੰਜਾਬੀ

### Adding New Languages

1. Add language configuration to `src/i18n.js`
2. Create translation object with all required keys
3. Update language list in `LanguageContext.jsx`

## 🎮 Interactive Features

### Ocean Controls
- **Depth Adjustment**: Real-time depth visualization
- **Wave Intensity**: Control ocean wave animation speed
- **Particle System**: Toggle floating particle effects
- **Underwater Mode**: Switch between surface and underwater views

### Chat Interface
- **Natural Language Queries**: Ask questions about ocean data
- **Real-time Responses**: AI-powered data analysis
- **Data Export**: Download query results as JSON
- **SQL Query Display**: View generated SQL queries
- **Example Queries**: Pre-built query suggestions

### Dashboard Analytics
- **Key Metrics**: Temperature, salinity, depth, pressure, oxygen, pH
- **Trend Indicators**: Visual trend arrows and change indicators
- **Ocean Coverage**: Data coverage by ocean region
- **System Status**: Float counts and measurement statistics
- **Recent Queries**: History of recent data queries

## 📱 Responsive Design

The frontend is fully responsive with breakpoints:

- **Desktop**: 1024px+ (full sidebar navigation)
- **Tablet**: 768px - 1023px (collapsible navigation)
- **Mobile**: < 768px (mobile-first design)

### Mobile Features
- Touch-optimized interactions
- Swipe gestures for navigation
- Optimized layouts for small screens
- Reduced animation complexity for performance

## 🔧 Configuration

### Environment Variables
Create a `.env` file in the root directory:

```env
VITE_API_URL=http://localhost:8000
VITE_APP_NAME=FloatChat
VITE_DEFAULT_LANGUAGE=en
```

### Customization
- **Colors**: Modify CSS custom properties in `src/index.css`
- **Animations**: Adjust Framer Motion configurations
- **3D Scene**: Customize Three.js parameters in `OceanBackground.jsx`
- **Languages**: Add/remove languages in `src/i18n.js`

## 🚀 Performance

### Optimization Features
- **Code Splitting**: Automatic route-based code splitting
- **Lazy Loading**: Components loaded on demand
- **Image Optimization**: Optimized asset loading
- **Bundle Analysis**: Built-in bundle size analysis

### Performance Tips
- Use `React.memo()` for expensive components
- Implement virtual scrolling for large lists
- Optimize Three.js scene complexity
- Use CSS transforms for animations

## 🧪 Testing

```bash
# Run tests
npm test

# Run tests in watch mode
npm test:watch

# Generate coverage report
npm test:coverage
```

## 📦 Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel --prod
```

### Netlify
```bash
npm run build
# Upload dist/ folder to Netlify
```

### Docker
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "run", "preview"]
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

### Development Guidelines
- Follow React best practices
- Use TypeScript for type safety
- Write tests for new components
- Maintain responsive design
- Follow the ocean theme consistently

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Three.js** for 3D graphics capabilities
- **Framer Motion** for smooth animations
- **React Three Fiber** for React integration
- **Lucide React** for beautiful icons
- **i18next** for internationalization

## 📞 Support

For support and questions:
- Create an issue on GitHub
- Contact the development team
- Check the documentation wiki

---

**FloatChat Frontend** - Dive deep into ocean data intelligence 🌊
