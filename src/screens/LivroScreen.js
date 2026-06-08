export default function LivroScreen({ route }) {
  const livro = route?.params?.livro;

  if (!livro) {
    return (
      <View>
        <Text>Livro não encontrado</Text>
      </View>
    );
  }

  return (
    <View>
      <Text>{livro.titulo}</Text>
    </View>
  );
}