export type CarCategory =
  | 'Economy'
  | 'Comfort'
  | 'Business'
  | 'SUV'
  | 'Sport'
  | 'Luxury';

export interface Car {
  id: string;
  name: string;
  brand: string;
  model: string;
  year: number;
  category: CarCategory;
  price: number;
  image: string;
  rating: number;
  reviews: number;
  transmission: 'Automatic' | 'Manual';
  fuel: 'Petrol' | 'Diesel' | 'Hybrid' | 'Electric';
  seats: number;
  location: string;
  description: string;
  available: boolean;
  features: string[];
}

export interface Category {
  id: string;
  name: CarCategory;
  icon: string;
  color: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  city: string;
}

export type BookingStatus =
  | 'Pending'
  | 'Confirmed'
  | 'Completed'
  | 'Cancelled';

export type PaymentMethod =
  | 'Card'
  | 'Cash';

export interface Booking {
  id: string;
  car: Car;
  startDate: string;
  endDate: string;
  days: number;
  totalPrice: number;
  pickupLocation: string;
  paymentMethod: PaymentMethod;
  status: BookingStatus;
  createdAt: string;
}
