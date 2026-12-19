import { useEffect, useState } from 'react';
import { StyleSheet, Text, View, Pressable, FlatList, Alert } from 'react-native';
import { IUsuario, IProducto } from '../types';
import { API_URL } from '../config';

type Props = {
  usuario: IUsuario;
  onLogout: () => Promise<void>;
  onSelectProducto: (id: string) => void;
};

export default function ProductosScreen({ usuario, onLogout, onSelectProducto }: Props) {
  const [productos, setProductos] = useState<IProducto[]>([]);


async function cargarProductos() {
  try {
    const respuesta = await fetch(`${API_URL}/api/productos`);
    const datos = await respuesta.json();
    setProductos(datos);
  } catch (error) {
    Alert.alert('Error', 'No se pudieron cargar los productos');
  }
}

useEffect(() => {
  cargarProductos();
}, []);

return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Hola, {usuario.nombre}</Text>

      <FlatList
        data={productos}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => (
          <Pressable style={styles.card} onPress={() => onSelectProducto(item._id)}>
            <Text style={styles.cardTitulo}>{item.nombre}</Text>
            <Text>{item.marca ?? 'Sin marca'} · {item.unidad}</Text>
          </Pressable>
        )}
      />
  <Pressable style={styles.boton} onPress={onLogout}>
        <Text style={styles.botonTexto}>Salir</Text>
      </Pressable>
    </View>
  );
}


const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', justifyContent: 'center', padding: 24 },
  titulo: { fontSize: 24, fontWeight: 'bold', marginBottom: 24, textAlign: 'center' },
  boton: { backgroundColor: '#2e7d32', padding: 14, borderRadius: 8, alignItems: 'center' },
  botonTexto: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  card: { borderWidth: 1, borderColor: '#ddd', borderRadius: 8, padding: 12, marginBottom: 10 },
  cardTitulo: { fontSize: 16, fontWeight: 'bold' },
});