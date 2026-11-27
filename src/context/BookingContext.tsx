import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Booking, Car, PaymentMethod } from '../types';
import { useAuth } from './AuthContext';

interface BookingInput {
  car: Car;
  startDate: string;
  endDate: string;
  days: number;
  totalPrice: number;
  pickupLocation: string;
  paymentMethod: PaymentMethod;
}

interface BookingContextType {
  bookings: Booking[];
  createBooking: (data: BookingInput) => Booking;
  cancelBooking: (id: string) => void;
  getBooking: (id: string) => Booking | undefined;
  clearBookings: () => void;
  loading: boolean;
}

const BookingContext =
  createContext<BookingContextType | undefined>(undefined);

export function BookingProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const key = 'autorent_bookings_' + (user?.id ?? 'guest');

  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loadedKey, setLoadedKey] = useState('');

  useEffect(() => {
    let active = true;

    AsyncStorage.getItem(key)
      .then(value => {
        if (active) {
          setBookings(value ? JSON.parse(value) : []);
          setLoadedKey(key);
        }
      })
      .catch(console.log);

    return () => { active = false; };
  }, [key]);

  useEffect(() => {
    if (loadedKey === key) {
      AsyncStorage.setItem(key, JSON.stringify(bookings))
        .catch(console.log);
    }
  }, [bookings, loadedKey, key]);

  const createBooking = (data: BookingInput): Booking => {
    if (loadedKey !== key) {
      throw new Error('Bookings are still loading');
    }

    const booking: Booking = {
      ...data,
      id: 'AR-' + Date.now().toString(),
      status: 'Confirmed',
      createdAt: new Date().toISOString(),
    };

    setBookings(previous => [booking, ...previous]);
    return booking;
  };

  const cancelBooking = (id: string) => {
    if (loadedKey !== key) return;

    setBookings(previous =>
      previous.map(item =>
        item.id === id &&
        (item.status === 'Confirmed' || item.status === 'Pending')
          ? { ...item, status: 'Cancelled' }
          : item
      )
    );
  };

  const getBooking = (id: string) =>
    loadedKey === key
      ? bookings.find(item => item.id === id)
      : undefined;

  const clearBookings = () => {
    if (loadedKey === key) setBookings([]);
  };

  return (
    <BookingContext.Provider
      value={{
        bookings: loadedKey === key ? bookings : [],
        createBooking,
        cancelBooking,
        getBooking,
        clearBookings,
        loading: loadedKey !== key,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
}

export function useBookings() {
  const context = useContext(BookingContext);
  if (!context) throw new Error('BookingProvider is missing');
  return context;
}
