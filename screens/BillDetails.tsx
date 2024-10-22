import {
  Image,
  ImageBackground,
  PermissionsAndroid,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import React, {FC, useRef} from 'react';
import {
  ParamListBase,
  RouteProp,
  useNavigation,
  useRoute,
} from '@react-navigation/native';
import CustomStatusBar from '../components/Statusbar';
import HomepageHeader from '../components/HomepageHeader';
import {StackNavigationProp} from '@react-navigation/stack';
import Icons from '../utils/Iconsexport';
import {hp, windowHeight, windowWidth, wp} from '../utils/globalVariables';
import {captureRef} from 'react-native-view-shot';
import RNFetchBlob from 'rn-fetch-blob';
import {showMessage} from 'react-native-flash-message';
import {useAppSelector} from '../redux/storehook';
import {userSelector} from '../reduxfeatures/userSlice';

const BillDetails: FC = (): JSX.Element => {
  const selectedUser = useAppSelector(userSelector);
  const navigation = useNavigation<StackNavigationProp<ParamListBase>>();
  const route = useRoute<RouteProp<ParamListBase, 'Bills'>>();
  const {bill} = route.params as any;
  const viewRef = useRef(null);

  const downloadHandler = async () => {
    if (Platform.OS === 'ios') {
      if (viewRef.current) {
        const uri = await captureRef(viewRef, {
          format: 'jpg',
          quality: 1.0,
        });

        const filename = `bill_receipt_${Date.now()}.jpg`;
        let filePath;

        filePath = `${RNFetchBlob.fs.dirs.DocumentDir}/${filename}`;

        await RNFetchBlob.fs.writeFile(filePath, uri, 'uri');
        showMessage({
          message: 'Bill Downloaded Successfully',
          type: 'success',
        });
      } else {
        console.error('View ref is not available.');
      }
    } else if (Platform.OS === 'android') {
      try {
        if (Platform.Version <= 29) {
          const granted = await PermissionsAndroid.request(
            PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
            {
              title: 'IBEDC payment App Permission',
              message:
                'IBEDC payment App needs to access your File Storage ' +
                'so you can download your payment receipts.',
              buttonNeutral: 'Ask Me Later',
              buttonNegative: 'Cancel',
              buttonPositive: 'OK',
            },
          );

          if (granted === PermissionsAndroid.RESULTS.GRANTED) {
            if (viewRef.current) {
              const uri = await captureRef(viewRef, {
                format: 'jpg',
                quality: 1.0,
              });

              const filename = `bill_details_${Date.now()}.jpg`;
              let filePath;

              filePath = `${RNFetchBlob.fs.dirs.DownloadDir}/${filename}`;

              await RNFetchBlob.fs.writeFile(filePath, uri, 'uri');
              showMessage({
                message: 'Bill Downloaded Successfully',
                type: 'success',
              });
            } else {
              console.error('View ref is not available.');
            }
          }
        } else {
          if (viewRef.current) {
            const uri = await captureRef(viewRef, {
              format: 'jpg',
              quality: 1.0,
            });

            const filename = `bill_details_${Date.now()}.jpg`;
            let filePath;

            filePath = `${RNFetchBlob.fs.dirs.DownloadDir}/${filename}`;

            await RNFetchBlob.fs.writeFile(filePath, uri, 'uri');
            showMessage({
              message: 'Bill Downloaded Successfully',
              type: 'success',
            });
          } else {
            console.error('View ref is not available.');
          }
        }
      } catch (error) {
        //console.log(error);
        showMessage({
          message: 'Error Downloading Bill',
          type: 'danger',
        });
      }
    }
  };

  return (
    <CustomStatusBar>
      <HomepageHeader />

      {/* Back function */}
      <View className="w-full p-6 flex flex-col items-center space-y-2">
        <Pressable
          onPress={() => navigation.goBack()}
          className="flex flex-row space-x-2 items-center self-start">
          <Icons name={'arrowleft'} size={hp(2)} color={'#034273'} style={''} />
          <Text className="text-black font-medium">Bill History</Text>
        </Pressable>
      </View>

      <View style={styles.container}>
        <View ref={viewRef} collapsable={false}>
          <ImageBackground
            source={require('../assets/images/ibedcsplash25.png')}
            style={styles.image}>
            <Image
              style={styles.logo}
              source={require('../assets/images/IBEDClogo.png')}
            />
            <Text style={styles.text}>
              Electricity Bill For {bill['BillMonthName']} {bill['BillYear']}
            </Text>
            <View style={styles.receipt_details}>
              <View style={styles.receipt_text}>
                <Text style={styles.header}>Customer Name: </Text>
                <Text style={styles.text}>
                  {bill['CustomerName'].split(' ').slice(0, 2).join(' ')}
                </Text>
              </View>

              <View style={styles.receipt_text}>
                <Text style={styles.header}>Account Number: </Text>
                <Text style={styles.text}>{bill['AccountNo']}</Text>
              </View>

              <View style={styles.receipt_text}>
                <Text style={styles.header}>Address: </Text>
                <Text style={styles.text}>
                  {bill['ServiceAddress1'] !== null
                    ? bill['ServiceAddress1']
                    : ''}
                  {bill['ServiceAddress2'] !== null
                    ? bill['ServiceAddress2']
                    : ''}
                  {bill['ServiceAddress3'] !== null
                    ? bill['ServiceAddress3']
                    : ''}
                </Text>
              </View>

              <View style={styles.receipt_text}>
                <Text style={styles.header}>Payment Due Date: </Text>
                <Text style={styles.text}>{bill['DueDate'].split(' ')[0]}</Text>
              </View>

              <View style={styles.receipt_text}>
                <Text style={styles.header}>Mobile: </Text>
                <Text style={styles.text}>{selectedUser?.user?.phone}</Text>
              </View>

              <View style={styles.receipt_text}>
                <Text style={styles.header}>Account Type: </Text>
                <Text style={styles.text}>{bill['AcctTye']}</Text>
              </View>

              <View style={styles.receipt_text}>
                <Text style={styles.header}>Current Charge: </Text>
                <Text style={styles.text}>
                  ₦
                  {new Intl.NumberFormat().format(
                    Number(bill['CurrentChgTotal']) + Number(bill['VAT']),
                  )}
                </Text>
              </View>

              <View style={styles.receipt_text}>
                <Text style={styles.header}>Rate: </Text>
                <Text style={styles.text}>₦{bill['Rate']}</Text>
              </View>

              <View style={styles.receipt_text}>
                <Text style={styles.header}>Adjustment: </Text>
                <Text style={styles.text}>
                  {bill['Adjustment'] !== '.00'
                    ? '₦' + new Intl.NumberFormat().format(bill['Adjustment'])
                    : '₦0.00'}
                </Text>
              </View>

              <View style={styles.receipt_text}>
                <Text style={styles.header}>Bill Date: </Text>
                <Text style={styles.text}>
                  {bill['Billdate'].split('.')[0]}
                </Text>
              </View>

              <View style={styles.receipt_text}>
                <Text style={styles.header}>Previous Balance: </Text>
                <Text style={styles.text}>
                  ₦{new Intl.NumberFormat().format(bill['PrevBalance'])}
                </Text>
              </View>

              <View style={styles.receipt_text}>
                <Text style={styles.header}>Last Payment: </Text>
                <Text style={styles.text}>
                  {bill['Payment'] !== '.00'
                    ? '₦' + new Intl.NumberFormat().format(bill['Payment'])
                    : '₦0.00'}
                </Text>
              </View>

              <View style={styles.receipt_text}>
                <Text style={styles.header}>Total Due: </Text>
                <Text style={styles.text}>
                  ₦{new Intl.NumberFormat().format(bill['TotalDue'])}
                </Text>
              </View>

              <View style={styles.receipt_text}>
                <Text style={styles.header}>Tariff Code: </Text>
                <Text style={styles.text}>{bill['TariffCode']}</Text>
              </View>

              <View style={styles.receipt_text}>
                <Text style={styles.header}>Business Hub: </Text>
                <Text style={styles.text}>{bill['BUName1']}</Text>
              </View>

              <View className="h-auto w-full flex flex-row items-center space-x-1 justify-center">
                <Icons
                  name={'lock'}
                  size={hp(2)}
                  color={'#FB6A0F'}
                  style={{alignSelf: 'flex-end'}}
                />
                <Text className="text-blue text-xs self-end">Secured by</Text>
                <Image
                  className="w-14 h-6 self-start"
                  source={require('../assets/images/IBEDClogo.png')}
                />
              </View>
            </View>
          </ImageBackground>
        </View>
      </View>
      <Pressable onPress={downloadHandler} style={styles.download}>
        <Text style={styles.button}>Download Bill </Text>
      </Pressable>
    </CustomStatusBar>
  );
};

const styles = StyleSheet.create({
  container: {
    height: windowHeight * 0.7,
    width: windowWidth,
    // marginVertical: windowHeight * 0.1,
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
  },

  logo: {
    height: Platform.OS === 'android' ? hp(6) : hp(7),
    width: Platform.OS === 'android' ? wp(28) : wp(34),
    alignSelf: 'center',
    marginVertical: hp(1),
  },

  image: {
    height: windowHeight * 0.8,
    resizeMode: 'cover',
    alignSelf: 'center',
  },

  text: {
    color: '#034273',
    textAlign: 'center',
    fontFamily: 'Roboto',
  },

  text_address: {
    color: '#034273',
    textAlign: 'center',
    fontFamily: 'Roboto',
    flexShrink: 1,
  },

  receipt_details: {
    flexDirection: 'column',
    justifyContent: 'flex-start',
    height: windowHeight * 0.9,
    marginTop: windowHeight * 0.03,
    paddingLeft: windowWidth * 0.01,
    marginLeft: windowWidth * 0.02,
  },
  receipt_text: {
    flexDirection: 'row',
    width: windowWidth * 0.9,
    justifyContent: 'flex-start',
    marginBottom: windowHeight * 0.015,
  },

  header: {
    fontFamily: 'Roboto',
    color: '#000',
  },

  download: {
    marginTop: Platform.OS === 'android' ? hp(-5) : hp(-15),
    backgroundColor: '#034273',
    height: windowHeight * 0.05,
    width: windowWidth * 0.5,
    alignSelf: 'center',
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
  },

  button: {
    color: '#fff',
    textAlign: 'center',
    fontFamily: 'Roboto',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default BillDetails;
