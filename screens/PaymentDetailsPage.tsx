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
import numeral from 'numeral';
import {ScrollView} from 'react-native';
import {useAppSelector} from '../redux/storehook';
import {userSelector} from '../reduxfeatures/userSlice';
import {spaceFour} from '../utils/globalVariables';

const PaymentDetailsPage: FC = (): JSX.Element => {
  const route = useRoute<RouteProp<ParamListBase, 'Receipt'>>();
  const selectedUser = useAppSelector(userSelector);
  const accountType = selectedUser?.accountType;
  const navigation = useNavigation<StackNavigationProp<ParamListBase>>();
  const {payment} = route.params as any;
  // console.log(payment);
  const viewRef = useRef(null);

  const downloadHandler = async () => {
    if (Platform.OS === 'ios') {
      if (viewRef.current) {
        const uri = await captureRef(viewRef, {
          format: 'jpg',
          quality: 1.0,
        });

        const filename = `payment_receipt_${Date.now()}.jpg`;
        let filePath;

        filePath = `${RNFetchBlob.fs.dirs.DocumentDir}/${filename}`;

        await RNFetchBlob.fs.writeFile(filePath, uri, 'uri');
        showMessage({
          message: 'Receipt Downloaded Successfully',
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

              const filename = `payment_details_${Date.now()}.jpg`;
              let filePath;

              filePath = `${RNFetchBlob.fs.dirs.DownloadDir}/${filename}`;

              await RNFetchBlob.fs.writeFile(filePath, uri, 'uri');
              showMessage({
                message: 'Receipt Downloaded Successfully',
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

            const filename = `payment_details_${Date.now()}.jpg`;
            let filePath;

            filePath = `${RNFetchBlob.fs.dirs.DownloadDir}/${filename}`;

            await RNFetchBlob.fs.writeFile(filePath, uri, 'uri');
            showMessage({
              message: 'Receipt Downloaded Successfully',
              type: 'success',
            });
          } else {
            console.error('View ref is not available.');
          }
        }
      } catch (error) {
        //console.log(error);
        showMessage({
          message: 'Error Downloading Receipt',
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
          <Text className="text-black font-medium">Payment History</Text>
        </Pressable>
      </View>

      <View style={styles.container}>
        <ScrollView ref={viewRef} collapsable={false}>
          <ImageBackground
            source={require('../assets/images/ibedcsplash25.png')}
            style={styles.image}>
            <Image
              style={styles.logo}
              source={require('../assets/images/IBEDClogo.png')}
            />
            <Text style={styles.text}>Transaction receipt</Text>

            {accountType === 'Prepaid' ? (
              <View style={styles.receipt_details}>
                <View style={styles.receipt_text}>
                  <Text style={styles.header}>Customer Name: </Text>
                  <Text style={styles.text}>{selectedUser?.user?.name}</Text>
                </View>

                <View style={styles.receipt_text}>
                  <Text style={styles.header}>Customer Email: </Text>
                  <Text style={styles.text}>{selectedUser?.user?.email}</Text>
                </View>

                <View style={styles.receipt_text}>
                  <Text style={styles.header}>Transaction ID: </Text>
                  <Text style={styles.text}>{payment['TransactionNo']}</Text>
                </View>

                <View style={styles.receipt_text}>
                  <Text style={styles.header}>Transaction Ref: </Text>
                  <Text style={styles.text}>{payment['transref']}</Text>
                </View>

                <View style={styles.receipt_text}>
                  <Text style={styles.header}>Phone: </Text>
                  <Text style={styles.text}>{selectedUser?.user?.phone}</Text>
                </View>

                <View style={styles.receipt_text}>
                  <Text style={styles.header}>Address: </Text>
                  <Text style={styles.text}>{payment['Address']}</Text>
                </View>

                <View style={styles.receipt_text}>
                  <Text style={styles.header}>Transaction Date: </Text>
                  <Text style={styles.text}>
                    {payment['TransactionDateTime'].split(' ')[0]}
                  </Text>
                </View>

                <View style={styles.receipt_text}>
                  <Text style={styles.header}>Account Type: </Text>
                  <Text style={styles.text}>Prepaid</Text>
                </View>

                <View style={styles.receipt_text}>
                  <Text style={styles.header}>Meter Number: </Text>
                  <Text style={styles.text}>{payment.MeterNo}</Text>
                </View>

                <View style={styles.receipt_text}>
                  <Text style={styles.header}>Token: </Text>
                  <Text style={styles.text}>{spaceFour(payment.Token)}</Text>
                </View>

                <View style={styles.receipt_text}>
                  <Text style={styles.header}>Units: </Text>
                  <Text style={styles.text}>{payment['Units']}KWh</Text>
                </View>

                <View style={styles.receipt_text}>
                  <Text style={styles.header}>Amount Recharged: </Text>
                  <Text style={styles.text}>
                    ₦{numeral(payment?.Amount).format('0,0.00')}
                  </Text>
                </View>

                <View style={styles.receipt_text}>
                  <Text style={styles.header}>Cost of Units: </Text>
                  <Text style={styles.text}>₦{payment['CostOfUnits']}</Text>
                </View>

                <View style={styles.receipt_text}>
                  <Text style={styles.header}>VAT </Text>
                  <Text style={styles.text}>
                    ₦
                    {parseFloat(payment['VAT']) < 1
                      ? '0' + payment['VAT']
                      : payment['VAT']}
                  </Text>
                </View>

                {/* <View style={styles.receipt_text}>
                  <Text style={styles.header}>Tariff: </Text>
                  <Text style={styles.text}>₦{payment.tariff}/KW</Text>
                </View> */}

                {/* <View style={styles.receipt_text}>
                  <Text style={styles.header}>Band: </Text>
                  <Text style={styles.text}>{payment.serviceBand}</Text>
                </View> */}

                <View style={styles.receipt_text}>
                  <Text style={styles.header}>Business Hub: </Text>
                  <Text style={styles.text}>{payment['BUID']}</Text>
                </View>
                <View style={styles.receipt_text}>
                  <Text style={styles.header}>Status: </Text>
                  <Text style={styles.text}>
                    {payment['TransactionComplete'] === '1'
                      ? 'Success'
                      : 'Failure'}
                  </Text>
                </View>

                <View style={styles.receipt_text}>
                  <Text style={styles.header}>Narration: </Text>
                  <Text style={styles.text}>{payment['Reasons']}</Text>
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
            ) : accountType === 'Postpaid' ? (
              <View style={styles.receipt_details}>
                <View style={styles.receipt_text}>
                  <Text style={styles.header}>Customer Name: </Text>
                  <Text style={styles.text}>{selectedUser?.user?.name}</Text>
                </View>

                <View style={styles.receipt_text}>
                  <Text style={styles.header}>Customer Email: </Text>
                  <Text style={styles.text}>{selectedUser?.user?.email}</Text>
                </View>

                <View style={styles.receipt_text}>
                  <Text style={styles.header}>Phone: </Text>
                  <Text style={styles.text}>{selectedUser?.user?.phone}</Text>
                </View>

                <View style={styles.receipt_text}>
                  <Text style={styles.header}>Address: </Text>
                  <Text style={styles.text}>{payment['Address']}</Text>
                </View>

                <View style={styles.receipt_text}>
                  <Text style={styles.header}>Transaction ID: </Text>
                  <Text style={styles.text}>
                    {payment['PaymentID'].split('-').slice(0, 4).join('-')}...
                  </Text>
                </View>

                <View style={styles.receipt_text}>
                  <Text style={styles.header}>Transaction Ref: </Text>
                  <Text style={styles.text}>
                    {payment['PaymentTransactionId']
                      .split('-')
                      .slice(0, 4)
                      .join('-')}
                    ...
                  </Text>
                </View>

                <View style={styles.receipt_text}>
                  <Text style={styles.header}>Transaction Date: </Text>
                  <Text style={styles.text}>
                    {payment['PayDate'].split(' ')[0]}
                  </Text>
                </View>

                <View style={styles.receipt_text}>
                  <Text style={styles.header}>Account Number: </Text>
                  <Text style={styles.text}>{payment['AccountNo']}</Text>
                </View>

                <View style={styles.receipt_text}>
                  <Text style={styles.header}>Account Type: </Text>
                  <Text style={styles.text}>Postpaid</Text>
                </View>

                <View style={styles.receipt_text}>
                  <Text style={styles.header}>Receipt Number: </Text>
                  <Text style={styles.text}>{payment['receiptnumber']}</Text>
                </View>

                <View style={styles.receipt_text}>
                  <Text style={styles.header}>Amount Paid: </Text>
                  <Text style={styles.text}>
                    ₦{new Intl.NumberFormat().format(payment['Payments'])}
                  </Text>
                </View>

                <View style={styles.receipt_text}>
                  <Text style={styles.header}>Bill ID: </Text>
                  <Text style={styles.text}>
                    {payment['BillID'].split('-').slice(0, 4).join('-')}...
                  </Text>
                </View>

                <View style={styles.receipt_text}>
                  <Text style={styles.header}>Paid For: </Text>
                  <Text style={styles.text}>
                    {payment['PaymentSource'] === '101' ? 'Bill Payment' : ' '}
                  </Text>
                </View>

                <View style={styles.receipt_text}>
                  <Text style={styles.header}>Status: </Text>
                  <Text style={styles.text}>Success</Text>
                </View>

                <View style={styles.receipt_text}>
                  <Text style={styles.header}>Business Hub: </Text>
                  <Text style={styles.text}>{payment['BusinessUnit']}</Text>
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
            ) : (
              <View style={styles.receipt_details}>
                <View style={styles.receipt_text}>
                  <Text style={styles.header}>Customer Name: </Text>
                  <Text style={styles.text}>{payment.customer_name}</Text>
                </View>

                <View style={styles.receipt_text}>
                  <Text style={styles.header}>Customer Email: </Text>
                  <Text style={styles.text}>{payment.email}</Text>
                </View>

                <View style={styles.receipt_text}>
                  <Text style={styles.header}>Transaction ID: </Text>
                  <Text style={styles.text}>{payment['transaction_id']}</Text>
                </View>

                <View style={styles.receipt_text}>
                  <Text style={styles.header}>Phone: </Text>
                  <Text style={styles.text}>{payment['phone']}</Text>
                </View>

                <View style={styles.receipt_text}>
                  <Text style={styles.header}>Address: </Text>
                  <Text style={styles.text}>{payment['Address']}</Text>
                </View>

                <View style={styles.receipt_text}>
                  <Text style={styles.header}>Transaction Date: </Text>
                  <Text style={styles.text}>
                    {payment['date_entered'].split('.')[0]}
                  </Text>
                </View>

                <View style={styles.receipt_text}>
                  <Text style={styles.header}>Account Type: </Text>
                  <Text style={styles.text}>{payment['account_type']}</Text>
                </View>

                <View style={styles.receipt_text}>
                  <Text style={styles.header}>Meter Number: </Text>
                  <Text style={styles.text}>
                    {payment.account_type === 'Prepaid'
                      ? payment['meter_no']
                      : payment.account_number}
                  </Text>
                </View>

                <View style={styles.receipt_text}>
                  <Text style={styles.header}>Token: </Text>
                  <Text style={styles.text}>
                    {payment.account_type === 'Prepaid'
                      ? payment['receiptno']
                      : 'Nil'}
                  </Text>
                </View>

                <View style={styles.receipt_text}>
                  <Text style={styles.header}>Units: </Text>
                  <Text style={styles.text}>{payment['units']}KWh</Text>
                </View>

                <View style={styles.receipt_text}>
                  <Text style={styles.header}>Amount Recharged: </Text>
                  <Text style={styles.text}>
                    ₦{numeral(payment?.amount).format('0,0.00')}
                  </Text>
                </View>

                <View style={styles.receipt_text}>
                  <Text style={styles.header}>Cost of Units: </Text>
                  <Text style={styles.text}>₦{payment['costOfUnits']}</Text>
                </View>

                <View style={styles.receipt_text}>
                  <Text style={styles.header}>VAT </Text>
                  <Text style={styles.text}>
                    ₦
                    {parseFloat(payment['VAT']) < 1
                      ? '0' + payment['VAT']
                      : payment['VAT']}
                  </Text>
                </View>

                <View style={styles.receipt_text}>
                  <Text style={styles.header}>Tariff: </Text>
                  <Text style={styles.text}>₦{payment.tariff}/KW</Text>
                </View>

                <View style={styles.receipt_text}>
                  <Text style={styles.header}>Band: </Text>
                  <Text style={styles.text}>{payment.serviceBand}</Text>
                </View>

                <View style={styles.receipt_text}>
                  <Text style={styles.header}>Business Hub: </Text>
                  <Text style={styles.text}>{payment['udertaking']}</Text>
                </View>
                <View style={styles.receipt_text}>
                  <Text style={styles.header}>Feeder Name: </Text>
                  <Text style={styles.text}>{payment['feederName']}</Text>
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
            )}
          </ImageBackground>
        </ScrollView>
      </View>

      <Pressable onPress={downloadHandler} style={styles.download}>
        <Text style={styles.button}>Download Receipt</Text>
      </Pressable>

      {/* <Text>{payment.amount}</Text>
      <Text>{}</Text> */}
    </CustomStatusBar>
  );
};

const styles = StyleSheet.create({
  container: {
    height: windowHeight * 0.72,
    width: windowWidth,
    marginVertical: windowHeight * 0.03,
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
  },

  logo: {
    height:
      Platform.OS === 'android' && Platform.Version <= 29
        ? hp(5)
        : Platform.OS === 'ios' && Platform.Version <= '13.0'
        ? hp(5)
        : hp(5),
    width:
      Platform.OS === 'android' && Platform.Version <= 29
        ? wp(24)
        : Platform.OS === 'ios' && Platform.Version <= '13.0'
        ? wp(24)
        : wp(24),
    alignSelf: 'center',
    marginVertical: hp(0.5),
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
    fontSize:
      Platform.OS === 'android' && Platform.Version <= 29
        ? hp(1.3)
        : Platform.OS === 'ios' && Platform.Version <= '13.0'
        ? hp(1.3)
        : hp(1.3),
  },

  receipt_details: {
    flexDirection: 'column',
    justifyContent: 'flex-start',
    height: windowHeight * 0.9,
    marginTop: hp(2), //windowHeight * 0.03,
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
    fontSize:
      Platform.OS === 'android' && Platform.Version <= 29
        ? hp(1.3)
        : Platform.OS === 'ios' && Platform.Version <= '13.0'
        ? hp(1.3)
        : hp(1.3),
  },

  download: {
    // marginTop: Platform.OS === 'ios' ? hp(-10) : hp(-5),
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

export default PaymentDetailsPage;
