import {Home} from '../screens/Home';
import {Welcome} from '../screens/Welcome';
import { createStackNavigator } from '@react-navigation/stack';
const {Navigator, Screen} = createStackNavigator();
export function Navigation() {
  return (
    <Navigator screenOptions={{headerShown: false}}>
        <Screen name="Home" component={Home}/>
        <Screen name="Welcome" component={Welcome}/>
    </Navigator>
  );
}
