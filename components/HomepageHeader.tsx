import React, {FC} from 'react';
import {
  View,
  StyleSheet,
  Image,
  Text,
  Pressable,
  ImageBackground,
  Alert,
} from 'react-native';
import Icons from '../utils/Iconsexport';
import {wp, hp} from '../utils/globalVariables';
import {app_secret, app_token} from '@env';
import {CommonActions} from '@react-navigation/native';
import {useAppDispatch, useAppSelector} from '../redux/storehook';
import axios from 'axios';
import {userSelector} from '../reduxfeatures/userSlice';
import {ParamListBase, useNavigation} from '@react-navigation/native';
import {StackNavigationProp} from '@react-navigation/stack';

const HomepageHeader: FC = (): JSX.Element => {
  const screenNavigation = useNavigation<StackNavigationProp<ParamListBase>>();

  const selectedUser = useAppSelector(userSelector);

  const LogoutHandler = async () => {
    // const authorization = selectedUser.authorization;
    // const data = {
    //   Authorization: authorization,
    // };
    // const headers = {
    //   Accept: 'application/json',
    //   'app-secret': app_secret,
    //   'app-token': app_token,
    //   Authorization: authorization,
    // };
    // Alert.alert(
    //   'Confirm Logout',
    //   'Are you sure you want to log out?',
    //   [
    //     {
    //       text: 'Cancel',
    //       onPress: () => {},
    //       style: 'cancel',
    //     },
    //     {
    //       text: 'Logout',
    //       onPress: async () => {
    //         // Perform the logout action here
    //         try {
    //           const logoutCustomer = await axios.post(log_out_url, data, {
    //             headers: headers,
    //           });
    //         } catch (error: any) {
    //           navigation.navigate('Error404', {
    //             errorId: '404',
    //             message: error.message,
    //           });
    //         }
    //         // Reset the navigation stack and navigate to Homepage
    //         navigation.dispatch(
    //           CommonActions.reset({
    //             index: 0,
    //             routes: [{name: 'Sign In'}],
    //           }),
    //         );
    //       },
    //     },
    //   ],
    //   {cancelable: false},
    // );
  };

  // const NotificationHandler = () => {
  //     navigation.navigate('Notification');
  // }

  return (
    <View className="w-full h-20">
      <ImageBackground
        source={require('../assets/images/Frame.png')}
        className="w-full h-20 bg-blue">
        <View className="px-6 flex flex-row self-center h-20 items-center justify-between w-full">
          <Pressable
          //onPress={() => navigation.openDrawer()}
          >
            {/* <Icons name={'menu'} size={hp(3)} color={'#fff'} style={''} /> */}
          </Pressable>

          <Image
            source={require('../assets/images/white_logo.png')}
            className="w-24 h-10 self-center"
          />

          <Pressable
            //onPress={LogoutHandler}
            className="relative flex">
            <Icons
              name={'notifications'}
              size={hp(3)}
              color={'#fff'}
              style={''}
            />
            <View className="animate-ping -top-1 left-3 h-3 w-3 rounded-full absolute bg-orange opacity-75"></View>
          </Pressable>
        </View>
      </ImageBackground>
    </View>
  );
};

export default HomepageHeader;
