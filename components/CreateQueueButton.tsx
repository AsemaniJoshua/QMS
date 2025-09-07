import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { TouchableOpacity, View } from 'react-native';

const CreateQueueButton = ({ onPress }: { onPress: () => void }) => {
  return (
    <TouchableOpacity onPress={onPress} className="items-center justify-center -mt-8 ml-8">
      <View className="w-16 h-16 rounded-full bg-blue-600 items-center justify-center shadow-lg">
        <Ionicons name="add" size={32} color="#FFFFFF" />
      </View>
    </TouchableOpacity>
  );
};

export default CreateQueueButton;