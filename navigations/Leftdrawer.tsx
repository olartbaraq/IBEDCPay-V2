import React, {FC} from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {createDrawerNavigator} from '@react-navigation/drawer';
import CustomDrawerContent from '../components/CustomDrawerContent';
import {Homepage, Ordersummary, Profile} from '../screens';

const Drawer = createDrawerNavigator();

const Leftdrawer: FC = (): JSX.Element => {
  return (
    <Drawer.Navigator
      initialRouteName="Home"
      drawerContent={props => <CustomDrawerContent {...props} />}
      screenOptions={() => ({
        headerShown: false,
        drawerStyle: {
          backgroundColor: '#ffffff',
          width: wp(60),
        },
        drawerType: 'front',
      })}>
      <Drawer.Screen name="Home">
        {props => <Homepage {...props} />}
      </Drawer.Screen>
      <Drawer.Screen name="Profile">
        {props => <Profile {...props} />}
      </Drawer.Screen>
    </Drawer.Navigator>
  );
};

export default Leftdrawer;
