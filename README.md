# Campus Connect - Student Portal

A modern, responsive web portal designed for students to manage their academic life. Campus Connect provides an intuitive interface for accessing courses, messages, grades, and important campus information.

## Features

### 🎓 Dashboard
- **Personal Profile**: View student information and academic details
- **Quick Stats**: See active courses, unread messages, assignments due, and attendance
- **Upcoming Events**: Calendar of important dates and events
- **Recent Grades**: Track academic performance
- **Announcements**: Stay updated with campus news
- **Quick Links**: Easy access to campus services

### 📚 Courses
- View all enrolled courses with details
- See instructor information and class schedules
- Track current grades for each course
- Access course materials and assignments
- Six sample courses with various subjects

### 💬 Messages
- Direct messaging with instructors and peers
- Organized conversation history
- Real-time message threads
- Unread message badges
- Clean, intuitive messaging interface

### 👤 Profile
- Complete student information
- Personal and academic details
- GPA and credits tracking
- Account settings and preferences
- Privacy and notification management

## Project Structure

```
campus-connect/
├── index.html      # Main HTML file with all pages
├── style.css       # Comprehensive styling and responsive design
├── script.js       # JavaScript for interactivity and functionality
└── README.md       # This file
```

## Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- No server required - runs completely client-side

### Installation

1. **Clone or download the files**
   ```
   campus-connect/
   ├── index.html
   ├── style.css
   └── script.js
   ```

2. **Open in browser**
   - Simply double-click `index.html` or right-click and select "Open with" your preferred browser
   - Alternatively, open your browser and drag the `index.html` file into it

3. **Access the portal**
   - The portal will load with the Dashboard page as default
   - Use the navigation menu to switch between sections

## Features in Detail

### Navigation
- **Sticky Navigation Bar**: Always visible with quick access to all sections
- **Mobile Menu**: Hamburger menu for mobile devices
- **Active Link Indicator**: Shows current page
- **Logout Button**: Easy session termination

### Responsive Design
- Desktop: Full featured layout
- Tablet: Optimized grid layout
- Mobile: Simplified single-column layout
- Hamburger menu for small screens

### Interactive Elements
- **Page Switching**: Click navigation links to switch between pages
- **Message Sending**: Type and send messages to instructors
- **Course Details**: View detailed course information
- **Profile Management**: Edit profile and settings
- **Conversation Selection**: Choose different message threads

## Keyboard Shortcuts

For quick navigation on desktop:
- `Ctrl + D`: Go to Dashboard
- `Ctrl + M`: Go to Messages  
- `Ctrl + P`: Go to Profile

## Color Scheme

The portal uses a modern gradient color scheme:
- **Primary Gradient**: Purple to Blue (#667eea to #764ba2)
- **Background**: Light gradient (white to light gray)
- **Accent Colors**: 
  - Grade A: Green (#4caf50)
  - Grade B: Blue (#2196f3)
  - Hover Effects: Subtle elevation and scale

## Browser Compatibility

✅ Chrome 90+
✅ Firefox 88+
✅ Safari 14+
✅ Edge 90+
✅ Mobile browsers (iOS Safari, Chrome Mobile)

## Sample Data

The portal comes with sample data pre-populated:
- **Student**: John Doe (STU-2024-001)
- **Major**: Computer Science
- **GPA**: 3.85
- **Courses**: 5 active courses including Data Structures, Web Development, Database Systems, etc.
- **Messages**: Sample conversations with Dr. Sarah Johnson and other contacts
- **Events**: Upcoming exams, presentations, and campus events

## Customization

### Update Student Information
Edit the following in `index.html`:
- Line 67-71: Student profile details
- Line 82-97: Quick stats
- Line 200-210: Profile page information

### Modify Courses
The courses section (lines 232-312) contains course cards. Each card includes:
- Course code and title
- Instructor information
- Schedule and location
- Current grade

### Add New Messages
Add conversation items in the Messages section (lines 325-370) following the same structure.

## JavaScript Functions

### Main Functions
- `sendMessage()`: Handle message sending
- `escapeHtml()`: Prevent XSS attacks
- `simulateNotifications()`: Demo notifications
- `initializeDashboard()`: Initialize page on load

### Event Listeners
- Navigation click handlers
- Message sending on Enter key
- Mobile menu toggle
- Keyboard shortcuts
- Course and profile interactions

## Future Enhancements

Potential features for expansion:
- Backend API integration for real data
- User authentication system
- Assignment submission system
- Grade notifications
- Calendar integration
- File upload capabilities
- Real-time notifications
- Discussion forums
- Study groups
- Tutoring resources
- Mobile app version

## Performance

- **Lightweight**: No external dependencies (except Font Awesome for icons, using emojis instead)
- **Fast Loading**: All CSS and JavaScript inline or in single files
- **Optimized Styling**: Modern CSS Grid and Flexbox
- **Responsive**: Mobile-first design approach

## Accessibility

- Semantic HTML structure
- Proper heading hierarchy
- Color contrast compliance
- Keyboard navigation support
- Form labels and descriptions
- Screen reader friendly

## Security Notes

- HTML escaping for user-generated content
- XSS prevention in message handling
- Client-side validation
- No sensitive data storage

## License

This project is free to use and modify for educational purposes.

## Support

For issues or questions:
1. Check the console for error messages (`F12` or `Right-click > Inspect > Console`)
2. Ensure all three files (index.html, style.css, script.js) are in the same directory
3. Clear browser cache if styling doesn't appear correctly
4. Use a modern browser for best compatibility

## Credits

Designed and developed as a comprehensive student portal solution for campus management systems.

---

**Version**: 1.0
**Last Updated**: February 2026
**Status**: Production Ready ✅
