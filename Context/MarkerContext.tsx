import React, { createContext, useContext, useState } from 'react';
import { MarkersData } from '../types';

const MarkersContext = createContext<{  // создаем "контейнер" для хранения данных
  markers: MarkersData[];
  setMarkers: React.Dispatch<React.SetStateAction<MarkersData[]>>;
} | undefined>(undefined);

export const MarkersProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => { // создаем провайдера
  const [markers, setMarkers] = useState<MarkersData[]>([]); // создается пустой массив маркеров

  return (
    <MarkersContext.Provider value={{ markers, setMarkers }}>
      {children}
    </MarkersContext.Provider>
  );
};

export const useMarkers = () => { // создаем хук для использования
  const context = useContext(MarkersContext);
  if (!context) {
    throw new Error('useMarkers необходимо использовать внутри MarkersProvider');
  }
  return context;
};