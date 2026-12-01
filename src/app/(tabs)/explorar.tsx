
import { useEffect, useState } from 'react';

import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  Image,
  Pressable,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';

import { supabase } from '@/lib/supabase';
import { styles } from '@/styles/explorar.styles';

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

export default function ExplorarScreen() {
  const router = useRouter();

  const { categoria } = useLocalSearchParams<{
    categoria?: string;
  }>();

  const [profissionais, setProfissionais] =
    useState<Profissional[]>([]);

  const [loading, setLoading] = useState(true);
  const [erro, setErro] = useState('');

  useEffect(() => {
    async function buscarProfissionais() {
      try {
        setLoading(true);
        setErro('');

        let consulta = supabase
          .from('profissionais')
          .select('*')
          .eq('ativo', true);

        if (categoria) {
          consulta = consulta.eq('categoria', categoria);
        }

        const { data, error } = await consulta.order(
          'nome',
          { ascending: true }
        );

        if (error) throw error;

        setProfissionais(data || []);
      } catch (error) {
        console.log('Erro ao buscar profissionais:', error);
        setErro('Não foi possível carregar os profissionais.');
      } finally {
        setLoading(false);
      }
    }

    buscarProfissionais();
  }, [categoria]);

  function verPerfil(profissional: Profissional) {
    router.push({
      pathname: '/profissional/[id]',
      params: { id: profissional.id },
    });
  }

  // Abrir formulário de solicitação
  function solicitarServico(profissional: Profissional) {
    router.push({
      pathname: '/solicitacao/[id]',
      params: { id: profissional.id },
    });
  }

  function renderProfissional({
    item,
  }: {
    item: Profissional;
  }) {
    return (
      <View style={styles.card}>
        <View style={styles.professionalInfo}>
          {item.foto_url ? (
            <Image
              source={{ uri: item.foto_url }}
              style={styles.photo}
            />
          ) : (
            <View style={styles.avatar}>
              <Ionicons
                name="person-outline"
                size={38}
                color={BLUE}
              />
            </View>
          )}

          <View style={styles.details}>
            <Text style={styles.name}>{item.nome}</Text>

            <Text style={styles.category}>
              {item.categoria}
            </Text>

            <View style={styles.rating}>
              <Ionicons
                name="star"
                size={15}
                color="#F4B400"
              />

              <Text style={styles.ratingValue}>
                {Number(item.nota_media || 0).toFixed(1)}
              </Text>

              <Text style={styles.ratingCount}>
                ({item.total_avaliacoes || 0} avaliações)
              </Text>
            </View>
          </View>
        </View>

        <Text style={styles.description}>
          {item.descricao || 'Sem descrição disponível.'}
        </Text>

        <View style={styles.location}>
          <Ionicons
            name="location-outline"
            size={17}
            color={BLUE}
          />

          <Text style={styles.locationText}>
            {item.cidade || 'Cidade não informada'}
            {item.estado ? ` - ${item.estado}` : ''}
          </Text>
        </View>

        <View style={styles.buttons}>
          <Pressable
            onPress={() => verPerfil(item)}
            style={styles.profileButton}
          >
            <Text style={styles.profileButtonText}>
              Ver perfil
            </Text>
          </Pressable>

          <Pressable
            onPress={() => solicitarServico(item)}
            style={styles.requestButton}
          >
            <Text style={styles.requestButtonText}>
              Solicitar serviço
            </Text>
          </Pressable>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>
          Explorar profissionais
        </Text>

        <Text style={styles.subtitle}>
          {categoria
            ? `Categoria: ${categoria}`
            : 'Encontre profissionais disponíveis'}
        </Text>
      </View>

      {loading ? (
        <ActivityIndicator
          size="large"
          color={BLUE}
          style={styles.loading}
        />
      ) : erro ? (
        <Text style={styles.error}>{erro}</Text>
      ) : (
        <FlatList
          data={profissionais}
          keyExtractor={(item) => item.id}
          renderItem={renderProfissional}
          contentContainerStyle={styles.list}
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <Ionicons
                name="people-outline"
                size={38}
                color="#9AA8B5"
              />

              <Text style={styles.emptyTitle}>
                Nenhum profissional encontrado
              </Text>

              <Text style={styles.emptyText}>
                Ainda não temos profissionais cadastrados
                nesta categoria.
              </Text>
            </View>
          }
        />
      )}
    </View>
  );
}
