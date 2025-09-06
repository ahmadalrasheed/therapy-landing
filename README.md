# عرب تيرابي - Arab Therapy Landing Page

## 🚀 Quick Start

### Option 1: Direct Browser Opening
1. Download all project files to a folder
2. Double-click `index.html` to open in your browser
3. The page will load with all functionality working

### Option 2: Local Server (Recommended)
1. Install a local server (if you don't have one):
   ```bash
   # Using Python 3
   python -m http.server 8000
   
   # Using Node.js
   npx serve .
   
   # Using PHP
   php -S localhost:8000
   ```

2. Navigate to the project folder in your terminal
3. Start the server
4. Open `http://localhost:8000` in your browser

### Option 3: VS Code Live Server
1. Install the "Live Server" extension in VS Code
2. Right-click on `index.html`
3. Select "Open with Live Server"

## 📁 Project Structure

```
landing/
├── index.html          # Main HTML file
├── script.js           # JavaScript functionality
├── README.md           # This file
└── postman-collection.json  # API testing collection
```

## 🎯 Key Components

### Landing Page Sections
1. **Header**: Logo, navigation buttons (Login/Start Now)
2. **Hero Section**: Main CTA with employee image placeholder
3. **Statistics**: Anxiety-related statistics with green highlights
4. **Psychological Tests**: Grid of 6 test categories
5. **Footer**: Social media links and navigation

### Modal Form
- **Fields**: First Name, Last Name, Email, Mobile, Organization, Company Size
- **Validation**: Client-side validation with Arabic error messages
- **API Integration**: POSTs to `https://stg.arabtherapy.com/api/v1/forms/submit/9`
- **Responsive**: Adapts to different screen sizes

## 🔧 Technical Details

### Technologies Used
- **HTML5**: Semantic markup with accessibility features
- **Tailwind CSS**: Utility-first CSS framework via CDN
- **Vanilla JavaScript**: No external dependencies
- **Google Fonts**: Cairo font family for Arabic text


### Responsive Breakpoints
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 📱 Mobile Optimization

- Touch-friendly buttons and form fields
- Optimized spacing for small screens
- Responsive grid layouts
- Mobile-first approach


## 🌐 API Integration

### Endpoint
```
POST https://stg.arabtherapy.com/api/v1/forms/submit/9
```

### Response Handling
- Success: Shows success message and closes modal
- Error: Shows error message with details
- Loading states during submission


### Form Validation Testing
1. Try submitting with empty fields
2. Test invalid email formats
3. Verify mobile number formatting
4. Check required field validation

### Responsive Testing
1. Test on different screen sizes
2. Verify mobile navigation
3. Check form usability on touch devices



