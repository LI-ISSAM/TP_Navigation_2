import { View, Text } from 'react-native';

export default function TaskDetailsScreen({ route }) {
  // On récupère la tâche envoyée depuis TaskList
  const { task } = route.params;

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 22, fontWeight: 'bold' }}>
        Détails de la tâche
      </Text>

      {/* Affichage simple du titre */}
      <Text style={{ marginTop: 20, fontSize: 18 }}>
        Titre : {task.title}
      </Text>
    </View>
  );
}
