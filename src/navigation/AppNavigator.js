import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

import Add from "../screens/AddServiceScreen";
import Edit from "../screens/EditServiceScreen";
import Login from "../screens/LoginScreen";
import Detail from "../screens/ServiceDetailScreen";
import TabNav from "./TabNavigator";

const Stack = createStackNavigator();

export default function AppNavigator() {
    return (
        <NavigationContainer>
            <Stack.Navigator screenOptions={{ headerShown: false }}>
                <Stack.Screen name="Login" component={Login} />
                <Stack.Screen name="Tab" component={TabNav} />
                <Stack.Screen name="AddService" component={Add} />
                <Stack.Screen name="Detail" component={Detail} />
                <Stack.Screen name="EditService" component={Edit} />
            </Stack.Navigator>
        </NavigationContainer>
    );
}
