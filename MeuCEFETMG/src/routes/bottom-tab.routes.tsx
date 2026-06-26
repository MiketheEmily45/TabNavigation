import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text } from 'react-native';
import Home from '../screens/Home';
import Schedule from '../screens/Schedule';
import Help from '../screens/Help';

const Tab = createBottomTabNavigator();

export default function BottomTabRoutes() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarShowLabel: false,
        tabBarActiveTintColor: '#ffffff',
        tabBarInactiveTintColor: '#d1d5db',
        tabBarStyle: {
          backgroundColor: '#00579D',
          borderTopWidth: 0,
          height: 64,
          paddingBottom: 6,
          paddingTop: 6,
        },
        tabBarIcon: ({ color }) => {
          let iconName = '🏠';

          if (route.name === 'Schedule') {
            iconName = '📅';
          } else if (route.name === 'Help') {
            iconName = '❓';
          }

          return <Text style={{ fontSize: 28, color }}>{iconName}</Text>;
        },
      })}
    >
      <Tab.Screen name="Home" component={Home} />
      <Tab.Screen name="Schedule" component={Schedule} />
      <Tab.Screen name="Help" component={Help} />
    </Tab.Navigator>
  );
}