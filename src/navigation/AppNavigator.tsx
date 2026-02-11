import * as React from 'react';
import {
  CardStyleInterpolators,
  createStackNavigator,
  StackNavigationOptions,
} from '@react-navigation/stack';
import {RouteName} from './RouteName';
import Dashboard from '@src/scenes/dashboard';
import NewReservation from '@src/scenes/newReservation';
import Report from '@src/scenes/report';

const Stack = createStackNavigator();

//NOTE: Onboarding Screens //
export const AppNavigator: React.FunctionComponent = () => {
  return (
    <Stack.Navigator screenOptions={StackScreenOptions}>
      <Stack.Screen name={RouteName.Dashboard} component={Dashboard} />
      <Stack.Screen name={RouteName.NewReservation} component={NewReservation} />
      <Stack.Screen name={RouteName.Report} component={Report} />
    </Stack.Navigator>
  );
};

export const StackScreenOptions: StackNavigationOptions = {
  headerShown: false,
  gestureEnabled: false,
  cardStyleInterpolator: CardStyleInterpolators.forHorizontalIOS,
};

export default AppNavigator;
