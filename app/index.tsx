import { router } from "expo-router";
import { Alert, StyleSheet, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context'; // Для безопасных отступов 
import Map from '../components/Map';
import { useMarkers } from '../Context/MarkerContext';
import { MarkersData } from '../types';

export default function Index() {
  const { markers, setMarkers } = useMarkers(); // Берем ВСЕ маркеры из контекста

  const handleGoToDetails = (marker: MarkersData) => {
    try {
      router.push({
        pathname: '/marker/[id]', // Путь динамический по маркеру из контекста
        params: { id: marker.id } // Передаем ID маркера
      });
    } catch (error) {
      Alert.alert('Не удалось перейти к деталям маркера. Попробуйте снова.');
    }
  };

  return (
    <SafeAreaProvider style={{ flex: 1 }}>
      <View style={styles.container}>
        <Map 
          onGoToDetails={handleGoToDetails} // Возвращаем функцию в карту
          markers={markers} // Передаем данные маркеров в Map.tsx
          setMarkers={setMarkers} // Передаем функцию изменения маркера
        />
      </View>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});