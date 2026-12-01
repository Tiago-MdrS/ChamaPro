
import { useEffect, useState } from 'react';

import {
  View,
  Text,
  ScrollView,
  Image,
  Pressable,
  ActivityIndicator,
  Alert,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';

import { supabase } from '@/lib/supabase';
import { styles } from '@/styles/profissional.styles';

const BLUE = '#1769AA';

type Profissional = {
  id: string;
  nome: string;
  telefone: string;
  categoria: string;
  descricao: string | null;
  cidade: string | null;
  estado: string | null;
  foto_url: string | null;
  nota_media: number | null;
  total_avaliacoes: number | null;
};

export default function ProfissionalScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();

  const [profissional, setProfissional] =
    useState<Profissional | null>(null);

  const [loading, setLoading] = useState(true);
  const [erro, setErro] = useState('');

  useEffect(() => {
    async function buscarProfissional() {
      try {
        setLoading(true);
        setErro('');

        const { data, error } = await supabase
          .from('profissionais')
          .select('*')
          .eq('id', id)
          .eq('ativo', true)
          .maybeSingle();

        if (error) throw error;

        if (!data) {
          setErro('Profissional não encontrado.');
          return;
        }

        setProfissional(data);
      } catch (error) {
        console.log('Erro ao buscar perfil:', error);
        setErro('Não foi possível carregar o perfil.');
      } finally {
        setLoading(false);
      }
    }

    if (id) {
      buscarProfissional();
    }
  }, [id]);

  function solicitarServico() {
    if (!profissional) return;

    Alert.alert(
      'Solicitar serviço',
      `Você selecionou ${profissional.nome}. Em breve poderá enviar sua solicitação.`
    );
  }

  if (loading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color={BLUE} />
      </View>
    );
  }

  if (erro || !profissional) {
    return (
      <View style={styles.loading}>
        <Text style={styles.error}>
          {erro || 'Profissional não encontrado.'}
        </Text>

        <Pressable
          onPress={() => router.back()}
          style={{ marginTop: 20 }}
        >
          <Text style={{ color: BLUE, fontWeight: '700' }}>
            Voltar
          </Text>
        </Pressable>
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.content}
    >
      <Pressable
        onPress={() => router.back()}
        style={styles.backButton}
      >
        <Ionicons
          name="arrow-back"
          size={23}
          color={BLUE}
        />
      </Pressable>

      <View style={styles.profileHeader}>
        {profissional.foto_url ? (
          <Image
            source={{ uri: profissional.foto_url }}
            style={styles.photo}
          />
        ) : (
          <View style={styles.avatar}>
            <Ionicons
              name="person-outline"
              size={55}
              color={BLUE}
            />
          </View>
        )}

        <Text style={styles.name}>
          {profissional.nome}
        </Text>

        <Text style={styles.category}>
          {profissional.categoria}
        </Text>

        <View style={styles.rating}>
          <Ionicons
            name="star"
            size={19}
            color="#F4B400"
          />

          <Text style={styles.ratingText}>
            {Number(profissional.nota_media || 0).toFixed(1)}
            {' '} · {profissional.total_avaliacoes || 0} avaliações
          </Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>
          Sobre o profissional
        </Text>

        <Text style={styles.description}>
          {profissional.descricao ||
            'Este profissional ainda não adicionou uma descrição.'}
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>
          Informações
        </Text>

        <View style={styles.infoRow}>
          <Ionicons
            name="location-outline"
            size={21}
            color={BLUE}
          />

          <Text style={styles.infoText}>
            {profissional.cidade || 'Cidade não informada'}
            {profissional.estado
              ? ` - ${profissional.estado}`
              : ''}
          </Text>
        </View>

        <View style={styles.infoRow}>
          <Ionicons
            name="briefcase-outline"
            size={21}
            color={BLUE}
          />

          <Text style={styles.infoText}>
            {profissional.categoria}
          </Text>
        </View>
      </View>

      <Pressable
        style={styles.requestButton}
        onPress={solicitarServico}
      >
        <Text style={styles.requestButtonText}>
          Solicitar serviço
        </Text>
      </Pressable>
    </ScrollView>
  );
}
