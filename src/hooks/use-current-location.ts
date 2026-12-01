
import { useCallback, useEffect, useState } from 'react';
import * as Location from 'expo-location';

export default function useCurrentLocation() {
  const [locationText, setLocationText] = useState(
    'Identificando localização...'
  );

  const [coordinates, setCoordinates] =
    useState<Location.LocationObjectCoords | null>(null);

  const [loading, setLoading] = useState(true);

  const getLocation = useCallback(async () => {
    try {
      setLoading(true);

      const { status } =
        await Location.requestForegroundPermissionsAsync();

      if (status !== 'granted') {
        setLocationText('Permissão de localização negada');
        setCoordinates(null);
        return;
      }

      const location = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });

      setCoordinates(location.coords);

      const address = await Location.reverseGeocodeAsync({
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
      });

      if (address.length > 0) {
        const city =
          address[0].city ||
          address[0].subregion ||
          'Cidade não identificada';

        const region = address[0].region || '';

        setLocationText(
          region ? `${city} - ${region}` : city
        );
      } else {
        setLocationText('Localização identificada');
      }
    } catch (error) {
      console.log('Erro ao obter localização:', error);
      setLocationText('Não foi possível obter a localização');
      setCoordinates(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    getLocation();
  }, [getLocation]);

  return {
    locationText,
    coordinates,
    loading,
    refreshLocation: getLocation,
  };
}
