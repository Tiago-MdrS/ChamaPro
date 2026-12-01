
import { useCallback, useState } from 'react';

import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from 'expo-router';

import { supabase } from '@/lib/supabase';
import { useAuth } from '@/contexts/auth-context';
import { styles } from '@/styles/pedidos.styles';

type Solicitacao = {
  id: string;
  profissional_id: string;
  descricao: string;
  endereco: string;
  cidade: string;
  estado: string;
  status: 'pendente' | 'aceito' | 'concluido' | 'cancelado';
  created_at: string;
};

type Profissional = {
  id: string;
  nome: string;
  categoria: string;
};

type PedidoItem = Solicitacao & {
  profissional: Profissional | null;
};

const statusInfo = {
  pendente: { label: 'Pendente', color: '#D97706' },
  aceito: { label: 'Aceito', color: '#1769AA' },
  concluido: { label: 'Concluído', color: '#15803D' },
  cancelado: { label: 'Cancelado', color: '#DC2626' },
};

export default function PedidosScreen() {
  const { session } = useAuth();

  const [pedidos, setPedidos] = useState<PedidoItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [erro, setErro] = useState('');

  const carregarPedidos = useCallback(async () => {
    const clienteId = session?.user?.id;

    if (!clienteId) {
      setPedidos([]);
      setLoading(false);
      setRefreshing(false);
      return;
    }

    try {
      setErro('');

      const { data, error } = await supabase
        .from('solicitacoes')
        .select(
          'id, profissional_id, descricao, endereco, cidade, estado, status, created_at'
        )
        .eq('cliente_id', clienteId)
        .order('created_at', { ascending: false });

      if (error) throw error;

      const solicitacoes = (data || []) as Solicitacao[];

      if (solicitacoes.length === 0) {
        setPedidos([]);
        return;
      }

      const profissionalIds = [
        ...new Set(solicitacoes.map((item) => item.profissional_id)),
      ];

      const { data: profissionais, error: profissionaisError } =
        await supabase
          .from('profissionais')
          .select('id, nome, categoria')
          .in('id', profissionalIds);

      if (profissionaisError) throw profissionaisError;

      const listaProfissionais = (profissionais || []) as Profissional[];

      const pedidosComProfissionais: PedidoItem[] = solicitacoes.map(
        (pedido) => ({
          ...pedido,
          profissional:
            listaProfissionais.find(
              (profissional) => profissional.id === pedido.profissional_id
            ) || null,
        })
      );

      setPedidos(pedidosComProfissionais);
    } catch (error: any) {
      console.log('Erro ao carregar pedidos:', error);
      setErro(error.message || 'Não foi possível carregar seus pedidos.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [session?.user?.id]);

  useFocusEffect(
    useCallback(() => {
      setLoading(true);
      carregarPedidos();
    }, [carregarPedidos])
  );

  function atualizarPedidos() {
    setRefreshing(true);
    carregarPedidos();
  }

  function formatarData(data: string) {
    return new Date(data).toLocaleString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  }

  function renderPedido({ item }: { item: PedidoItem }) {
    const status = statusInfo[item.status] || statusInfo.pendente;

    return (
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <View style={styles.iconContainer}>
            <Ionicons name="construct-outline" size={24} color="#1769AA" />
          </View>

          <View style={styles.profissionalInfo}>
            <Text style={styles.profissionalNome}>
              {item.profissional?.nome || 'Profissional não encontrado'}
            </Text>

            <Text style={styles.categoria}>
              {item.profissional?.categoria || 'Serviço'}
            </Text>
          </View>

          <View
            style={[
              styles.statusBadge,
              { backgroundColor: `${status.color}18` },
            ]}
          >
            <Text style={[styles.statusText, { color: status.color }]}>
              {status.label}
            </Text>
          </View>
        </View>

        <View style={styles.divider} />

        <Text style={styles.label}>Descrição do serviço</Text>
        <Text style={styles.descricao}>{item.descricao}</Text>

        <View style={styles.infoRow}>
          <Ionicons name="location-outline" size={18} color="#68778A" />
          <Text style={styles.infoText}>
            {item.endereco}, {item.cidade} - {item.estado}
          </Text>
        </View>

        <View style={styles.infoRow}>
          <Ionicons name="calendar-outline" size={18} color="#68778A" />
          <Text style={styles.infoText}>
            {formatarData(item.created_at)}
          </Text>
        </View>
      </View>
    );
  }

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#1769AA" />
        <Text style={styles.loadingText}>Carregando seus pedidos...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Meus pedidos</Text>

      <Text style={styles.subtitle}>
        Acompanhe suas solicitações de serviços.
      </Text>

      {erro ? (
        <View style={styles.emptyContainer}>
          <Ionicons name="alert-circle-outline" size={42} color="#DC2626" />
          <Text style={styles.emptyTitle}>Não foi possível carregar</Text>
          <Text style={styles.emptyDescription}>{erro}</Text>
        </View>
      ) : (
        <FlatList
          data={pedidos}
          keyExtractor={(item) => item.id}
          renderItem={renderPedido}
          contentContainerStyle={
            pedidos.length === 0 ? styles.emptyList : styles.list
          }
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={atualizarPedidos}
              colors={['#1769AA']}
            />
          }
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Ionicons
                name="document-text-outline"
                size={55}
                color="#AAB7C5"
              />

              <Text style={styles.emptyTitle}>
                Nenhum pedido encontrado
              </Text>

              <Text style={styles.emptyDescription}>
                Quando você solicitar um serviço, ele aparecerá aqui.
              </Text>
            </View>
          }
        />
      )}
    </View>
  );
}
