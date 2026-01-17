import React, { useState, useEffect} from 'react';
import MapView, { Marker } from 'react-native-maps';
import { StyleSheet, Alert } from 'react-native'; 
import { MarkersData, MapProps } from '../types';
import uuid from 'react-native-uuid'; // генератор уникальных ID
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import MarkerModal from './MarkerModal';  // Модальное окно

// При загрузке карты
export default function Map({ onGoToDetails, markers, setMarkers }: MapProps) {  
  const [modalVisible, setModalVisible] = useState(false);  // Видимость модалки
  const [tempCoordinates, setTempCoordinates] = useState<{ latitude: number; longitude: number } | null>(null);
  
  // Начальные состояния полей ввода
  const [newTitle, setNewTitle] = useState('');
  const [newDescription, setNewDescription] = useState('');

  const [calloutVisible, setCalloutVisible] = useState<{[key: string]: boolean}>({});

  // Для обновления экрана при изменении markers
  useEffect(() => {
    setCalloutVisible({}); 
  }, [markers]); 


// Обработчик долгого нажатия
  const handleMapLongPress = (e: any) => {
    if (e.nativeEvent && e.nativeEvent.coordinate) {
      const coordinate = {
        latitude: e.nativeEvent.coordinate.latitude,
        longitude: e.nativeEvent.coordinate.longitude
      };
      
      setTempCoordinates(coordinate); // Сохранили координаты в контекст
      setModalVisible(true);          // Открыли модалку
      
    } else {
      Alert.alert("Не удалось получить координаты для добавления маркера");
    }
  };

  // Функция добавления нового маркера
  const handleAddMarker = () => {
    if (!tempCoordinates) {
      Alert.alert("Координаты не определены");
      return;
    }
    if (newTitle.trim() === '') {
        Alert.alert("Введите название маркера!");
        return;
    }

    const newMarker: MarkersData = {
      id: uuid.v4(),                // Уникальный ID
      title: newTitle.trim(),       // Название из модалки
      description: newDescription.trim(), // Описание
      coordinate: tempCoordinates!, // Координаты
      images: [],                   // Пустой массив изображений
    };

    setMarkers(prevMarkers => [...prevMarkers, newMarker]); // Добавили в глоб. сост

    setModalVisible(false); // Закрываем модалку
    setTempCoordinates(null);
    setNewTitle('');
    setNewDescription('');
  };

  return (
    <SafeAreaProvider style={{flex: 1}}> 
      <SafeAreaView style={styles.container}>
        
        {/* Модальное окно для ввода данных */}
        <MarkerModal  
          visible={modalVisible}
          onClose={() => setModalVisible(false)}
          onAddMarker={handleAddMarker}
          newTitle={newTitle}
          setNewTitle={setNewTitle}
          newDescription={newDescription}
          setNewDescription={setNewDescription}
        />


        {/* Сама карта */}
        <MapView
          style={styles.map}
          // provider={PROVIDER_GOOGLE}
          showsUserLocation={true}
          showsMyLocationButton={true}
          initialRegion={{
            latitude: 58.007333,
            longitude: 56.224567,
            latitudeDelta: 0.055,
            longitudeDelta: 0.055
          }}
          onLongPress={handleMapLongPress} 
        >
          {markers.map((marker) => (
            <Marker
              key={marker.id} 
              coordinate={marker.coordinate}
              title={marker.title}
              description={marker.description}
              pinColor="rgb(49, 205, 72)" 
              onPress={() => onGoToDetails(marker)} 
            />
          ))}
        </MapView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    width: '100%',
    height: '100%',
  },
});