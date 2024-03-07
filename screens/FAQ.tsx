import React, {FC, useState} from 'react';
import Accordion from 'react-native-collapsible/Accordion';
import * as Animatable from 'react-native-animatable';
import {FAQ} from '../types/typings';
import {Button, Pressable, ScrollView, Text, View} from 'react-native';
import CustomStatusBar from '../components/Statusbar';
import HomepageHeader from '../components/HomepageHeader';
import Icons from '../utils/Iconsexport';
import {ParamListBase, useNavigation} from '@react-navigation/native';
import {StackNavigationProp} from '@react-navigation/stack';
import {hp} from '../utils/globalVariables';
import {SECTIONS} from '../utils/globalData';
import AccordionItem from '../components/AccordionItem';

const AccordionView: FC = (): JSX.Element => {
  const navigation = useNavigation<StackNavigationProp<ParamListBase>>();

  return (
    <CustomStatusBar>
      <HomepageHeader />

      {/* Back function */}
      <View className="w-full px-6 py-6 flex flex-col items-center space-y-2">
        <Pressable
          onPress={() => navigation.goBack()}
          className="flex flex-row space-x-2 items-center self-start">
          <Icons name={'arrowleft'} size={hp(2)} color={'#034273'} style={''} />
          <Text className="text-black font-medium">FAQ</Text>
        </Pressable>
      </View>

      <ScrollView contentInsetAdjustmentBehavior="automatic">
        {SECTIONS.map((section, index: number) => (
          <React.Fragment key={index}>
            <AccordionItem title={section.title}>
              <Text className="text-black">{section.content} </Text>
            </AccordionItem>
          </React.Fragment>
        ))}
      </ScrollView>
    </CustomStatusBar>
  );
};

export default AccordionView;
