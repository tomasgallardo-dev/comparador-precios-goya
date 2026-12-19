import { useState, useEffect } from 'react';
import * as SecureStore from 'expo-secure-store';
import LoginScreen from './src/screens/LoginScreen';
import ProductosScreen from './src/screens/ProductosScreen';
import ProductoDetalleScreen from './src/screens/ProductoDetalleScreen';
import { IUsuario } from './src/types';
import { API_URL } from './src/config';

export default function App() {
  const [usuario, setUsuario] = useState<IUsuario | null>(null);
  const [productoSeleccionadoId, setProductoSeleccionadoId] = useState<string | null>(null);

  useEffect(() => {
    async function cargarSesion() {
      const accessToken = await SecureStore.getItemAsync('accessToken');
      if (!accessToken) return;

      try {
        const respuesta = await fetch(`${API_URL}/api/auth/me`, {
          headers: { Authorization: `Bearer ${accessToken}` },
        });
        const datos = await respuesta.json();
        if (respuesta.ok) {
          setUsuario(datos);
        } else {
          await SecureStore.deleteItemAsync('accessToken');
          await SecureStore.deleteItemAsync('refreshToken');
        }
      } catch (error) {
        console.error('Error al cargar la sesión:', error);
      }
    }

    cargarSesion();
  }, []);

  async function handleLogin(usuario: IUsuario, accessToken: string, refreshToken: string) {
    await SecureStore.setItemAsync('accessToken', accessToken);
    await SecureStore.setItemAsync('refreshToken', refreshToken);
    setUsuario(usuario);
  }

  async function handleLogout() {
    await SecureStore.deleteItemAsync('accessToken');
    await SecureStore.deleteItemAsync('refreshToken');
    setUsuario(null);
  }

  if (usuario && productoSeleccionadoId) {
  return (
    <ProductoDetalleScreen
      productoId={productoSeleccionadoId}
      onVolver={() => setProductoSeleccionadoId(null)}
    />
  );
}

if (usuario) {
  return (
    <ProductosScreen
      usuario={usuario}
      onLogout={handleLogout}
      onSelectProducto={(id) => setProductoSeleccionadoId(id)}
    />
  );
}

return <LoginScreen onLogin={handleLogin} />;

}