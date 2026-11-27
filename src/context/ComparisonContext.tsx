import React, {
  createContext,
  useContext,
  useState,
  ReactNode,
} from 'react';
import { Car } from '../types';

interface ComparisonContextType {
  comparison: Car[];
  addToComparison: (car: Car) => boolean;
  removeFromComparison: (id: string) => void;
  isCompared: (id: string) => boolean;
  clearComparison: () => void;
}

const ComparisonContext =
  createContext<ComparisonContextType | undefined>(undefined);

export function ComparisonProvider({ children }: { children: ReactNode }) {
  const [comparison, setComparison] = useState<Car[]>([]);

  const addToComparison = (car: Car): boolean => {
    if (comparison.some(item => item.id === car.id)) return true;
    if (comparison.length >= 3) return false;

    setComparison(previous =>
      previous.length < 3 &&
      !previous.some(item => item.id === car.id)
        ? [...previous, car]
        : previous
    );

    return true;
  };

  const removeFromComparison = (id: string) => {
    setComparison(previous => previous.filter(item => item.id !== id));
  };

  const isCompared = (id: string) =>
    comparison.some(item => item.id === id);

  const clearComparison = () => setComparison([]);

  return (
    <ComparisonContext.Provider
      value={{
        comparison,
        addToComparison,
        removeFromComparison,
        isCompared,
        clearComparison,
      }}
    >
      {children}
    </ComparisonContext.Provider>
  );
}

export function useComparison() {
  const context = useContext(ComparisonContext);
  if (!context) throw new Error('ComparisonProvider is missing');
  return context;
}
