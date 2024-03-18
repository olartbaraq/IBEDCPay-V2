import {
  ImageBackground,
  PermissionsAndroid,
  Platform,
  Pressable,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  Linking,
  View,
  Image,
  Alert,
  BackHandler,
} from 'react-native';
import React, {FC, useEffect, useState} from 'react';
import Icons from '../utils/Iconsexport';
import CustomStatusBar from '../components/Statusbar';
import {useAppSelector} from '../redux/storehook';
import {userSelector} from '../reduxfeatures/userSlice';
import HomepageHeader from '../components/HomepageHeader';
import {
  CommonActions,
  ParamListBase,
  useNavigation,
} from '@react-navigation/native';
import {StackNavigationProp} from '@react-navigation/stack';
import {hp, windowHeight, windowWidth} from '../utils/globalVariables';
import Swiper from 'react-native-swiper';
import Geolocation from '@react-native-community/geolocation';
import NothingPaid from '../components/NothingPaid';
import {useAppDispatch} from '../redux/storehook';
import {updateUser} from '../reduxfeatures/userSlice';
import usePayments from '../hooks/usePayments';
import {app_secret, app_token, log_out_url} from '@env';
import axios from 'axios';
import {showMessage} from 'react-native-flash-message';

const Homepage: FC = (): JSX.Element => {
  const selectedUser = useAppSelector(userSelector);
  const screenNavigation = useNavigation<StackNavigationProp<ParamListBase>>();
  const dispatch = useAppDispatch();

  const [currentLongitude, setCurrentLongitude] = useState<string>('...');
  const [currentLatitude, setCurrentLatitude] = useState<string>('...');
  const [locationStatus, setLocationStatus] = useState<string>('');
  const [refresh, setRefresh] = useState<boolean>(false);
  const {data, isLoading, isSuccess, refetch} = usePayments();

  let watchID = 0;

  const getOneTimeLocation = () => {
    Geolocation.getCurrentPosition(
      (position: any) => {
        const currentLongitude = JSON.stringify(position.coords.longitude);

        const currentLatitude = JSON.stringify(position.coords.latitude);

        setCurrentLongitude(currentLongitude);

        setCurrentLatitude(currentLatitude);
      },
      (error: any) => {
        setLocationStatus(error.message);
      },
      {
        enableHighAccuracy: false,
        timeout: 30000,
        maximumAge: 1000,
      },
    );
  };

  const subscribeLocation = () => {
    watchID = Geolocation.watchPosition(
      (position: any) => {
        const currentLongitude = JSON.stringify(position.coords.longitude);

        const currentLatitude = JSON.stringify(position.coords.latitude);

        setCurrentLongitude(currentLongitude);

        setCurrentLatitude(currentLatitude);
      },
      (error: any) => {
        setLocationStatus(error.message);
      },
      {
        enableHighAccuracy: false,
        maximumAge: 1000,
      },
    );
  };

  useEffect(() => {
    const requestLocationPermission = async () => {
      if (Platform.OS === 'ios') {
        getOneTimeLocation();
        subscribeLocation();
      } else if (Platform.OS === 'android') {
        try {
          if (Platform.Version <= 29) {
            const granted = await PermissionsAndroid.request(
              PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
              // {
              // title: 'Location Access Required',
              // message: 'This App needs to Access your location',
              // },
            );
            if (granted === PermissionsAndroid.RESULTS.GRANTED) {
              getOneTimeLocation();
              subscribeLocation();
            } else {
              setLocationStatus('Permission Denied');
            }
          } else {
            getOneTimeLocation();
            subscribeLocation();
          }
        } catch (err) {}
      }
    };
    requestLocationPermission();
    return () => {
      Geolocation.clearWatch(watchID);
    };
  }, [refresh]);

  const MenuHandler = () => {
    screenNavigation.navigate('Pay Bills');
  };

  const allTransactionHandler = () => {
    screenNavigation.navigate('Payment History');
  };

  const refreshHandler = async () => {
    setRefresh(true);
    setTimeout(async () => {
      refetch();
      setRefresh(false);
    }, 2000);
  };

  useEffect(() => {
    // Example data for location update
    const newLocation = {
      latitude: currentLatitude,
      longitude: currentLongitude,
    };

    // Dispatch updateUser action with only the location
    dispatch(updateUser({location: newLocation}));
  }, [currentLatitude, currentLongitude]);

  useEffect(() => {
    const backAction = () => {
      if (screenNavigation.isFocused()) {
        Alert.alert(
          'Confirm Logout',
          'Are you sure you want to log out?',
          [
            {
              text: 'Cancel',
              onPress: () => {},
              style: 'cancel',
            },
            {
              text: 'Logout',
              onPress: async () => {
                // Perform the logout action here

                const authorization = selectedUser.token;

                const data = {
                  Authorization: authorization,
                };

                const headers = {
                  Accept: 'application/json',
                  'app-secret': app_secret,
                  'app-token': app_token,
                  Authorization: authorization,
                };

                try {
                  const logoutCustomer = await axios.post(log_out_url, data, {
                    headers: headers,
                  });
                } catch (error: any) {
                  const errorBody = error.response.data;
                  showMessage({
                    message: `${errorBody.message}`,
                    type: 'danger',
                  });
                }

                // Reset the navigation stack and navigate to Homepage
                screenNavigation.dispatch(
                  CommonActions.reset({
                    index: 0,
                    routes: [{name: 'Sign In'}],
                  }),
                );
              },
            },
          ],
          {cancelable: false},
        );
        return true;
      }
      return false;
    };

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction,
    );

    return () => backHandler.remove(); // Clean up the event listener on unmount
  }, [screenNavigation]);

  return (
    <CustomStatusBar>
      <HomepageHeader />

      {/* Customer Details */}
      <View
        className={`w-full ${
          Platform.OS === 'ios' && Platform.Version <= '16.0' ? 'h-36' : 'h-44'
        }`}>
        <ImageBackground
          source={require('../assets/images/Frame.png')}
          className={`w-full ${
            Platform.OS === 'ios' && Platform.Version <= '16.0'
              ? 'h-36'
              : 'h-44'
          } bg-blue`}>
          <View
            className={`w-full px-6 ${
              Platform.OS === 'ios' && Platform.Version <= '16.0'
                ? 'h-36'
                : 'h-44'
            } flex flex-col py-2 ${
              Platform.OS === 'ios' && Platform.Version <= '16.0'
                ? 'space-y-2'
                : 'space-y-4'
            } items-center`}>
            <View className="flex flex-col w-full space-y-1 items-start">
              <Text
                style={{fontFamily: 'Roboto-Regular'}}
                className="text-orange italic">
                Account Name
              </Text>
              <Text
                style={{fontFamily: 'Roboto-Bold'}}
                className="text-white font-bold font-serif">
                {selectedUser.user.name}
              </Text>
            </View>

            <View className="flex flex-col w-full space-y-0 items-start">
              <Text
                style={{fontFamily: 'Roboto-Regular'}}
                className="text-orange italic">
                Email Address
              </Text>
              <Text
                style={{fontFamily: 'Roboto-Bold'}}
                className="text-white font-bold font-serif">
                {selectedUser.user.email}
              </Text>
            </View>

            <View className="flex flex-col w-full space-y-1 items-start">
              <Text
                style={{fontFamily: 'Roboto-Regular'}}
                className="text-orange italic">
                Phone Number
              </Text>
              <Text
                style={{fontFamily: 'Roboto-Bold'}}
                className={`text-white font-bold font-serif`}>
                {selectedUser.user.phone}
              </Text>
            </View>
          </View>
        </ImageBackground>
      </View>

      {/* Quick Action */}
      <View
        className={`bg-slate-100 w-full px-6 py-3 ${
          Platform.OS === 'ios' && Platform.Version <= '16.0' ? 'h-56' : 'h-72'
        } flex flex-col items-center space-y-2`}>
        <Text
          style={{fontFamily: 'Roboto-Regular'}}
          className={`text-blue self-start ${
            Platform.OS === 'ios' && Platform.Version <= '16.0'
              ? 'text-base'
              : 'text-xl'
          }`}>
          Quick Actions
        </Text>
        <View
          className={`${
            Platform.OS === 'ios' && Platform.Version <= '16.0'
              ? 'h-32'
              : 'h-56'
          } w-full flex flex-col space-y-2 items-center`}>
          <Pressable onPress={MenuHandler}>
            <View
              className={`${
                Platform.OS === 'ios' && Platform.Version <= '16.0'
                  ? 'h-12'
                  : 'h-16'
              } w-full flex flex-row items-center px-3 justify-between border border-slate-200 rounded-xl`}>
              <View className="flex flex-row w-32 items-center space-x-4">
                <Icons
                  name={'payments'}
                  size={hp(3)}
                  color={'#034273'}
                  style={''}
                />
                <Text
                  className={`${
                    Platform.OS === 'ios' && Platform.Version <= '16.0'
                      ? 'text-base'
                      : 'text-xl'
                  } text-black`}>
                  Pay Bills
                </Text>
              </View>

              <Icons
                name={'caret-right'}
                size={hp(3)}
                color={'#034273'}
                style={''}
              />
            </View>
          </Pressable>

          <View
            className={`${
              Platform.OS === 'ios' && Platform.Version <= '16.0'
                ? 'h-28'
                : 'h-40'
            } w-full items-center rounded-2xl`}>
            <Swiper
              autoplay={true}
              autoplayTimeout={2.5}
              removeClippedSubviews={false}
              dotStyle={{
                backgroundColor: '#FF9900',
                width: 10,
                height: 10,
                borderRadius: 5,
                marginHorizontal: 0,
              }}
              activeDotStyle={{
                width: 10,
                height: 10,
                borderRadius: 5,
                marginHorizontal: 0,
                backgroundColor: 'white',
              }}>
              <Pressable
                onPress={() => {
                  Linking.openURL('https://www.ibedc.com/easy_metering');
                }}>
                <Image
                  className="h-full w-full rounded-2xl"
                  style={{resizeMode: 'contain'}}
                  source={require('../assets/images/APPads1.png')}
                />
              </Pressable>

              <Pressable
                onPress={() => {
                  Linking.openURL('https://www.ibedc.com/whistleblowing');
                }}>
                <Image
                  className="h-full w-full rounded-2xl"
                  style={{resizeMode: 'contain'}}
                  source={require('../assets/images/APPads2.png')}
                />
              </Pressable>

              <Pressable
                onPress={() => {
                  Linking.openURL('https://www.ibedc.com/health-safety');
                }}>
                <Image
                  className="h-full w-full rounded-2xl"
                  style={{resizeMode: 'contain'}}
                  source={require('../assets/images/APPads3.png')}
                />
              </Pressable>
            </Swiper>
          </View>
        </View>
      </View>

      {/* Payment History */}
      <View
        className={`bg-slate-200 w-full px-6 py-3 ${
          Platform.OS === 'ios' ? 'h-80' : 'h-64'
        } flex flex-col items-center space-y-3`}>
        <ScrollView
          refreshControl={
            <RefreshControl refreshing={refresh} onRefresh={refreshHandler} />
          }>
          {/* Recent Payment Header */}
          <View className="flex flex-row w-full items-center justify-between">
            <Text
              className="text-xl text-black"
              style={{fontFamily: 'Roboto-Regular'}}>
              Recent Payments
            </Text>

            <Pressable
              onPress={allTransactionHandler}
              className="flex flex-row items-center w-32 space-x-3">
              <Text
                style={{fontFamily: 'Roboto-Regular'}}
                className="text-gray underline">
                All Transactions
              </Text>
              <Icons
                name={'arrowright'}
                size={hp(2)}
                color={'#034273'}
                style={''}
              />
            </Pressable>
          </View>
          {/* Main History */}
          <View style={styles.recharge_container}>
            {isLoading && (
              <React.Fragment>
                <Text className="text-blue text-lg self-center">
                  Loading...
                </Text>
              </React.Fragment>
            )}

            {isSuccess && (
              <View>
                {data?.length === 0 ? (
                  <NothingPaid />
                ) : (
                  data?.slice(0, 7)?.map((payment: any) => (
                    <View
                      key={payment.id}
                      className="w-full flex flex-row items-center justify-between">
                      <View className="flex flex-col w-32 items-start space-y-1 my-3">
                        <View style={styles.word_amount}>
                          <Text style={styles.amount_black}>Amount Paid </Text>
                          <Text style={styles.amount_blue}>
                            ₦{new Intl.NumberFormat().format(payment.amount)}
                          </Text>
                        </View>

                        <View className="flex flex-row items-center">
                          {/* <Text>Account No:</Text> */}
                          <Text className="text-gray">
                            {payment?.account_type === 'Prepaid'
                              ? payment?.meter_no
                              : payment?.account_number}
                          </Text>
                        </View>

                        <View>
                          <Text style={styles.date_recharged}>
                            {payment['date_entered'].split('.')[0]}
                          </Text>
                        </View>
                      </View>

                      <View className="w-20 flex flex-row items-start">
                        <Text
                          className={` self-start ${
                            payment.status === 'pending' ? 'text-orange ' : ''
                          } ${
                            payment.status === 'processing' ? 'text-blue' : ''
                          } ${
                            payment.status === 'success' ? 'text-green-600' : ''
                          } ${
                            payment.status === 'started'
                              ? 'text-violet-600 '
                              : ''
                          } ${
                            payment.status === 'failed' ? 'text-red-600' : ''
                          }`}>
                          {payment.status === 'success'
                            ? 'successful'
                            : `${payment?.status}`}
                        </Text>
                      </View>
                    </View>
                  ))
                )}
              </View>
            )}
          </View>
        </ScrollView>
      </View>
    </CustomStatusBar>
  );
};

export default Homepage;

const styles = StyleSheet.create({
  recharge_container: {
    marginVertical: windowHeight * 0.005,
    marginHorizontal: windowWidth * 0.05,
  },

  recharge: {
    flexDirection: 'column',
    alignItems: 'flex-start',
    marginVertical: windowHeight * 0.01,
    marginHorizontal: windowWidth * 0.035,
    justifyContent: 'center',
  },

  word_amount: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    // marginBottom: windowHeight * 0.005,
  },

  amount_black: {
    color: 'black',
    fontFamily: 'Roboto',
  },

  amount_blue: {
    color: '#034273',
  },

  date_recharged: {
    color: '#9DA8B6',
    fontSize: 12,
  },
});
