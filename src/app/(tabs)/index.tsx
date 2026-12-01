
import {
  View,
  Text,
  TextInput,
  ScrollView,
  Pressable,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import useCurrentLocation from '@/hooks/use-current-location';
import ServiceCategories from '@/components/service-categories';
import { styles } from '@/styles/home.styles';

const BLUE = '#1769AA';

export default function HomeScreen() {
  const {
    locationText,
    loading,
    refreshLocation,
  } = useCurrentLocation();

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <View>
          <Text style={styles.logo}>
            Chama<Text style={styles.logoBlue}>Pro</Text>
          </Text>

          <Text style={styles.slogan}>
            Seu problema. O profissional certo.
          </Text>
        </View>

        <Pressable style={styles.notification}>
          <Ionicons
            name="notifications-outline"
            size={25}
            color={BLUE}
          />
        </Pressable>
      </View>

      <Pressable
        style={styles.location}
        onPress={refreshLocation}
        disabled={loading}
      >
        <Ionicons
          name="location-outline"
          size={21}
          color={BLUE}
        />

        <View style={{ flex: 1 }}>
          <Text style={styles.locationLabel}>
            SUA LOCALIZAÇÃO
          </Text>

          <Text style={styles.locationText}>
            {locationText}
          </Text>
        </View>

        <Ionicons
          name="refresh-outline"
          size={18}
          color="#777"
        />
      </Pressable>

      <Text style={styles.welcome}>
        O que você precisa resolver hoje?
      </Text>

      <View style={styles.search}>
        <Ionicons
          name="search-outline"
          size={22}
          color="#888"
        />

        <TextInput
          placeholder="Ex.: eletricista, encanador..."
          placeholderTextColor="#999"
          style={styles.searchInput}
        />
      </View>

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>
          Categorias
        </Text>

        <Text style={styles.seeAll}>
          Ver todas
        </Text>
      </View>

      <ServiceCategories />

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>
          Profissionais próximos
        </Text>
      </View>

      <View style={styles.emptyState}>
        <Ionicons
          name="people-outline"
          size={36}
          color="#9AA8B5"
        />

        <Text style={styles.emptyTitle}>
          Em breve, profissionais perto de você
        </Text>

        <Text style={styles.emptyText}>
          Estamos preparando a busca para conectar você
          aos melhores profissionais da sua região.
        </Text>
      </View>
    </ScrollView>
  );
}
