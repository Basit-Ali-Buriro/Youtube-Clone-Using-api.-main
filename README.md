# 🎬 YouTube Clone - Full-Featured Video Platform

A modern, fully responsive YouTube clone built with React, Tailwind CSS, and the YouTube Data API v3. This project replicates all core YouTube features including video browsing, search with autocomplete, channel pages, video playback, and a mobile-responsive sidebar — all wrapped in a clean, intuitive UI.

![YouTube Clone](https://img.shields.io/badge/React-19.x-blue) ![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-4.x-38bdf8) ![YouTube API](https://img.shields.io/badge/YouTube-API%20v3-red)

---

## ✨ Features

### 🎥 Video Browsing & Playback
- **Home Feed** — Browse trending and popular videos by category
- **Video Player** — Embedded YouTube player with full playback controls
- **Video Details** — Title, views, likes, publish date, and channel info
- **Comments Section** — Display video comments with user avatars
- **Recommended Videos** — Related video suggestions while watching

### 🔍 Advanced Search
- **Live Search** — Real-time video search with YouTube Data API
- **Autocomplete Suggestions** — 5 smart suggestions as you type (powered by Google)
- **Search Results Page** — Dedicated page displaying search results with thumbnails
- **Mobile Search** — Expandable search overlay for mobile devices

### 📺 Channel Pages
- **Channel Info** — Banner, avatar, verified badge, subscriber count
- **Channel Statistics** — Video count, total views, subscriber count
- **Channel Videos Grid** — Latest uploads from the channel
- **Clickable Channels** — Navigate to any channel from video pages or search results

### 📱 Fully Responsive Design
- **Mobile First** — Optimized for mobile, tablet, and desktop
- **Collapsible Sidebar** — Hamburger menu with slide-in sidebar on mobile
- **Responsive Grids** — 1-4 columns based on screen size
- **Touch-Friendly** — Large tap targets and smooth interactions
- **Adaptive Layouts** — Components adjust seamlessly across breakpoints

### 🎨 User Experience
- **Smooth Animations** — Transitions for hover states and page changes
- **Scroll to Top** — Auto-scroll when navigating between videos
- **Share Functionality** — Share videos via Twitter, Facebook, WhatsApp, or copy link
- **Download Button** — Opens video on YouTube for download options
- **Dark Overlay** — Modal overlays for mobile sidebar and search

### 🧭 Navigation & Routing
- **React Router** — Seamless SPA navigation
- **Category Filtering** — Filter by Gaming, Sports, Entertainment, Tech, etc.
- **Dynamic URLs** — SEO-friendly routes for videos and channels
- **Persistent State** — Sidebar state maintained across navigation

---

## 🛠️ Tech Stack

| Technology | Purpose |
|-----------|---------|
| **React 19** | Frontend library with hooks |
| **Vite 6** | Lightning-fast build tool and dev server |
| **Tailwind CSS 4** | Utility-first CSS framework |
| **React Router v7** | Client-side routing |
| **YouTube Data API v3** | Fetch videos, channels, comments, and search |
| **React Icons** | Beautiful icon library |
| **Moment.js** | Date formatting |

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- YouTube Data API v3 Key

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/your-username/youtube-clone.git
cd youtube-clone
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up YouTube API Key**
   - Visit [Google Cloud Console](https://console.cloud.google.com/)
   - Create a new project
   - Enable **YouTube Data API v3**
   - Create credentials (API Key)
   - Create a `.env` file in the root directory:
   ```env
   VITE_YOUTUBE_API_KEY=YOUR_API_KEY_HERE
   ```
   - **Important:** Add `.env` to your `.gitignore` to protect your API key

4. **Run the development server**
```bash
npm run dev
```

5. **Open in browser**
```
http://localhost:5173
```

---

## 📁 Project Structure

```
youtube-clone/
│
├── .env                    # Environment variables (DO NOT COMMIT)
├── public/                  # Static assets
├── src/
│   ├── assets/             # Images, icons, etc.
│   ├── Components/
│   │   ├── Comments.jsx    # Comments display
│   │   ├── Feed/
│   │   │   └── Feed.jsx    # Video grid/feed
│   │   ├── Navbar/
│   │   │   └── Navbar.jsx  # Header with search & menu
│   │   ├── Playvideo/
│   │   │   ├── Playvideo.jsx         # Video player
│   │   │   └── VideoDescription.jsx   # Video info & actions
│   │   ├── Recommended/
│   │   │   └── Recommended.jsx  # Related videos sidebar
│   │   └── Sidebar/
│   │       └── Sidebar.jsx      # Category navigation
│   │
│   ├── Pages/
│   │   ├── Channel/
│   │   │   └── Channel.jsx      # Channel page
│   │   ├── Home/
│   │   │   └── Home.jsx         # Home page
│   │   ├── SearchResults/
│   │   │   └── SearchResults.jsx # Search results page
│   │   └── Videos/
│   │       └── Videos.jsx        # Video player page
│   │
│   ├── App.jsx             # Main app component with routes
│   ├── data.js             # API key and utility functions
│   ├── index.css           # Global styles
│   └── main.jsx            # Entry point
│
├── index.html
├── package.json
├── tailwind.config.js
├── vite.config.js
└── README.md
```

---

## 🎯 Key Components

### Navbar
- Hamburger menu for sidebar toggle
- Search bar with autocomplete (desktop)
- Expandable search overlay (mobile)
- Logo and user avatar

### Sidebar
- Category navigation (Home, Gaming, Sports, etc.)
- Subscribed channels list
- Collapsible on mobile with dark overlay
- Smooth slide-in/out animations

### Feed
- Responsive video grid (1-4 columns)
- Video thumbnails, titles, channel names
- Views and publish date
- Hover effects and transitions

### Video Player Page
- Embedded YouTube iframe player
- Video title, likes, views, and description
- Channel info with clickable link
- Share & download buttons
- Comments section
- Recommended videos sidebar

### Channel Page
- Channel banner and avatar
- Verified badge
- Subscriber count and statistics
- Grid of latest channel videos

### Search Results
- Search query display
- Video cards with thumbnails
- Channel info with clickable links
- View counts and publish dates

---

## 🔑 API Endpoints Used

| Endpoint | Purpose |
|----------|---------|
| `videos?part=snippet,statistics&chart=mostPopular` | Get trending videos |
| `videos?part=snippet,statistics&id={videoId}` | Get video details |
| `search?part=snippet&q={query}&type=video` | Search videos |
| `channels?part=snippet,statistics&id={channelId}` | Get channel info |
| `commentThreads?part=snippet&videoId={videoId}` | Get video comments |
| Google Suggest API | Autocomplete suggestions |

---

## 📱 Responsive Breakpoints

| Breakpoint | Width | Layout |
|-----------|-------|--------|
| Mobile | < 640px | 1 column, hidden sidebar |
| Small Tablet | 640px - 768px | 2 columns, collapsible sidebar |
| Tablet | 768px - 1024px | 2-3 columns, visible sidebar |
| Desktop | 1024px+ | 3-4 columns, full sidebar |

---

## 🎨 Features Showcase

### Search Autocomplete
Type any keyword (e.g., "batman", "react tutorial") and get 5 relevant suggestions instantly.

### Mobile Sidebar
- Tap hamburger menu → Sidebar slides in from left
- Dark overlay appears
- Tap outside or select category → Auto-closes

### Share Functionality
- Click Share → Dropdown menu appears
- Options: Copy Link, Twitter, Facebook, WhatsApp
- Copy link shows "Copied!" confirmation

### Channel Navigation
- Click any channel name or avatar
- View channel banner, stats, and videos
- Click any video to watch

---

## 🚦 Available Scripts

```bash
# Development server with hot reload
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

---

## ⚙️ Configuration

### Environment Variables
The project uses environment variables to store sensitive information:
- `VITE_YOUTUBE_API_KEY` - Your YouTube Data API v3 key
- All Vite environment variables must be prefixed with `VITE_`
- Never commit your `.env` file to version control

### Tailwind CSS
Tailwind is configured in `tailwind.config.js` with custom breakpoints and utilities.

### Vite
Vite configuration in `vite.config.js` includes React plugin and build optimizations.

---

## � Notes
- **API Key Security**: Never commit your `.env` file or expose your API key publicly. Add `.env` to `.gitignore`.- **API Quota**: YouTube Data API has daily quota limits (10,000 units). Monitor usage in Google Cloud Console.
- **Educational Purpose**: This project is for learning and portfolio purposes only.
- **No Backend**: This is a frontend-only application using YouTube's public API.
- **CORS**: Autocomplete API works via Google's public endpoint with CORS enabled.

---

## 🐛 Known Issues

- Direct video downloads require YouTube Premium or third-party tools
- API quota limits may cause requests to fail if exceeded
- Some channel banners may not display if not set by creator

---

## 🔮 Future Enhancements

- [ ] User authentication with Google OAuth
- [ ] Personal playlists and watch later
- [ ] Video upload functionality (requires OAuth)
- [ ] Dark mode toggle
- [ ] Playlist pages
- [ ] Video quality selector
- [ ] Infinite scroll for feeds
- [ ] Advanced filters (duration, upload date, etc.)

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License. See `LICENSE` file for details.

---

## 👨‍💻 Author

**Your Name**
- GitHub: [@your-username](https://github.com/your-username)
- LinkedIn: [Your Profile](https://linkedin.com/in/your-profile)

---

## 🙏 Acknowledgments

- YouTube Data API v3 Documentation
- React Documentation
- Tailwind CSS Team
- All open-source contributors

---

## 📞 Support

If you found this project helpful, please give it a ⭐️!

For issues or questions, please open an issue on GitHub.

---

**Made with ❤️ and React**

