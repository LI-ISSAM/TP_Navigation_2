import { useState, useEffect } from 'react';
import { View, Text, Button, TouchableOpacity } from 'react-native';

export default function TaskListScreen({ navigation, route }) {
  // State qui stocke toutes les tâches
  const [tasks, setTasks] = useState([]);

  // useEffect pour récupérer une nouvelle tâche envoyée depuis AddTask
  useEffect(() => {
    // Si une nouvelle tâche est envoyée
    if (route.params?.newTask) {
      // On ajoute la nouvelle tâche à la liste existante
      setTasks((prev) => [...prev, { title: route.params.newTask }]);
    }
  }, [route.params?.newTask]);

  return (
    <View style={{ padding: 20 }}>
      {/* Bouton pour aller vers l'écran d'ajout */}
      <Button
        title="Ajouter une tâche"
        onPress={() => navigation.navigate("AddTask")}
      />

      <Text style={{ marginTop: 20, fontSize: 20 }}>Liste des tâches :</Text>

      {/* Affichage de toutes les tâches */}
      {tasks.map((t, index) => (
        <TouchableOpacity
          key={index}
          // Clic = navigation vers détails en envoyant la tâche choisie
          onPress={() => navigation.navigate("TaskDetails", { task: t })}
        >
          <Text style={{ padding: 10, fontSize: 16 }}>
            • {t.title}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}
