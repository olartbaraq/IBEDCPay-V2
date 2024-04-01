import React, {FC, useEffect, useRef, useState} from 'react';
import {WebView} from 'react-native-webview';
import {useAppSelector} from '../redux/storehook';
import {paymentSelector} from '../reduxfeatures/paymentSlice';
import {publicKey, merchantCode, publicKeyTest} from '@env';
import CustomStatusBar from '../components/Statusbar';
import {ParamListBase, useNavigation} from '@react-navigation/native';
import {StackNavigationProp} from '@react-navigation/stack';
import {showMessage} from 'react-native-flash-message';

const PayWithFCMB: FC = (): JSX.Element => {
  const webViewRef = useRef<WebView>(null);
  // state to handle open and close of webview
  const [show, setShow] = useState<boolean>(false);
  const paymentToUse = useAppSelector(paymentSelector);

  const navigation = useNavigation<StackNavigationProp<ParamListBase>>();

  useEffect(() => {
    // Function to handle payment action
    const handleRenderPlugin = () => {
      setShow(true);
      // Execute renderPlugin function when the page mounts
      // This function will be called from the HTML script

      const script = `
        const completeSuccess = (info) => {
          //alert(JSON.stringify(info), "success");
          window.ReactNativeWebView.postMessage(JSON.stringify(info))
        };
        const completeFailure = (info) => {
          //alert(JSON.stringify(info), "failure");
          window.ReactNativeWebView.postMessage(JSON.stringify(info))
          
        };
        // sample payload
        const payload = {
            amount: "${paymentToUse.payload.amount}",
            email: "${paymentToUse.payload.email}",
            merchantCode: "${merchantCode}",
            publicKey: "${publicKey}",
            orderId: "${paymentToUse.payload.transaction_id}",
            customerName: "${paymentToUse.payload.customer_name}",
            onSuccess: completeSuccess,
            onFailure: completeFailure
        };

        try {
          window.fernGatewayPlugin.render(payload);
        } catch(e) {
          alert(e)
        }
        true;
      `;
      setTimeout(() => {
        webViewRef.current?.injectJavaScript(script);
      }, 5000);
    };

    handleRenderPlugin();
  }, []);

  // sample function to get transactionRef and status from callback url
  const getPaymentStatusAndRef = (
    url: string,
  ): {status: string; transactionRef: string} => {
    const callBackUrl = '';
    const parts = url.split('?');
    if (parts.length < 2) {
      return {status: '', transactionRef: ''};
    }
    const keyValuePairs = parts[1].split('&');
    let status = '';
    let transactionRef = '';
    for (const pair of keyValuePairs) {
      const [key, value] = pair.split('=');
      if (key === 'status') {
        status = value;
      } else if (key === 'transactionRef') {
        transactionRef = value;
      }
    }
    return {status, transactionRef};
  };

  // sample function to check if url is the callback url
  const isCallbackUrl = (searchString: string, fullString: string): boolean => {
    return (
      fullString.startsWith(searchString) &&
      fullString.includes('transactionRef') &&
      fullString.includes('status')
    );
  };

  return (
    <CustomStatusBar className={'flex-1'}>
      {show && (
        <WebView
          ref={webViewRef}
          originWhitelist={['*']}
          source={{
            uri: 'https://paymentgatewaysystem-prod.fcmb-azr-msase.p.azurewebsites.net/',
          }}
          className={'flex-1'}
          domStorageEnabled
          javaScriptEnabled
          startInLoadingState
          scalesPageToFit
          onMessage={e => {
            const data: any = JSON.parse(e.nativeEvent.data);
            console.log(data);
            if (data?.status === 'Failed' || 'NoAction') {
              console.log(
                'failed resp',
                paymentToUse.payload.account_type,
                data?.transactionRef,
              );
              //Perform task for failed event
              setShow(false);
              navigation.navigate('Bottomtab');
            }
            if (data?.status === 'Success') {
              //Perform task for success event
              console.log(
                'success resp',
                paymentToUse.payload.account_type,
                data?.transactionRef,
              );
              setShow(false);
              navigation.navigate('Complete Payment', {
                accountType: paymentToUse.payload.account_type,
                Provider: 'FCMB',
                transactionRef: data?.transactionRef,
              });
            }
          }}
          onNavigationStateChange={navState => {
            // this function tracks url change and gets pay with card callback
            const callbackUrl = 'https://www.pay.ibedc.com';

            // checks if it's callback url and gets transactionRef and status
            if (isCallbackUrl(callbackUrl, navState.url)) {
              console.log(getPaymentStatusAndRef(navState.url), 'URL');
            }
          }}
          allowFileAccess
          onError={e => {
            showMessage({
              message: `${e}`,
              type: 'danger',
            });
          }}
        />
      )}
    </CustomStatusBar>
  );
};

export default PayWithFCMB;
