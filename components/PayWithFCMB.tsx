import React, {useRef, useState} from 'react';
import {View, StyleSheet, Button, TouchableOpacity, Text} from 'react-native';
import {WebView} from 'react-native-webview';
import {FCMBProps} from '../types/typings';
import {useAppSelector} from '../redux/storehook';
import {paymentSelector} from '../reduxfeatures/paymentSlice';

const PayWithFCMB = ({isFCMB, accountType}: FCMBProps) => {
  const [webViewLoaded, setWebViewLoaded] = useState(false);
  const paymentToUse = useAppSelector(paymentSelector);

  // Function to handle payment action
  const payFunction = () => {
    // Check if the WebView has finished loading
    if (!webViewLoaded) {
      console.error('WebView is not yet loaded');
      return;
    }

    const payload = {
      merchantCode: '2437355',
      publicKey: 'FERNKEY_PUB_2437355_23744863-1004-4ab7-a9bf-f5cc4f8851d0',
      amount: parseInt(paymentToUse.payload.amount),
      email: paymentToUse.payload.email,
      customerName: paymentToUse.payload.customer_name,
      orderId: paymentToUse.payload.transaction_id,
      paymentOption: {
        card: true,
        payWithBank: true,
        payLater: false,
        USSD: true,
      },
      onSuccess: onSuccess,
      onFailure: onFailure,
    };
    // Injecting JavaScript code to call payment gateway function
    const jsCode = `
      var payload = ${JSON.stringify(payload)};
      window.fernGatewayPlugin.render(payload);
    `;
    // Executing injected JavaScript code
    webViewRef.current?.injectJavaScript(jsCode);
  };

  // Callback function for payment success
  const onSuccess = () => {
    console.log('Payment success');
  };

  // Callback function for payment failure
  const onFailure = () => {
    console.log('Payment failure');
  };

  // Ref for WebView component
  const webViewRef = useRef<WebView>(null);

  return (
    <View style={styles.container}>
      <WebView
        ref={webViewRef}
        source={{
          uri: 'https://paymentgatewayportal.blob.core.windows.net/paymentgatewayscriptprod/main.js',
        }}
        javaScriptEnabled={true}
        domStorageEnabled={true}
        onLoad={() => setWebViewLoaded(true)} // Set webViewLoaded to true when WebView finishes loading
      />
      <TouchableOpacity
        className={`${
          isFCMB ? 'block' : 'hidden'
        } bg-orange h-14 w-full border-none rounded-3xl justify-center items-center my-6`}
        onPress={payFunction}>
        {accountType === 'Postpaid' ? (
          <Text className="text-white text-lg">Pay Bill</Text>
        ) : (
          <Text className="text-white text-lg">Buy Energy</Text>
        )}
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default PayWithFCMB;
