import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const perguntas = [
  {
    pergunta: 'Como acessar o SIGAA?',
    resposta: 'Entre no portal institucional e utilize seu login e senha acadêmicos.',
  },
  {
    pergunta: 'Como solicitar declaração de matrícula?',
    resposta: 'A solicitação pode ser feita pelo atendimento acadêmico ou pelo portal do estudante.',
  },
  {
    pergunta: 'Onde consultar minhas notas?',
    resposta: 'As notas ficam disponíveis no SIGAA e no ambiente virtual da sua turma.',
  },
];

export default function Help() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.headerCard}>
        <Text style={styles.eyebrow}>Ajuda</Text>
        <Text style={styles.title}>Perguntas frequentes</Text>
      </View>

      <View style={styles.card}>
        {perguntas.map((item) => (
          <View key={item.pergunta} style={styles.item}>
            <Text style={styles.question}>{item.pergunta}</Text>
            <Text style={styles.answer}>{item.resposta}</Text>
          </View>
        ))}
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={() => Alert.alert('Fale conosco', 'Entre em contato pelo e-mail suporte@cefetmg.br')}
      >
        <Text style={styles.buttonText}>Fale conosco</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f4f7fb',
  },
  content: {
    padding: 20,
    paddingBottom: 32,
  },
  headerCard: {
    backgroundColor: '#00579D',
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
  },
  eyebrow: {
    color: '#dcecff',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    marginBottom: 8,
  },
  title: {
    color: '#ffffff',
    fontSize: 22,
    fontWeight: '700',
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 18,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 2,
  },
  item: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  question: {
    color: '#111827',
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 4,
  },
  answer: {
    color: '#6b7280',
    fontSize: 14,
    lineHeight: 20,
  },
  button: {
    backgroundColor: '#F28C28',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '700',
  },
});