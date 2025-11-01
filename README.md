# Portfolio Builder

A comprehensive Portfolio Builder application built with Next.js 14, TypeScript, Tailwind CSS, and Supabase.

## 🚀 Features

### Phase 1 - Frontend App (Local Portfolio Builder) ✅
- **Clean Home Page** with call-to-action and feature highlights
- **Interactive Builder Page** with live preview
- **Form inputs** for personal information, skills, and projects
- **Download as HTML** functionality to export portfolios
- **localStorage persistence** to save data between sessions
- **Dark/Light mode toggle** with system preference detection
- **Responsive design** with Tailwind CSS

### Phase 2 - Backend Integration (Authentication + Database) ✅
- **User Authentication** (Sign up/Login/Logout) with Supabase Auth
- **Database Persistence** with Supabase PostgreSQL
- **User Dashboard** to manage multiple saved portfolios
- **Portfolio Sharing** with public URLs (`/u/username/portfolioId`)
- **Portfolio Privacy Controls** (Public/Private toggle)
- **Navigation Bar** with authentication state
- **Protected Routes** with automatic redirects

## 🛠 Technical Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Authentication**: Supabase Auth
- **Database**: Supabase (PostgreSQL)
- **State Management**: React Context + Hooks
- **Persistence**: Supabase Database + localStorage (fallback)

## 🧩 Components

- `InputField` - Reusable form input component with support for text, email, tel, url, and multiline
- `ProjectCard` - Individual project display component with edit/delete functionality
- `PortfolioPreview` - Live portfolio preview component
- `ThemeToggle` - Dark/Light mode switcher with localStorage persistence

## 📁 Project Structure

```
portfolio-builder/
├── app/
│   ├── auth/
│   │   └── page.tsx          # Authentication page (login/signup)
│   ├── builder/
│   │   └── page.tsx          # Portfolio builder with database integration
│   ├── dashboard/
│   │   └── page.tsx          # User dashboard for managing portfolios
│   ├── u/[username]/[portfolioId]/
│   │   └── page.tsx          # Public portfolio sharing page
│   ├── globals.css           # Global Tailwind styles
│   ├── layout.tsx            # Root layout with AuthProvider and Navbar
│   └── page.tsx              # Home page
├── components/
│   ├── AuthForm.tsx          # Login/signup form component
│   ├── InputField.tsx        # Reusable form input component
│   ├── Navbar.tsx            # Navigation bar with auth state
│   ├── ProjectCard.tsx       # Project display component
│   ├── PortfolioPreview.tsx  # Portfolio preview component
│   └── ThemeToggle.tsx       # Theme switcher component
├── contexts/
│   └── AuthContext.tsx       # Authentication context provider
├── lib/
│   └── supabase.ts           # Supabase client configuration
├── supabase/
│   └── schema.sql            # Database schema for Supabase setup
├── .github/
│   └── copilot-instructions.md
└── Configuration files...
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and npm
- A Supabase account (for Phase 2 features)

### Phase 1 Setup (Local Only)
1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```

3. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Phase 2 Setup (With Backend)
1. **Create a Supabase project:**
   - Go to [supabase.com](https://supabase.com) and create a new project
   - Note your project URL and anon key

2. **Set up environment variables:**
   Create a `.env.local` file in the project root:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

3. **Set up the database:**
   - In your Supabase dashboard, go to the SQL Editor
   - Run the SQL from `supabase/schema.sql` to create tables and security policies

4. **Install dependencies and start:**
   ```bash
   npm install
   npm run dev
   ```

5. **Test the application:**
   - Visit [http://localhost:3000](http://localhost:3000)
   - Create an account and start building portfolios!

## 📖 Usage

### Phase 1 Features:
1. **Home Page (`/`)**: 
   - Clean landing page with project description
   - "Start Building" button to navigate to the builder
   - Feature highlights and theme toggle

2. **Builder Page (`/builder`)**:
   - **Personal Information**: Fill in name, bio, email, phone, and website
   - **Skills**: Add skills with tags (click 'Add' or press Enter)
   - **Projects**: Add projects with title, description, tech stack, and links
   - **Live Preview**: See your portfolio update in real-time
   - **Download**: Export your portfolio as a standalone HTML file

### Phase 2 Features:
3. **Authentication (`/auth`)**:
   - **Sign Up**: Create a new account with email and password
   - **Login**: Access existing account
   - **Auto-redirect**: Automatic navigation based on auth state

4. **Dashboard (`/dashboard`)**:
   - **Portfolio Management**: View all your saved portfolios
   - **Statistics**: See total, public, and private portfolio counts
   - **Actions**: Edit, make public/private, share, or delete portfolios
   - **Share Links**: Copy public portfolio URLs for sharing

5. **Builder Page (Enhanced)**:
   - **Save Portfolios**: Save multiple portfolios to your account
   - **Load Portfolios**: Edit existing saved portfolios
   - **Database Sync**: Automatic saving and loading from Supabase

6. **Public Portfolio Sharing (`/u/username/portfolioId`)**:
   - **Public Access**: Share portfolios with anyone via URL
   - **SEO-Friendly**: Optimized for sharing and discovery

## ✨ Key Features Explained

### Live Preview
The portfolio updates instantly as you type, showing exactly how your final portfolio will look.

### Data Persistence
All your data is automatically saved to localStorage, so you won't lose your work when you close the browser.

### HTML Export
Click "Download HTML" to export a complete, standalone HTML file of your portfolio that can be hosted anywhere.

### Responsive Design
The portfolio looks great on desktop, tablet, and mobile devices.

### Dark Mode Support
Toggle between light and dark themes. Your preference is saved and the app respects your system's color scheme.

## 🎯 Future Enhancements (Phase 3)

- **Custom Themes**: Multiple portfolio templates and color schemes
- **Image Upload**: Direct image upload to Supabase Storage
- **Advanced SEO**: Meta tags, Open Graph, and structured data
- **Analytics**: Portfolio view tracking and visitor analytics
- **Custom Domains**: Allow users to use their own domains
- **Export Options**: PDF export, LinkedIn integration
- **Collaboration**: Share editing access with others
- **Portfolio Templates**: Pre-built industry-specific templates

## 🛠 Development

### Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

### Technologies Used
- **Next.js 15** - React framework with App Router
- **TypeScript** - Type safety and better development experience
- **Tailwind CSS** - Utility-first CSS framework
- **React Hooks** - State management
- **ESLint** - Code linting

## 📱 Browser Support

Works on all modern browsers that support:
- ES6+ JavaScript
- CSS Grid and Flexbox
- localStorage API

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

Built with ❤️ using Next.js and Tailwind CSS