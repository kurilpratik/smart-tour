export interface TripPreferences {
  destination: string;
  duration: string;
  budget: string;
  travelers: string;
  interests: string[];
}

export interface DayPlan {
  day: number;
  theme: string;
  activities: {
    time: string;
    activity: string;
    description: string;
    cost?: string;
  }[];
}

export interface TripItinerary {
  destination: string;
  summary: string;
  itinerary: DayPlan[];
  estimatedTotalCost: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export interface Destination {
  id: number;
  name: string;
  location: string;
  rating: number;
  reviews: number;
  price: string;
  image: string;
  tags: string[];
}
