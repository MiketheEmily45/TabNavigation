import { useNavigation } from '@react-navigation/native';
import { Linking, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

const noticias = [
  {
    title: 'Calendário acadêmico atualizado',
    description: 'Confira as novas datas de avaliações e atividades complementares.',
  },
  {
    title: 'Portal do estudante com novidades',
    description: 'Acesse documentos, formulários e comunicados oficiais em um só lugar.',
  },
  {
    title: 'Atividades extracurriculares abertas',
    description: 'Participe de eventos, oficinas e projetos de extensão da instituição.',
  },
];

export default function Home() {
  const navigation = useNavigation() as {
    navigate: (screen: string, params?: { studentName: string }) => void;
  };

  const abrirSite = () => {
    Linking.openURL('https://www.cefetmg.br/');
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.headerCard}>
        <Text style={styles.eyebrow}>Meu CEFET-MG</Text>
        <Text style={styles.title}>Bem-vindo, estudante!</Text>
        <Text style={styles.subtitle}>
          Acompanhe notícias, horários e serviços acadêmicos de forma prática.
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Acesso rápido</Text>
        <Pressable
          style={styles.primaryButton}
          onPress={() => navigation.navigate('Schedule', { studentName: 'Ana' })}
        >
          <Text style={styles.primaryButtonText}>Ver meus horários</Text>
        </Pressable>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Últimas notícias</Text>
        {noticias.map((item) => (
          <Pressable key={item.title} style={styles.newsCard} onPress={abrirSite}>
            <Text style={styles.newsTitle}>{item.title}</Text>
            <Text style={styles.newsText}>{item.description}</Text>
            <Text style={styles.linkText}>Abrir site do CEFET-MG</Text>
          </Pressable>
        ))}
      </View>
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
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 8,
  },
  subtitle: {
    color: '#e8f3ff',
    fontSize: 15,
    lineHeight: 22,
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
  sectionTitle: {
    color: '#1f2937',
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 12,
  },
  primaryButton: {
    backgroundColor: '#F28C28',
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
  },
  primaryButtonText: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '700',
  },
  newsCard: {
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
  },
  newsTitle: {
    color: '#111827',
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 4,
  },
  newsText: {
    color: '#4b5563',
    fontSize: 13,
    lineHeight: 20,
    marginBottom: 6,
  },
  linkText: {
    color: '#00579D',
    fontWeight: '600',
  },
});
