
import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

import { supabase } from '@/lib/supabase';
import { styles } from '@/styles/login.styles';

export default function LoginScreen() {
  const router = useRouter();

  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [loading, setLoading] = useState(false);

  async function entrar() {
    if (!email.trim() || !senha) {
      Alert.alert('Atenção', 'Preencha o e-mail e a senha.');
      return;
    }

    try {
      setLoading(true);

      const { error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password: senha,
      });

      if (error) {
        Alert.alert('Não foi possível entrar', error.message);
        return;
      }

      router.replace('/(tabs)');
    } catch (error) {
      Alert.alert('Erro', 'Ocorreu um erro inesperado ao entrar.');
      console.log('Erro no login:', error);
    } finally {
      setLoading(false);
    }
  }

  async function recuperarSenha() {
    if (!email.trim()) {
      Alert.alert(
        'Recuperar senha',
        'Digite seu e-mail no campo acima para receber o link de recuperação.'
      );
      return;
    }

    try {
      setLoading(true);

      const { error } = await supabase.auth.resetPasswordForEmail(
        email.trim()
      );

      if (error) {
        Alert.alert('Erro', error.message);
        return;
      }

      Alert.alert(
        'E-mail enviado',
        'Se o endereço estiver cadastrado, você receberá as instruções para redefinir sua senha.'
      );
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível solicitar a recuperação.');
      console.log('Erro ao recuperar senha:', error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <KeyboardAvoidingView
      style={styles.keyboard}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.container}>
          <View style={styles.logoContainer}>
            <View style={styles.logoIcon}>
              <Ionicons name="construct" size={38} color="#FFFFFF" />
            </View>

            <Text style={styles.logo}>ChamaPro</Text>

            <Text style={styles.subtitle}>
              Seu problema. O profissional certo.
            </Text>
          </View>

          <View style={styles.form}>
            <Text style={styles.title}>Bem-vindo de volta!</Text>

            <Text style={styles.description}>
              Entre na sua conta para continuar.
            </Text>

            <Text style={styles.label}>E-mail</Text>

            <View style={styles.inputContainer}>
              <Ionicons
                name="mail-outline"
                size={20}
                color="#777777"
              />

              <TextInput
                style={styles.input}
                placeholder="Digite seu e-mail"
                placeholderTextColor="#999999"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                editable={!loading}
              />
            </View>

            <Text style={styles.label}>Senha</Text>

            <View style={styles.inputContainer}>
              <Ionicons
                name="lock-closed-outline"
                size={20}
                color="#777777"
              />

              <TextInput
                style={styles.input}
                placeholder="Digite sua senha"
                placeholderTextColor="#999999"
                value={senha}
                onChangeText={setSenha}
                secureTextEntry={!mostrarSenha}
                autoCapitalize="none"
                editable={!loading}
              />

              <Pressable
                onPress={() => setMostrarSenha(!mostrarSenha)}
                disabled={loading}
              >
                <Ionicons
                  name={mostrarSenha ? 'eye-off-outline' : 'eye-outline'}
                  size={21}
                  color="#777777"
                />
              </Pressable>
            </View>

            <Pressable
              style={styles.forgotButton}
              onPress={recuperarSenha}
              disabled={loading}
            >
              <Text style={styles.forgotText}>Esqueceu sua senha?</Text>
            </Pressable>

            <Pressable
              style={[styles.loginButton, loading && styles.disabledButton]}
              onPress={entrar}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <Text style={styles.loginButtonText}>Entrar</Text>
              )}
            </Pressable>

            <Text style={styles.footerText}>
              Ainda não tem uma conta?
            </Text>

            <Pressable
                onPress={() => router.push('/(auth)/cadastro')}
                disabled={loading}
            >
                <Text style={styles.registerInfo}>
                    Criar uma conta
                </Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
