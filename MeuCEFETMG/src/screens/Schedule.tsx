import { RouteProp, useRoute } from '@react-navigation/native';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

const horarios = [
  { dia: 'Segunda', disciplina: 'Matemática', periodo: '08h às 09h40' },
  { dia: 'Terça', disciplina: 'Física', periodo: '10h às 11h40' },
  { dia: 'Quarta', disciplina: 'Programação', periodo: '13h às 14h40' },
  { dia: 'Quinta', disciplina: 'Química', periodo: '15h às 16h40' },
];

type ScheduleRouteParams = {
  studentName?: string;
};

type ScheduleRouteProp = RouteProp<Record<string, ScheduleRouteParams>, string>;

export default function Schedule() {
  const route = useRoute<ScheduleRouteProp>();
  const studentName = route.params?.studentName;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.headerCard}>
        <Text style={styles.eyebrow}>Horários</Text>
        <Text style={styles.title}>
          {studentName
            ? `Olá, ${studentName}! Aqui estão seus horários:`
            : 'Horários de aula não personalizados.'}
        </Text>
      </View>

      <View style={styles.card}>
        {studentName ? (
          horarios.map((item) => (
            <View key={item.dia} style={styles.scheduleItem}>
              <Text style={styles.day}>{item.dia}</Text>
              <Text style={styles.subject}>{item.disciplina}</Text>
              <Text style={styles.time}>{item.periodo}</Text>
            </View>
          ))
        ) : (
          <Text style={styles.emptyText}>
            Acesse a tela inicial para visualizar um resumo personalizado.
          </Text>
        )}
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
    fontSize: 22,
    fontWeight: '700',
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 18,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 2,
  },
  scheduleItem: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  day: {
    color: '#00579D',
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 4,
  },
  subject: {
    color: '#111827',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 2,
  },
  time: {
    color: '#6b7280',
    fontSize: 14,
  },
  emptyText: {
    color: '#4b5563',
    fontSize: 14,
    lineHeight: 20,
  },
});
