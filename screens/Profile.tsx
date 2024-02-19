import {StyleSheet, Text, View} from 'react-native';
import React, {FC} from 'react';
import CustomStatusBar from '../components/Statusbar';
import HomepageHeader from '../components/HomepageHeader';

const Profile: FC = ({navigation}: any): JSX.Element => {
  return (
    <CustomStatusBar>
      <HomepageHeader navigation={navigation} />
      <Text>Profile Page</Text>
    </CustomStatusBar>
  );
};

export default Profile;

const styles = StyleSheet.create({});
