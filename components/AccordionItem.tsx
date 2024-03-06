import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React, {FC, PropsWithChildren, useState} from 'react';
import Icons from '../utils/Iconsexport';
import {hp} from '../utils/globalVariables';

type AccordionItemPros = PropsWithChildren<{
  title: string;
}>;

const AccordionItem = ({children, title}: AccordionItemPros): JSX.Element => {
  const [expanded, setExpanded] = useState(false);

  function toggleItem() {
    setExpanded(!expanded);
  }

  const body = (
    <View className="w-full px-6 py-3 bg-slate-200 rounded-2xl">
      {children}
    </View>
  );

  return (
    <View className="w-full px-6">
      <TouchableOpacity
        onPress={toggleItem}
        className={`w-full ${
          expanded ? 'bg-orange' : 'bg-blue'
        } px-6 h-12 my-2 items-center flex flex-row justify-between rounded-2xl`}>
        <Text className="text-lg text-white">{title}</Text>
        <Icons
          name={expanded ? 'chevron-up' : 'chevron-down'}
          size={hp(2)}
          color={'white'}
          style={''}
        />
      </TouchableOpacity>
      {expanded && body}
    </View>
  );
};

export default AccordionItem;
