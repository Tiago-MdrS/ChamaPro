
import { View, Text, Pressable, Alert, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';

import { supabase } from '@/lib/supabase';
import { useAuth } from '@/contexts/auth-context';
import { styles } from '@/styles/perfil.styles';

export default function PerfilScreen() {
  const router = useRouter();
  const { session } = useAuth();

  const [loading, setLoading] = useState(false);

  async function sair() {
    Alert.alert(
      'Sair da conta',
      'Tem certeza de que deseja sair do ChamaPro?',
      [
        {
          text: 'Cancelar',
          style: 'cancel',
        },
        {
          text: 'Sair',
          style: 'destructive',
          onPress: async () => {
            try {
              setLoading(true);

              const { error } = await supabase.auth.signOut();

              if (error) {
                Alert.alert('Erro', 'Não foi possível sair da conta.');
                return;
              }

              router.replace('/(auth)/login');
            } catch (error) {
              console.log('Erro ao sair:', error);
              Alert.alert('Erro', 'Ocorreu um erro inesperado.');
            } finally {
              setLoading(false);
            }
          },
        },
      ]
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Ionicons name="person" size={38} color="#FFFFFF" />
        </View>

        <Text style={styles.title}>Meu perfil</Text>

        <Text style={styles.description}>
          Suas informações e configurações.
        </Text>

        <Text style={styles.email}>
          {session?.user?.email || 'E-mail não disponível'}
        </Text>
      </View>

      <View style={styles.options}>
        <View style={styles.option}>
          <Ionicons name="person-outline" size={22} color="#1769AA" />
          <Text style={styles.optionText}>Minha conta</Text>
        </View>

        <View style={styles.option}>
          <Ionicons name="settings-outline" size={22} color="#1769AA" />
          <Text style={styles.optionText}>Configurações</Text>
        </View>
      </View>

      <Pressable
        style={styles.logoutButton}
        onPress={sair}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#FFFFFF" />
        ) : (
          <>
            <Ionicons name="log-out-outline" size={21} color="#FFFFFF" />
            <Text style={styles.logoutText}>Sair da conta</Text>
          </>
        )}
      </Pressable>
    </View>
  );
}
