import { icons } from "@/constants/icons";
import React from "react";
import { Image, TextInput, View } from "react-native";

interface SearchBarProps {
  placeholder: string;
  onPress?: () => void;
  onChangeText?: (text: string) => void;
  value?: string;
}

const SearchBar = ({
  placeholder,
  onPress,
  onChangeText,
  value,
}: SearchBarProps) => {
  return (
    <View className="flex-row items-center px-4 py-4 bg-dark-200 rounded-full">
      <Image
        source={icons.search}
        className="size-5"
        resizeMode="contain"
        tintColor={"#ab8bff"}
      />
      <TextInput
        placeholder={placeholder}
        className="flex-1 ml-2 text-white"
        onPress={onPress}
        onChangeText={onChangeText}
        value={value}
        placeholderTextColor={"#a8b5db"}
      />
    </View>
  );
};

export default SearchBar;
