import React from 'react';
import {
  View,
  Modal,
  ActivityIndicator,
  StyleSheet,
  Text,
  Platform,
} from 'react-native';
import CustomStatusBar from './Statusbar';
import {windowHeight} from '../utils/globalVariables';

const LoadingScreen = () => {
  return (
    <CustomStatusBar>
      <Modal transparent={true} animationType="none" visible={true}>
        <View style={styles.modalBackground}>
          <View style={styles.activityIndicatorWrapper}>
            <ActivityIndicator animating={true} size="large" color="#FB6A0F" />
          </View>
        </View>
      </Modal>
    </CustomStatusBar>
  );
};

const styles = StyleSheet.create({
  modalBackground: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    marginTop: Platform.OS === 'ios' ? windowHeight * 0.05 : 0,
  },
  activityIndicatorWrapper: {
    borderRadius: 20,
    padding: 20,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default LoadingScreen;
