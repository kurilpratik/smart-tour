# SmartTour - High Level Design (HLD)

## 1. System Overview

**SmartTour** is an AI-powered travel planning web application that helps travelers discover Philippine destinations, generate personalized trip itineraries, and get real-time travel recommendations through an intelligent chatbot. The application combines React frontend, TypeScript for type safety, and Google Gemini AI for intelligent trip planning.

### Vision

Enable seamless, AI-driven trip planning with personalized recommendations based on user preferences, budget, interests, and travel style.

---

## 2. Architectural Overview

```
┌─────────────────────────────────────────────────────────┐
│                    PRESENTATION LAYER                    │
│  (React Components + Tailwind CSS)                       │
│  ┌─────────────┬──────────────┬──────────────┐          │
│  │  Navbar     │  Home Page   │ GenerateTrip │          │
│  │ Component   │   Page       │    Page      │          │
│  └─────────────┴──────────────┴──────────────┘          │
│  ┌─────────────────────────────────────────────────────┐│
│  │  Chat Assistant | Destination Card Components       ││
│  └─────────────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────┐
│                    BUSINESS LOGIC LAYER                  │
│  (Services & State Management)                          │
│  ┌──────────────────────────────────────────────────┐  │
│  │  Gemini Service                                  │  │
│  │  • generateTripItinerary()                       │  │
│  │  • createChatSession()                           │  │
│  └──────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────┐
│                     DATA LAYER                           │
│  (External APIs)                                         │
│  ┌──────────────────────────────────────────────────┐  │
│  │  Google Gemini API                               │  │
│  │  • JSON-based Response Structure                 │  │
│  │  • Schema-guided Generation                      │  │
│  └──────────────────────────────────────────────────┘  │
│  ┌──────────────────────────────────────────────────┐  │
│  │  Mock Data (Client-side)                         │  │
│  │  • Destination Database                          │  │
│  │  • UI Constants                                  │  │
│  └──────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────┘
```

---

## 3. Key Features & Modules

### 3.1 Feature Modules

#### A. **Home Page Module**

- **Purpose**: Landing page showcasing platform and featured destinations
- **Components**:
  - Hero Section with call-to-action
  - Features/Benefits Section
  - Destination Carousel
  - Tour Packages Showcase
- **Data Flow**: Mock destinations loaded from constants

#### B. **Trip Generation Module**

- **Purpose**: AI-powered trip itinerary generation
- **Key Components**:
  - Multi-step form for user preferences
  - Loading state management
  - Results display with detailed itinerary
- **User Flow**:
  1. User fills trip preferences (destination, duration, budget, interests)
  2. Form submission triggers Gemini AI
  3. AI generates structured JSON itinerary
  4. Results displayed in user-friendly format

#### C. **Chat Assistant Module**

- **Purpose**: Real-time AI travel concierge
- **Key Components**:
  - Floating action button
  - Slide-out chat drawer
  - Message history
  - Suggestion pills for quick actions
- **User Flow**:
  1. User opens chat via floating button
  2. Messages sent to Gemini chat session
  3. AI responses displayed in conversation
  4. System maintains conversation context

#### D. **Navigation Module**

- **Purpose**: App-wide navigation and routing
- **Components**:
  - Sticky navbar with logo and menu
  - Mobile hamburger menu
  - Route links (Home, Plan Trip)
  - CTA button

---

## 4. Technology Stack

### Frontend

- **Framework**: React 19.2.0
- **Routing**: React Router DOM 7.9.6
- **Language**: TypeScript 5.8.2
- **Styling**: Tailwind CSS (via index.html)
- **Icons**: Lucide React 0.554.0
- **Build Tool**: Vite 6.2.0

### Backend/AI

- **AI Engine**: Google Gemini 2.5 Flash Model
- **SDK**: @google/genai 1.30.0

### Development Tools

- **Type Checking**: TypeScript
- **Build System**: Vite with React plugin

---

## 5. Data Models & Interfaces

### Core Types

```typescript
TripPreferences
├── destination: string
├── duration: string
├── budget: string ("Budget" | "Medium" | "Luxury")
├── travelers: string ("Solo" | "Couple" | "Family" | "Friends")
└── interests: string[]

TripItinerary
├── destination: string
├── summary: string
├── estimatedTotalCost: string
└── itinerary: DayPlan[]
    ├── day: number
    ├── theme: string
    └── activities: Activity[]
        ├── time: string
        ├── activity: string
        ├── description: string
        └── cost?: string

ChatMessage
├── id: string
├── role: "user" | "model"
├── text: string
└── timestamp: Date

Destination (Mock Data)
├── id: number
├── name: string
├── location: string
├── rating: number
├── reviews: number
├── price: string
├── image: string
└── tags: string[]
```

---

## 6. System Workflows

### 6.1 Trip Generation Workflow

```
User Submission
    ↓
Form Validation
    ↓
Build AI Prompt (Enhanced with user context)
    ↓
Send to Gemini API with Schema Constraints
    ↓
Receive JSON Response
    ↓
Parse & Validate Response
    ↓
Display Itinerary Results
    ↓
User Options (Book/Plan Another)
```

### 6.2 Chat Session Workflow

```
User Opens Chat
    ↓
Initialize Gemini Chat Session
    ↓
Display Initial Welcome Message
    ↓
User Sends Message
    ↓
Send to AI with System Instruction
    ↓
Stream Response to UI
    ↓
Store Message in Local State
    ↓
Maintain Conversation Context
```

### 6.3 Page Navigation Workflow

```
App Load
    ↓
Initialize HashRouter
    ↓
Render Navbar (sticky)
    ↓
Route to Page Component
    ↓
Render ChatAssistant (floating)
    ↓
User Navigate
    ↓
Update Route & Re-render
```

---

## 7. API Integration

### Google Gemini API Usage

#### Endpoint: Trip Generation

- **Model**: `gemini-2.5-flash`
- **Input**: Trip preferences + enhanced prompt
- **Output**: Structured JSON itinerary
- **Response Type**: Schema-constrained JSON
- **Key Features**:
  - Collaborative filtering simulation
  - Sentiment analysis on interests
  - Cost estimation
  - Realistic timing

#### Endpoint: Chat Session

- **Model**: `gemini-2.5-flash`
- **Session Type**: Multi-turn conversation
- **System Instruction**: Travel concierge persona
- **Input**: User messages
- **Output**: Natural language responses

---

## 8. State Management Strategy

### Component-Level State

- **GenerateTrip**: Form state, step tracking, itinerary storage
- **ChatAssistant**: Message history, loading state, input text
- **Navbar**: Mobile menu toggle state

### Global State (Current Implementation)

- No global state manager currently used
- Route-based state separation
- Component prop drilling for deep hierarchies

### Proposed Future Enhancement

- Consider Redux or Zustand for:
  - User profile/preferences persistence
  - Saved itineraries
  - Chat history across sessions

---

## 9. Security Considerations

### API Key Management

- **Current**: Environment variable via `.env.local`
- **Method**: Vite `loadEnv` for build-time injection
- **Best Practice**: Never expose API keys in client code
- **Note**: Current implementation embeds API key in browser

### Data Privacy

- No user data persistence (client-side only)
- Chat messages stored in component state
- No authentication system implemented
- Suitable for public/demo use

### Recommendations

1. Implement backend API layer for sensitive operations
2. Store API keys server-side
3. Add user authentication
4. Implement data persistence with security

---

## 10. Performance Considerations

### Frontend Optimization

- **Code Splitting**: Routes handled by React Router
- **Lazy Loading**: Floating chat button loaded on demand
- **Image Optimization**: External CDN URLs (Unsplash)
- **CSS**: Tailwind utility classes (production build optimizes)

### API Optimization

- **Model Selection**: Gemini 2.5 Flash (faster than other models)
- **Schema Validation**: Server-side schema enforcement
- **No Caching**: Currently no response caching mechanism

### Future Improvements

1. Add response caching for common queries
2. Implement result pagination for large lists
3. Optimize bundle size with tree-shaking
4. Add CDN for static assets

---

## 11. Scalability & Future Enhancements

### Phase 2 Enhancements

1. **User Accounts**: Authentication, saved itineraries
2. **Backend API**: Node.js/Express or Next.js
3. **Database**: MongoDB/PostgreSQL for persistence
4. **Payment Integration**: Stripe for bookings
5. **Real Data**: Replace mock destinations with actual database

### Phase 3 Features

1. **Recommendation Engine**: ML-based suggestions
2. **Real-time Booking**: Flight/hotel integration
3. **Social Features**: User reviews and ratings
4. **Multi-language Support**: i18n implementation
5. **Progressive Web App**: Offline functionality

### Infrastructure

- **Current**: Static site (can deploy to Netlify/Vercel)
- **Future**: Microservices architecture for scalability
- **CI/CD**: GitHub Actions for automated deployment

---

## 12. Deployment Architecture

### Current Deployment

```
Source Code (GitHub)
    ↓
Vite Build Process
    ↓
Static Assets (HTML, CSS, JS)
    ↓
Deploy to CDN (Netlify/Vercel)
    ↓
User Browser (HashRouter)
```

### Environment Configuration

- **Development**: `npm run dev` (port 3000)
- **Production**: `npm run build` → `npm run preview`
- **API Key**: Injected at build time via environment variables

---

## 13. System Constraints & Assumptions

### Constraints

1. **Single-Page Application**: No server-side rendering
2. **No Backend**: All logic in browser
3. **Limited Data**: Mock destination database
4. **Stateless**: No user persistence
5. **Rate Limiting**: Subject to Gemini API quotas

### Assumptions

1. Users have stable internet connection
2. Modern browser with ES6+ support
3. Users provide valid/meaningful preferences
4. API key remains confidential
5. Destination images remain accessible

---

## 14. Error Handling & Resilience

### Current Error Handling

- Try-catch blocks in API calls
- User-friendly error messages
- Fallback UI states (loading spinners)

### Proposed Improvements

1. Implement retry mechanism for API failures
2. Add error boundaries for React components
3. Implement request timeout handling
4. Add network error detection
5. Offline fallback mode

---

## 15. Monitoring & Logging (Future)

### Metrics to Track

- API response times
- User interaction patterns
- Error rates
- Chat session completion rates
- Trip generation success rate

### Logging Strategy

- Client-side error logging
- API call tracking
- User event analytics
- Performance monitoring

---

## 16. Compliance & Standards

### Accessibility

- WCAG 2.1 considerations
- Semantic HTML structure
- Color contrast ratios
- Keyboard navigation support

### Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- ES6+ JavaScript support
- CSS Grid and Flexbox support

---

## Summary

SmartTour is a modern, AI-powered travel planning application with:

- **Clean Architecture**: Clear separation of concerns
- **React-Based**: Component-driven UI development
- **AI Integration**: Google Gemini for intelligent recommendations
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Scalable Foundation**: Ready for future enhancements

The application successfully demonstrates AI integration for real-world use cases while maintaining code quality and user experience.
