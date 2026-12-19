import { useState } from 'react';
import { StyleSheet, Text, View, TextInput, Pressable, Alert } from 'react-native';
import { API_URL } from '../config';
import { IUsuario } from '../types';

type Props = {
  onLogin: (usuario: IUsuario, accessToken: string, refreshToken: string) => Promise<void>;
};

export default function LoginScreen({ onLogin }: Props) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [cargando, setCargando] = useState(false);
    const [mostrarPassword, setMostrarPassword] = useState(false);

  async function handleLogin() {
setCargando(true);
    try {
      const respuesta = await fetch(`${API_URL}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email, password: password }),
      });

      const datos = await respuesta.json();

      if (!respuesta.ok) {
        Alert.alert('Error', datos.error ?? 'No se pudo iniciar sesión');
        return;
      }

      await onLogin(datos.usuario, datos.accessToken, datos.refreshToken);
    } catch (error) {
      Alert.alert('Error', 'No se pudo conectar al servidor');
    } finally {
      setCargando(false);
    }
  }

  return (
    <View style={styles.container}>
        <Text style={styles.titulo}>Comparador de Precios</Text>
        <TextInput
          style={styles.input}
          placeholder="Email"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          keyboardType="email-address"
        />

        <TextInput
          style={styles.input}
          placeholder="Contraseña"
          value={password}
          onChangeText={setPassword}
          secureTextEntry={!mostrarPassword}
        />

          <Pressable onPress={() => setMostrarPassword(!mostrarPassword)}>
            <Text>
              {mostrarPassword ? 'Ocultar' : 'Mostrar'} contraseña
            </Text>
          </Pressable>

        <Pressable style={styles.boton} onPress={handleLogin}>
          <Text style={styles.botonTexto}>Ingresar</Text>
        </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', justifyContent: 'center', padding: 24 },
  titulo: { fontSize: 24, fontWeight: 'bold', marginBottom: 24, textAlign: 'center' },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 12, marginBottom: 12 },
  boton: { backgroundColor: '#2e7d32', padding: 14, borderRadius: 8, alignItems: 'center' },
  botonTexto: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
});