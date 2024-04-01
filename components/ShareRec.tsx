import React from 'react';
import {Pressable, View} from 'react-native';
import Share from 'react-native-share';
import Icons from '../utils/Iconsexport';
import {hp} from '../utils/globalVariables';
import {ShareProps} from '../types/typings';

const ShareRec = ({token}: ShareProps) => {
  const handleShare = async () => {
    try {
      const shareOptions = {
        title: 'Share Token',
        message: token,
      };

      await Share.open(shareOptions);
    } catch (error) {
      console.log('Error sharing:', error);
    }
  };

  return (
    <View>
      <Pressable onPress={handleShare}>
        <Icons name={'share'} size={hp(3)} color={'#034273'} style={''} />
      </Pressable>
    </View>
  );
};

export default ShareRec;
