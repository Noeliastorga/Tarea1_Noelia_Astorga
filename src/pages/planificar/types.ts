export interface Trip {
  id: string;
  user_id: string;
  title: string;
  destination: string;
  start_date: string;
  end_date: string;
  notes: string;
  budget: number;
  status: 'planning' | 'active' | 'completed';
  created_at: string;
}

export interface TripItem {
  id: string;
  trip_id: string;
  type: 'transport' | 'accommodation' | 'food' | 'activity';
  title: string;
  description: string;
  date: string;
  price: number;
  status: 'pending' | 'booked' | 'completed';
}