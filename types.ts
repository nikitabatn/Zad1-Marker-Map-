export interface MarkersData { // Описание маркера
    id: string;
    title: string;
    description: string;
    coordinate: { 
        latitude: number; 
        longitude: number 
    };
    images: ImageData[]; 
}

export interface ImageData {
    uri: string;
    id: string;
}

export interface MapProps {
    onGoToDetails: (marker: MarkersData) => void; // Принимаем маркер
    markers: MarkersData[]; // Массив маркеров
    setMarkers: React.Dispatch<React.SetStateAction<MarkersData[]>>; // Функция изменения массива маркеров
}
   
export interface MarkerModalProps { // Типы для модального окна добавления маркера
    visible: boolean;  
    onClose: () => void;  
    onAddMarker: () => void;  
    newTitle: string;  
    setNewTitle: (value: string) => void;  
    newDescription: string;  
    setNewDescription: (value: string) => void;  
}

export interface ImageListProps { // Типы для компонента списка изображений
  images: ImageData[];
  setImages: React.Dispatch<React.SetStateAction<ImageData[]>>;
}

export interface MarkerListProps { // Типы для компонента редактирования маркера
  marker: MarkersData;
  title: string;
  setTitle: (title: string) => void;
  description: string;
  setDescription: (description: string) => void;
}