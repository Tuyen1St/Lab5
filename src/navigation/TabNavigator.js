import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Text, View } from "react-native";
import HomeScreen from "../screens/HomeScreen";

function Placeholder() {
    return (
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
            <Text>Coming soon...</Text>
        </View>
    );
}

const Tab = createBottomTabNavigator();

export default function TabNavigator() {
    return (
        <Tab.Navigator
            screenOptions={{
                headerShown: false,
                tabBarActiveTintColor: "#ff4d79",
                tabBarInactiveTintColor: "#aaa",
                tabBarStyle: {
                    height: 70,
                    paddingBottom: 10,
                    paddingTop: 10,
                    backgroundColor: "white",
                    borderTopWidth: 1,
                    borderTopColor: "#eee",
                }
            }}
        >
            <Tab.Screen
                name="HomeTab"
                component={HomeScreen}
                options={{ title: "Home" }}
            />

            <Tab.Screen
                name="ServiceTab"
                component={Placeholder}
                options={{ title: "Service" }}
            />

            <Tab.Screen
                name="ProfileTab"
                component={Placeholder}
                options={{ title: "Profile" }}
            />
        </Tab.Navigator>
    );
}
