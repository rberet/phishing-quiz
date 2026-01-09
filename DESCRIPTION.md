# PhishShield - Phishing Awareness Quiz Platform

## Project Overview

**PhishShield** is a comprehensive web-based educational platform designed to test and improve users' ability to recognize phishing attacks and online security threats. The application provides an interactive quiz experience with real-world phishing scenarios, educational content, leaderboard functionality, and an administrative dashboard for content management.

The platform is built with modern web technologies and focuses on cybersecurity education through practical, hands-on testing of phishing detection skills across multiple attack vectors including email phishing, URL manipulation, SMS phishing (smishing), voice phishing (vishing), and social media scams.

## Key Features

### 1. **Interactive Phishing Quiz**

- **15 Real-World Scenarios**: Carefully crafted questions based on actual phishing attacks that have affected thousands of users
- **Multiple Attack Categories**: Email, URL, SMS, phone calls (vishing), and social media threats
- **Difficulty Levels**: Questions categorized as easy, medium, or hard
- **Instant Feedback**: Detailed explanations provided after each answer to reinforce learning
- **Progress Tracking**: Visual progress indicators and time tracking throughout the quiz
- **Personalized Results**: Score calculation with performance rankings and recommendations

### 2. **Educational Learning Module**

- **7 Comprehensive Security Topics**:
  - Email Phishing detection
  - URL Manipulation and typosquatting
  - SMS Phishing (Smishing)
  - Voice Phishing (Vishing)
  - Social Media threats
  - Social Engineering tactics
  - Two-Factor Authentication (2FA) best practices
- **Interactive Lesson Format**: Progressive learning path with visual indicators
- **Real Examples**: Side-by-side comparison of malicious vs. safe content
- **Animated Transitions**: Engaging user experience with Framer Motion animations

### 3. **Public Leaderboard**

- **Top 50 Scores**: Public ranking of quiz participants
- **Real-Time Statistics**:
  - Total attempts
  - Average score
  - Highest score
  - Average completion time
- **Detailed Participant Info**: Names, email addresses, scores, and completion times
- **Visual Indicators**: Medal system for top 3 performers
- **Performance Color Coding**: Green (80%+), Blue (50-79%), Red (<50%)

### 4. **Administrative Dashboard**

- **Secure Login System**: Protected with username/password authentication
- **Question Management**:
  - Create new quiz questions
  - Edit existing questions
  - Delete questions
  - Configure question order, difficulty, and category
- **Results Monitoring**: View all quiz attempts with detailed statistics
- **Data Management**: Delete quiz attempts when needed
- **Comprehensive Form Interface**: Rich question editing with WYSIWYG-like experience

### 5. **Modern User Experience**

- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Dark/Light Mode**: Theme toggle with system preference detection
- **Glassmorphism UI**: Modern frosted glass effect design language
- **Smooth Animations**: Enhanced with Framer Motion for fluid transitions
- **Accessibility Features**: Skip-to-content links, proper ARIA labels, keyboard navigation

## Technology Stack

### Frontend Framework

- **Next.js 16.1.1**: React-based framework with App Router architecture
- **React 19.2.3**: Latest React with concurrent features
- **TypeScript 5.9.3**: Type-safe development experience

### UI/UX Libraries

- **Radix UI**: Comprehensive collection of accessible, unstyled UI components
  - Accordion, Alert Dialog, Avatar, Button, Card, Checkbox, Dialog, Dropdown Menu, Form, Input, Label, Radio Group, Select, Separator, Switch, Tabs, Table, Textarea, Toast, Tooltip, and more
- **Tailwind CSS 3.4.17**: Utility-first CSS framework
- **tailwindcss-animate**: Animation utilities for Tailwind
- **class-variance-authority**: CVA for component variants
- **clsx & tailwind-merge**: Conditional className utilities
- **Framer Motion 12.24.12**: Animation and gesture library
- **Lucide React**: Modern icon library with 500+ icons
- **next-themes**: Theme management with system detection

### Backend & Database

- **Supabase**: Backend-as-a-Service platform providing:
  - **PostgreSQL Database**: Robust relational database
  - **Real-time subscriptions**: (available but not currently used)
  - **Row Level Security (RLS)**: Fine-grained access control
  - **RESTful API**: Auto-generated from database schema
- **@supabase/supabase-js 2.90.1**: JavaScript client library

### Form Management

- **React Hook Form 7.70.0**: Performant form library with minimal re-renders
- **Zod 4.3.5**: TypeScript-first schema validation
- **@hookform/resolvers**: Integration between React Hook Form and Zod

### Additional Libraries

- **date-fns 4.1.0**: Modern date utility library with i18n support
- **Sonner 2.0.7**: Elegant toast notifications
- **Recharts 3.6.0**: Charting library (available for future analytics)
- **Vaul 1.1.0**: Drawer component for mobile interfaces

### Development Tools

- **ESLint**: Code linting with TypeScript support
- **Prettier**: Code formatting
- **PostCSS & Autoprefixer**: CSS processing
- **Turbopack**: Fast development server (Next.js)

## Project Architecture

### Directory Structure

```
phishing-quiz/
├── app/                          # Next.js App Router pages
│   ├── admin/                    # Admin dashboard page
│   │   └── page.tsx             # Question & results management
│   ├── leaderboard/              # Public leaderboard
│   │   └── page.tsx             # Top scores display
│   ├── learn/                    # Educational content
│   │   └── page.tsx             # Interactive security lessons
│   ├── quiz/                     # Quiz interface
│   │   └── page.tsx             # Quiz flow & logic
│   ├── globals.css               # Global styles & CSS variables
│   ├── layout.tsx                # Root layout with providers
│   └── page.tsx                  # Landing/home page
│
├── components/                   # Reusable React components
│   ├── quiz/                     # Quiz-specific components
│   │   ├── quiz-card.tsx        # Individual question card
│   │   └── quiz-results.tsx     # Results display component
│   ├── ui/                       # Shadcn/UI components (50+ components)
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── input.tsx
│   │   └── ... (47 more UI components)
│   ├── navbar.tsx                # Navigation bar with mobile menu
│   ├── theme-provider.tsx        # Theme context provider
│   └── theme-toggle.tsx          # Dark/light mode toggle
│
├── lib/                          # Utility libraries
│   ├── supabase.ts              # Supabase client & TypeScript types
│   └── utils.ts                  # Helper functions (cn, etc.)
│
├── hooks/                        # Custom React hooks
│   └── use-toast.ts             # Toast notification hook
│
├── supabase/                     # Database migrations
│   └── migrations/
│       └── 20251202055325_create_phishing_quiz_tables.sql
│
├── package.json                  # Dependencies & scripts
├── next.config.js               # Next.js configuration
├── tailwind.config.ts           # Tailwind CSS configuration
├── tsconfig.json                # TypeScript configuration
└── components.json              # Shadcn/UI configuration
```

## Database Schema

### Tables

#### `quiz_questions`

Stores all phishing quiz questions with their answers and explanations.

**Columns:**

- `id` (uuid, PK): Unique identifier
- `question_text` (text): The main question
- `example_content` (text): Example email/message/URL to analyze
- `options` (jsonb): Array of 4 answer options
- `correct_answer` (integer): Index of correct answer (0-3)
- `explanation` (text): Detailed explanation after answering
- `difficulty` (text): 'easy', 'medium', or 'hard'
- `category` (text): 'email', 'url', 'message', 'social', or 'phone'
- `order_number` (integer): Display sequence
- `created_at` (timestamptz): Creation timestamp
- `updated_at` (timestamptz): Last update timestamp

**RLS Policies:**

- Public read access (for taking quiz)
- Authenticated users only for insert/update/delete (admin operations)

#### `quiz_attempts`

Tracks user quiz attempts and scores for the leaderboard.

**Columns:**

- `id` (uuid, PK): Unique identifier
- `user_name` (text): Legacy field (default: '')
- `first_name` (text): Participant's name
- `email` (text): Participant's email
- `score` (integer): Number of correct answers
- `total_questions` (integer): Total questions in quiz
- `percentage` (decimal): Score as percentage
- `answers` (jsonb): Array of user answers with correctness
- `completed_at` (timestamptz): Completion timestamp
- `time_taken_seconds` (integer): Quiz duration

**RLS Policies:**

- Public read access (for leaderboard)
- Public insert access (anyone can submit quiz results)

### Indexes

- `idx_quiz_questions_order`: On `quiz_questions(order_number)`
- `idx_quiz_attempts_completed`: On `quiz_attempts(completed_at DESC)`

## Application Flow

### 1. **Home Page Flow**

```
Landing Page (app/page.tsx)
  ↓
User sees:
  - Hero section with value proposition
  - Feature cards (Real scenarios, Real-time analytics, Progress tracking)
  - Attack type coverage (6 types)
  - Call-to-action buttons
  ↓
User can navigate to:
  → /quiz (Start quiz)
  → /learn (Educational content)
  → /leaderboard (View scores)
```

### 2. **Quiz Flow**

```
Quiz Page (app/quiz/page.tsx)
  ↓
Step 1: User Information Collection
  - Name input
  - Email input
  - Privacy notice
  ↓
Step 2: Quiz Execution
  - Load questions from Supabase (ordered by order_number)
  - Display one question at a time
  - Show progress bar
  - For each question:
    a. User selects answer
    b. User confirms answer
    c. Show explanation immediately
    d. Display next button
  - Track time elapsed
  ↓
Step 3: Results Display
  - Calculate percentage score
  - Save attempt to database
  - Show circular progress chart
  - Display performance ranking
  - Show statistics (correct answers, time taken)
  - Offer retry or navigation options
```

### 3. **Learning Module Flow**

```
Learn Page (app/learn/page.tsx)
  ↓
Progressive Learning Path:
  1. Email Phishing
  2. URL Manipulation
  3. Smishing (SMS Phishing)
  4. Vishing (Voice Phishing)
  5. Social Media threats
  6. Social Engineering
  7. 2FA Security
  ↓
Each lesson includes:
  - Colorful icon representation
  - Detailed content
  - Bullet points with tips
  - Side-by-side examples (bad vs. good)
  - Navigation between lessons
  ↓
After completion:
  → Navigate to /quiz to test knowledge
```

### 4. **Admin Dashboard Flow**

```
Admin Page (app/admin/page.tsx)
  ↓
Step 1: Authentication
  - Username: admin
  - Password: admin123
  - Session stored in sessionStorage
  ↓
Step 2: Dashboard Tabs

Tab 1 - Questions Management:
  - View all questions in table
  - Create new question form:
    * Question text
    * Example content (multiline)
    * 4 answer options
    * Correct answer selection
    * Explanation
    * Difficulty level
    * Category
    * Order number
  - Edit existing questions (loads form)
  - Delete questions (with confirmation)

Tab 2 - Results Monitoring:
  - View all quiz attempts
  - See participant details
  - View scores and times
  - Delete attempts if needed
```

## Component Interaction

### Data Flow Architecture

```
┌─────────────────────────────────────────────┐
│           Supabase PostgreSQL               │
│   ┌──────────────┐    ┌─────────────────┐  │
│   │quiz_questions│    │  quiz_attempts  │  │
│   └──────────────┘    └─────────────────┘  │
└───────────────┬──────────────┬──────────────┘
                │              │
                │ REST API     │ REST API
                │              │
┌───────────────▼──────────────▼──────────────┐
│        Supabase Client (lib/supabase.ts)    │
│  - createClient()                            │
│  - TypeScript type definitions              │
└───────────────┬──────────────┬──────────────┘
                │              │
        ┌───────┴─────┐   ┌────┴────────┐
        │             │   │             │
┌───────▼──────┐ ┌────▼────┐ ┌──────▼──────┐
│  Quiz Pages  │ │ Admin   │ │ Leaderboard │
│              │ │ Panel   │ │             │
│ - Load Qs    │ │ - CRUD  │ │ - Read      │
│ - Submit     │ │ - Auth  │ │   attempts  │
│   attempts   │ │         │ │ - Stats     │
└──────────────┘ └─────────┘ └─────────────┘
```

### Component Hierarchy

```
RootLayout (app/layout.tsx)
  │
  ├── ThemeProvider
  ├── Navbar
  │     ├── Logo/Brand
  │     ├── Navigation Links
  │     └── ThemeToggle
  │
  ├── Main Content (children)
  │     │
  │     ├── Home Page
  │     │     ├── Hero Section
  │     │     ├── Feature Cards
  │     │     └── CTA Sections
  │     │
  │     ├── Quiz Page
  │     │     ├── Name Collection Form
  │     │     ├── QuizCard Component
  │     │     │     ├── Progress Bar
  │     │     │     ├── Question Display
  │     │     │     ├── Answer Options (RadioGroup)
  │     │     │     └── Explanation Section
  │     │     └── QuizResults Component
  │     │           ├── Score Circle Chart
  │     │           ├── Performance Rank
  │     │           └── Action Buttons
  │     │
  │     ├── Learn Page
  │     │     ├── Progress Path
  │     │     └── Lesson Card (AnimatePresence)
  │     │           ├── Icon/Visual
  │     │           ├── Content
  │     │           ├── Examples
  │     │           └── Navigation
  │     │
  │     ├── Leaderboard Page
  │     │     ├── Stats Cards
  │     │     └── Leaderboard Table
  │     │
  │     └── Admin Page
  │           ├── Login Form
  │           └── Tabs
  │                 ├── Questions Tab
  │                 │     ├── Question Form
  │                 │     └── Questions Table
  │                 └── Results Tab
  │                       └── Attempts Table
  │
  ├── Footer
  └── Toaster (Sonner)
```

## Configuration & Setup

### Environment Variables

The application requires the following environment variables in `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### Installation & Development

```bash
# Install dependencies
yarn install

# Run development server
yarn dev            # Standard Next.js dev server
yarn turbo          # Next.js with Turbopack (faster)

# Build for production
yarn build          # Standard webpack build
yarn build:webpack  # Explicit webpack build

# Start production server
yarn start

# Code quality
yarn lint           # Run ESLint
yarn lint:fix       # Fix ESLint errors
yarn format         # Run Prettier
yarn type-check     # TypeScript type checking
```

### Supabase Setup

1. Create a new Supabase project
2. Run the migration file: `supabase/migrations/20251202055325_create_phishing_quiz_tables.sql`
3. The migration will:
   - Create `quiz_questions` and `quiz_attempts` tables
   - Set up Row Level Security policies
   - Create indexes for performance
   - Insert 15 sample quiz questions
4. Add your Supabase URL and anon key to `.env.local`

### Admin Access

- **Username**: `admin`
- **Password**: `admin123`
- Session persists in browser sessionStorage
- Access at: `/admin`

## Design System

### Theme Configuration

The application uses CSS variables for theming with support for light and dark modes:

**Light Mode:**

- Background: White/Light gray
- Primary: Blue (#2563eb)
- Card backgrounds: Glassmorphism effect

**Dark Mode:**

- Background: Dark slate (#0f172a)
- Primary: Blue (#3b82f6)
- Card backgrounds: Dark glass effect

### Custom Styles

**Glassmorphism Effects:**

```css
.glass {
  background: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
}
```

**Text Gradients:**

```css
.text-gradient {
  background: linear-gradient(to right, #3b82f6, #8b5cf6);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}
```

### Responsive Breakpoints

- **xs**: 475px
- **sm**: 640px
- **md**: 768px
- **lg**: 1024px
- **xl**: 1280px
- **2xl**: 1536px

## Security Features

### Row Level Security (RLS)

**Quiz Questions:**

- Anyone can read (SELECT)
- Only authenticated users can create/update/delete
- Protects question content from unauthorized modification

**Quiz Attempts:**

- Anyone can read (for leaderboard)
- Anyone can insert (submit quiz results)
- No update/delete permissions for public users

### Authentication

- Admin panel uses simple username/password
- Session stored in browser sessionStorage
- Not production-ready (should use proper auth service)

### Data Privacy

- User data (name, email) displayed on public leaderboard
- Privacy notice shown before quiz
- No password storage for quiz participants
- Admin access should be improved for production

## Project Goals & Use Cases

### Educational Goals

1. **Awareness Building**: Educate users about various phishing tactics
2. **Pattern Recognition**: Train users to identify red flags in communications
3. **Practical Skills**: Provide hands-on experience with real-world scenarios
4. **Continuous Learning**: Offer educational content alongside testing
5. **Knowledge Retention**: Immediate feedback reinforces learning

### Target Audience

- **Individual Users**: Anyone wanting to improve cybersecurity awareness
- **Corporate Training**: Companies can use for employee security training
- **Educational Institutions**: Schools/universities teaching cybersecurity
- **Security Teams**: Baseline testing for security awareness programs

### Use Cases

1. **Personal Education**: Self-paced learning about online threats
2. **Corporate Onboarding**: New employee security training
3. **Security Awareness Campaigns**: Regular testing of employee vigilance
4. **Academic Curriculum**: Supplement to cybersecurity courses
5. **Community Workshops**: Interactive tool for security workshops
6. **Certification Preparation**: Practice for security certifications

## Future Enhancement Opportunities

### Potential Features

1. **User Accounts**: Full authentication system with progress tracking
2. **Question Categories Filtering**: Quiz by specific threat types
3. **Difficulty Selection**: Choose easy/medium/hard quiz modes
4. **Timed Challenges**: Speed-based leaderboards
5. **Team Competitions**: Group-based scoring and challenges
6. **Detailed Analytics**: Individual performance history and trends
7. **Certificate Generation**: Completion certificates for passing scores
8. **Multilingual Support**: Translation to multiple languages
9. **Email Notifications**: Results delivery and reminders
10. **Integration APIs**: Connect with LMS platforms
11. **Advanced Reporting**: Organization-wide security metrics
12. **Gamification**: Badges, achievements, and rewards system
13. **Custom Quizzes**: Allow organizations to create custom questions
14. **Phishing Simulator**: Send simulated phishing emails
15. **Mobile Application**: Native iOS/Android apps

### Technical Improvements

1. **Better Admin Auth**: OAuth integration (Google, GitHub)
2. **Question Versioning**: Track changes to quiz questions
3. **A/B Testing**: Test different question formats
4. **Performance Monitoring**: Sentry or similar error tracking
5. **SEO Optimization**: Better metadata and sitemap
6. **API Rate Limiting**: Prevent abuse of public endpoints
7. **Content Delivery Network**: Faster asset loading
8. **Progressive Web App**: Offline functionality
9. **Automated Testing**: Unit and E2E test coverage
10. **CI/CD Pipeline**: Automated deployment workflows

## License & Credits

This project is built with open-source technologies and modern web development best practices. The quiz content is designed for educational purposes and focuses on real-world phishing scenarios to improve cybersecurity awareness.

**Key Technologies Credits:**

- Next.js by Vercel
- React by Meta
- Supabase for backend infrastructure
- Radix UI for accessible components
- Tailwind CSS for styling
- Framer Motion for animations
- Lucide for icons

---

**Project Type**: Educational Web Application  
**Primary Language**: Croatian (Hrvatski)  
**Framework**: Next.js 16 with App Router  
**Deployment**: Optimized for Vercel, Netlify, or similar platforms  
**Database**: PostgreSQL via Supabase  
**Status**: Production-ready with recommended enhancements for enterprise use

For questions or contributions, please refer to the repository documentation or contact the maintainers.
