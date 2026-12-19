import { useEffect, useState } from 'react';
import { StyleSheet, Text, View, Pressable, FlatList, ActivityIndicator } from 'react-native';
import { IProductoDetalle } from '../types';
import { API_URL } from '../config';

type Props = {
  productoId: string;
  onVolver: () => void;
};

export default function ProductoDetalleScreen({ productoId, onVolver }: Props) {
  const [detalle, setDetalle] = useState<IProductoDetalle | null>(null);

  useEffect(() => {
    async function cargarDetalle() {
      const respuesta = await fetch(`${API_URL}/api/productos/${productoId}`);
      const datos = await respuesta.json();
      setDetalle(datos);
    }
    cargarDetalle();
  }, [productoId]);

  if (!detalle) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Pressable onPress={onVolver}>
        <Text style={styles.volver}>← Volver</Text>
      </Pressable>

      <Text style={styles.titulo}>{detalle.producto.nombre}</Text>
      <Text style={styles.subtitulo}>{detalle.producto.marca ?? 'Sin marca'} · {detalle.producto.unidad}</Text>

      <FlatList
        data={detalle.precios}
        keyExtractor={(item, index) => item.supermercado._id + index}
        renderItem={({ item, index }) => (
          <View style={[styles.card, index === 0 && styles.cardDestacado]}>
            <Text style={styles.cardTitulo}>{item.supermercado.nombre}</Text>
            <Text>${item.precio.toFixed(2)}</Text>
            {index === 0 && <Text style={styles.cardDestacadoTexto}>Precio más bajo</Text>}
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 24, paddingTop: 60 },
  volver: { color: '#2e7d32', marginBottom: 12, fontSize: 16 },
  titulo: { fontSize: 24, fontWeight: 'bold', marginBottom: 4 },
  subtitulo: { fontSize: 16, color: '#555', marginBottom: 16 },
  card: { borderWidth: 1, borderColor: '#ddd', borderRadius: 8, padding: 12, marginBottom: 10 },
  cardTitulo: { fontSize: 16, fontWeight: 'bold' },
  cardDestacado: { backgroundColor: '#e8f5e9', borderColor: '#2e7d32' },
  cardDestacadoTexto: { color: '#2e7d32', fontWeight: 'bold' },
});