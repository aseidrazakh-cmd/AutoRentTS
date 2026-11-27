import { NavigatorScreenParams } from '@react-navigation/native';
import { CarCategory } from '../types';

export type BottomTabParamList = {
  Home: undefined;
  Search: { category?: CarCategory; query?: string } | undefined;
  Favorites: undefined;
  MyBookings: undefined;
  Profile: undefined;
};

export type RootStackParamList = {
  Splash: undefined;
  Onboarding: undefined;
  Login: undefined;
  Register: undefined;
  ForgotPassword: undefined;
  MainTabs: NavigatorScreenParams<BottomTabParamList> | undefined;
  Categories: undefined;
  CarDetails: { carId: string };
  Comparison: undefined;
  Booking: { carId: string };
  Payment: {
    carId: string;
    startDate: string;
    endDate: string;
    days: number;
    totalPrice: number;
    pickupLocation: string;
  };
  BookingConfirmation: { bookingId: string };
  EditProfile: undefined;
  Notifications: undefined;
  Settings: undefined;
  Support: undefined;
};
