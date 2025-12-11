// Importation du conteneur de navigation
import { NavigationContainer } from '@react-navigation/native';
// Importation du Stack Navigator
import { createStackNavigator } from '@react-navigation/stack';

// Importation des trois écrans
import TaskListScreen from './screens/TaskListScreen';
import AddTaskScreen from './screens/AddTaskScreen';
import TaskDetailsScreen from './screens/TaskDetailsScreen';

// Création du stack
const Stack = createStackNavigator();

export default function App() {
  return (
    // Le NavigationContainer englobe toute l'application
    <NavigationContainer>
      {/* Déclaration des écrans disponibles */}
      <Stack.Navigator>
        <Stack.Screen name="TaskList" component={TaskListScreen} />
        <Stack.Screen name="AddTask" component={AddTaskScreen} />
        <Stack.Screen name="TaskDetails" component={TaskDetailsScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
