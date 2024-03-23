import React, {FC, useState} from 'react';
import {
  View,
  StyleSheet,
  Text,
  Pressable,
  Image,
  TouchableOpacity,
  Modal,
  Platform,
} from 'react-native';
import {hp, windowHeight, windowWidth} from '../utils/globalVariables';
import {ParamListBase, useNavigation} from '@react-navigation/native';
import HomepageHeader from '../components/HomepageHeader';
import Icons from '../utils/Iconsexport';
import CustomStatusBar from '../components/Statusbar';
import {StackNavigationProp} from '@react-navigation/stack';
import useDelete from '../hooks/useDeleteAccount';

const DeleteAccount: FC = (): JSX.Element => {
  const navigation = useNavigation<StackNavigationProp<ParamListBase>>();
  const {mutate} = useDelete();

  const [modalVisible, setModalVisible] = useState(false);

  const deleteAccountHandler = () => {
    setModalVisible(prevValue => !prevValue);
  };

  const confirmDeleteAccount = () => {
    mutate();
    setTimeout(() => {
      navigation.navigate('Sign In');
    }, 100);
  };

  return (
    <CustomStatusBar>
      <HomepageHeader />
      {/* Back function */}
      <View className="w-full px-6 py-6 flex flex-col items-center space-y-2">
        <Pressable
          onPress={() => navigation.goBack()}
          className="flex flex-row space-x-2 items-center self-start">
          <Icons name={'arrowleft'} size={hp(2)} color={'#034273'} style={''} />
          <Text className="text-black font-medium">Delete Account</Text>
        </Pressable>
      </View>

      <View style={styles.deleteAccount}>
        <Image
          style={styles.image}
          source={require('../assets/images/Delete.png')}
        />

        <View style={styles.allText}>
          <Text style={styles.bold_text}>Deactivate Account</Text>

          <View>
            <Text style={styles.light_text}>
              Are you sure you want to deactivate / delete your account?
            </Text>
            <Text style={styles.light_text}>This acton cannot be undone.</Text>
          </View>
        </View>

        <TouchableOpacity onPress={deleteAccountHandler} style={styles.button}>
          <Text style={styles.button_text}>Deactivate Account</Text>
        </TouchableOpacity>

        <Modal animationType="slide" transparent={true} visible={modalVisible}>
          <View>
            <View style={styles.modalView}>
              <Text style={styles.modalText}>Confirm Account Deletion</Text>
              <Text style={styles.light_text}>
                By deleting your account you loose all
              </Text>
              <Text style={styles.light_text}>
                your IBEDCPay Data and information
              </Text>
              <Pressable
                style={styles.deleteaccount}
                onPress={confirmDeleteAccount}>
                <Text style={styles.textStyle}>Yes, Delete My Account</Text>
              </Pressable>
              <Pressable
                style={styles.buttonClose}
                onPress={() => setModalVisible(!modalVisible)}>
                <Text style={styles.textStyle2}>Close</Text>
              </Pressable>
            </View>
          </View>
        </Modal>
      </View>
    </CustomStatusBar>
  );
};

const styles = StyleSheet.create({
  deleteAccount: {
    marginTop: windowHeight * 0.01,
  },

  image: {
    alignSelf: 'center',
    marginBottom: windowHeight * 0.01,
  },

  allText: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'flex-start',
    alignItems: 'center',
  },

  bold_text: {
    color: '#8492a6',
    fontFamily: 'Roboto',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: windowHeight * 0.02,
  },

  light_text: {
    color: '#8492a6',
    fontFamily: 'Roboto',
    fontSize: 13,
    fontWeight: '500',
    alignSelf: 'center',
  },

  button: {
    marginTop: windowHeight * 0.1,
    backgroundColor: '#034273',
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 17,
    width: windowWidth * 0.85,
    height:
      Platform.OS === 'ios' && Platform.Version > '16.0'
        ? windowHeight * 0.06
        : Platform.OS === 'android' && Platform.Version > 29
        ? windowHeight * 0.07
        : windowHeight * 0.08,
    borderRadius: 20,
  },

  button_text: {
    color: '#fff',
    fontFamily: 'Roboto',
    fontSize: 16,
    fontWeight: '700',
  },

  textStyle: {
    color: '#fff',
    fontFamily: 'Roboto',
    fontSize: 16,
    fontWeight: '700',
  },

  textStyle2: {
    color: '#000',
    fontFamily: 'Roboto',
    fontSize: 16,
    fontWeight: '700',
  },

  modalView: {
    marginTop: windowHeight * 0.3,
    backgroundColor: 'white',
    height: windowHeight * 0.4,
    borderRadius: 20,
    paddingVertical: 30,
    flexDirection: 'column',
    justifyContent: 'flex-start',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },

  buttonClose: {
    marginTop: windowHeight * 0.03,
    backgroundColor: '#8492a6',
    alignSelf: 'center',
    alignItems: 'center',
    paddingVertical: 17,
    width: windowWidth * 0.85,
    height:
      Platform.OS === 'ios' && Platform.Version > '16.0'
        ? windowHeight * 0.06
        : Platform.OS === 'android' && Platform.Version > 29
        ? windowHeight * 0.07
        : windowHeight * 0.08,
    borderRadius: 20,
  },

  deleteaccount: {
    marginTop: windowHeight * 0.03,
    backgroundColor: '#FB6A0F',
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    //paddingVertical: 17,
    width: windowWidth * 0.85,
    height:
      Platform.OS === 'ios' && Platform.Version > '16.0'
        ? windowHeight * 0.06
        : Platform.OS === 'android' && Platform.Version > 29
        ? windowHeight * 0.07
        : windowHeight * 0.08,
    borderRadius: 20,
  },

  modalText: {
    color: '#000',
    fontFamily: 'Roboto',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: windowHeight * 0.02,
    alignSelf: 'center',
  },
});

export default DeleteAccount;
