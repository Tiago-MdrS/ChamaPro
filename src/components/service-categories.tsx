
import { View, Text, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

import { styles } from '@/styles/service-categories.styles';

const BLUE = '#1769AA';

const categories = [
  { name: 'Eletricista', icon: 'flash-outline' as const },
  { name: 'Encanador', icon: 'water-outline' as const },
  { name: 'Pedreiro', icon: 'hammer-outline' as const },
  { name: 'Pintor', icon: 'color-palette-outline' as const },
  { name: 'Diarista', icon: 'sparkles-outline' as const },
  { name: 'Informática', icon: 'laptop-outline' as const },
  { name: 'Ar-condicionado', icon: 'snow-outline' as const },
  { name: 'Mecânico', icon: 'car-outline' as const },
];

export default function ServiceCategories() {
  const router = useRouter();

  function handleCategoryPress(category: string) {
    router.push({
      pathname: '/(tabs)/explorar',
      params: { categoria: category },
    });
  }

  return (
    <View style={styles.categories}>
      {categories.map((category) => (
        <Pressable
          key={category.name}
          style={styles.category}
          onPress={() => handleCategoryPress(category.name)}
        >
          <View style={styles.categoryIcon}>
            <Ionicons
              name={category.icon}
              size={27}
              color={BLUE}
            />
          </View>

          <Text style={styles.categoryName}>
            {category.name}
          </Text>
        </Pressable>
      ))}
    </View>
  );
}
