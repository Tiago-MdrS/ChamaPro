
import { useEffect, useState } from 'react';

import {
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  ActivityIndicator,
  Alert,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';

import { supabase } from '@/lib/supabase';
import { useAuth } from '@/contexts/auth-context';
import useCurrentLocation from '@/hooks/use-current-location';

import { styles } from '@/styles/solicitacao.styles';

type Profissional = {
  id: string;
  nome: string;
  categoria: string;
  cidade: string | null;
  estado: string | null;
};

export default function SolicitacaoScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();

  const { session } = useAuth();
  const { coordinates } = useCurrentLocation();

  const [profissional, setProfissional] = useState<Profissional | null>(null);
  const [descricao, setDescricao] = useState('');
  const [endereco, setEndereco] = useState('');
  const [cidade, setCidade] = useState('');
  const [estado, setEstado] = useState('');

  const [loading, setLoading] = useState(true);
  const [enviando, setEnviando] = useState(false);

  // Buscar profissional
  useEffect(() => {
    async function carregarProfissional() {
      try {
        if (!id) {
          setLoading(false);
          return;
        }

        const { data, error } = await supabase
          .from('profissionais')
          .select('id, nome, categoria, cidade, estado')
          .eq('id', id)
          .eq('ativo', true)
          .maybeSingle();

        if (error) throw error;

        if (!data) {
          Alert.alert(
            'Profissional não encontrado',
            'Não foi possível carregar os dados deste profissional.',
            [{ text: 'Voltar', onPress: () => router.back() }]
          );

          setLoading(false);
          return;
        }

        setProfissional(data);
      } catch (error: any) {
        console.log('Erro ao carregar profissional:', error);

        Alert.alert(
          'Erro',
          error.message || 'Não foi possível carregar o profissional.'
        );
      } finally {
        setLoading(false);
      }
    }

    carregarProfissional();
  }, [id, router]);

  // Enviar solicitação
  async function enviarSolicitacao() {
    if (enviando) return;

    if (!session?.user) {
      Alert.alert(
        'Atenção',
        'Entre na sua conta para solicitar um serviço.'
      );

      router.replace('/(auth)/login');
      return;
    }

    if (!profissional) {
      Alert.alert('Erro', 'Profissional não encontrado.');
      return;
    }

    if (
      !descricao.trim() ||
      !endereco.trim() ||
      !cidade.trim() ||
      !estado.trim()
    ) {
      Alert.alert('Campos obrigatórios', 'Preencha todos os campos.');
      return;
    }

    if (descricao.trim().length < 10) {
      Alert.alert(
        'Descrição muito curta',
        'Explique um pouco melhor o serviço que você precisa.'
      );
      return;
    }

    try {
      setEnviando(true);

      console.log('Enviando solicitação...');
      console.log('Cliente:', session.user.id);
      console.log('Profissional:', profissional.id);

      const { data, error } = await supabase
        .from('solicitacoes')
        .insert({
          cliente_id: session.user.id,
          profissional_id: profissional.id,
          descricao: descricao.trim(),
          endereco: endereco.trim(),
          cidade: cidade.trim(),
          estado: estado.trim().toUpperCase(),
          latitude: coordinates?.latitude ?? null,
          longitude: coordinates?.longitude ?? null,
          status: 'pendente',
        })
        .select('id, cliente_id, profissional_id, status, created_at')
        .single();

      if (error) {
        console.log('ERRO SUPABASE:', error.message);
        console.log('DETALHES:', error.details);
        console.log('CÓDIGO:', error.code);

        Alert.alert(
          'Erro ao salvar pedido',
          `${error.message}\n\nCódigo: ${error.code || 'Não informado'}`
        );

        return;
      }

      console.log('SOLICITAÇÃO GRAVADA:', data);


        Alert.alert(
        'Pedido enviado com sucesso!',
        'Sua solicitação foi encaminhada. Agora você pode acompanhar o andamento do serviço na aba Meus pedidos.',
        [
            {
            text: 'Ver meus pedidos',
            onPress: () => router.replace('/(tabs)/pedidos'),
            },
        ]
        );

    } catch (error: any) {
      console.log('ERRO INESPERADO:', error);

      Alert.alert(
        'Erro',
        error.message || 'Não foi possível enviar sua solicitação.'
      );
    } finally {
      setEnviando(false);
    }
  }

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#1769AA" />
        <Text style={styles.loadingText}>
          Carregando profissional...
        </Text>
      </View>
    );
  }

  if (!profissional) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.errorText}>
          Profissional não encontrado.
        </Text>

        <Pressable onPress={() => router.back()}>
          <Text style={styles.backText}>Voltar</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      <Pressable
        style={styles.backButton}
        onPress={() => router.back()}
      >
        <Ionicons name="arrow-back" size={24} color="#15324F" />
        <Text style={styles.backButtonText}>Voltar</Text>
      </Pressable>

      <Text style={styles.title}>Solicitar serviço</Text>

      <Text style={styles.subtitle}>
        Conte o que você precisa e informe onde será realizado.
      </Text>

      <View style={styles.professionalCard}>
        <View style={styles.professionalIcon}>
          <Ionicons name="person" size={25} color="#FFFFFF" />
        </View>

        <View style={styles.professionalInfo}>
          <Text style={styles.professionalName}>
            {profissional.nome}
          </Text>

          <Text style={styles.professionalCategory}>
            {profissional.categoria}
          </Text>
        </View>
      </View>

      <Text style={styles.label}>Descreva o serviço *</Text>

      <TextInput
        style={[styles.input, styles.textArea]}
        placeholder="Ex.: Preciso consertar uma tomada que parou de funcionar..."
        placeholderTextColor="#999999"
        value={descricao}
        onChangeText={setDescricao}
        multiline
        textAlignVertical="top"
        maxLength={1000}
      />

      <Text style={styles.counter}>
        {descricao.length}/1000
      </Text>

      <Text style={styles.label}>Endereço do atendimento *</Text>

      <TextInput
        style={styles.input}
        placeholder="Rua, número e bairro"
        placeholderTextColor="#999999"
        value={endereco}
        onChangeText={setEndereco}
      />

      <Text style={styles.label}>Cidade *</Text>

      <TextInput
        style={styles.input}
        placeholder="Digite sua cidade"
        placeholderTextColor="#999999"
        value={cidade}
        onChangeText={setCidade}
      />

      <Text style={styles.label}>Estado *</Text>

      <TextInput
        style={styles.input}
        placeholder="Ex.: MA"
        placeholderTextColor="#999999"
        value={estado}
        onChangeText={setEstado}
        autoCapitalize="characters"
        maxLength={2}
      />

      <View style={styles.locationInfo}>
        <Ionicons
          name="location-outline"
          size={19}
          color="#1769AA"
        />

        <Text style={styles.locationText}>
          {coordinates
            ? 'Localização do dispositivo será anexada ao pedido.'
            : 'O pedido será enviado sem coordenadas GPS.'}
        </Text>
      </View>

      <Pressable
        style={[
          styles.submitButton,
          enviando && styles.disabledButton,
        ]}
        onPress={enviarSolicitacao}
        disabled={enviando}
      >
        {enviando ? (
          <ActivityIndicator color="#FFFFFF" />
        ) : (
          <>
            <Ionicons
              name="send-outline"
              size={19}
              color="#FFFFFF"
            />

            <Text style={styles.submitButtonText}>
              Enviar solicitação
            </Text>
          </>
        )}
      </Pressable>

      <Text style={styles.disclaimer}>
        Sua solicitação será enviada ao profissional selecionado.
      </Text>
    </ScrollView>
  );
}
