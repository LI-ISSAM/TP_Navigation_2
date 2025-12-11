import { useState } from 'react';
import { View, Text, TextInput, Button, Alert } from 'react-native';

export default function AddTaskScreen({ navigation, route }) {
  // State pour le titre de la nouvelle tâche
  const [title, setTitle] = useState("");

  // Lecture sécurisée de la fonction addTask passée par TaskList
  const parentAddTask = route.params?.addTask;

  const handleValidate = () => {
    const trimmed = title.trim();
    if (trimmed === "") {
      Alert.alert("Erreur", "Le titre ne peut pas être vide.");
      return;
    }

    if (typeof parentAddTask === "function") {
      // Appel direct de la fonction du parent pour ajouter la tâche
      parentAddTask(trimmed);
      // Puis on revient à l'écran précédent (TaskList)
      navigation.goBack();
    } else {
      // Si la fonction n'existe pas (pour sécurité), on revient en envoyant param classique
      navigation.navigate("TaskList", { newTask: trimmed });
    }
  };

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 18 }}>Nouvelle tâche :</Text>

      <TextInput
        placeholder="Titre de la tâche"
        value={title}
        onChangeText={setTitle}
        style={{
          borderWidth: 1,
          padding: 10,
          marginTop: 10,
          marginBottom: 20
        }}
      />

      <Button title="Valider" onPress={handleValidate} />
    </View>
  );
}
