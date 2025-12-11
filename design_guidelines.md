# Design Guidelines for Premium DJI Drone Distributor Website

## Design Approach
**Reference-Based Approach**: Inspired by Apple, DJI, and Tesla design systems - combining ultra-modern aesthetics with futuristic 2025 technology focus.

## Visual Style
- **Color Palette**: Clean white-dark hybrid aesthetic with lightweight gradients, subtle DJI blue/gray tones, neon accents
- **Typography**: Ultra-clean, premium technology feel with strong hierarchy
- **Aesthetic**: Futuristic, fluid, cinematic with high-contrast lighting and glassmorphism

## Core Layout Structure

### 1. Hero Section (Fullscreen)
- Large rotating 3D DJI drone model with soft atmospheric lighting and motion blur
- Scroll-down arrow with floating particle effects
- Text: "DJI Dronları – Peşəkar uçuşun yeni səviyyəsi" (headline)
- Subtext: "Rəsmi distribütordan ən son dron modelləri, aksesuarlar və texniki dəstək."
- Two CTAs: "Dronlara bax" and "Bizimlə əlaqə" with blurred backgrounds

### 2. Products Section
- 3D flip cards for each drone (Mavic 3 Pro, Mini 4 Pro, Air 3)
- Cards flip on hover with animated expanding specs on click
- Heading: "Məhsullarımız"
- Each product includes model name and description in Azerbaijani

### 3. Company Section
- Smooth fade-in animations with morphing background
- Animated drone blueprint lines
- Heading: "Biz kimik?"
- Full company description about being official DJI distributor

### 4. Support/Contact Section
- Modern floating UI chat bubbles
- FAQ panel with micro-interactions
- Heading: "Dəstək xidməti"
- Subtext about drone selection and technical support
- CTA: "Canlı dəstəyə yaz"

### 5. Footer
- Glassmorphism effect with 3D mesh background
- Soft neon accent lines
- Navigation: Haqqımızda | Məhsullar | Dəstək | Əlaqə
- Copyright: "© 2025 DJI Rəsmi Distribyutor – Bütün hüquqlar qorunur."

## Animation & Interaction Requirements
- 3D drone models (Spline/Three.js style)
- Scroll-based camera movement and parallax layers
- Floating particles and soft fog effects
- Smooth scroll-triggered transitions throughout
- Depth-based blur layers
- Soft shadow realism
- High frame-rate animations with smooth easing curves
- Hover micro-interactions on all interactive elements
- Dynamically morphing UI elements

## Technical Specifications
- All content must be in Azerbaijani language as provided
- Implement advanced 3D animations using Three.js
- Glassmorphism sections with neon reflections
- Parallax drone movements synchronized with scroll
- Premium technology feel with ultra-modern fluid interactions

## Images
No traditional hero images - use 3D drone model animations instead. All visual impact comes from 3D rendered elements, particles, and atmospheric effects.