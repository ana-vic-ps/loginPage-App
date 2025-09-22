import React from "react";
import { TextInput, StyleSheet } from "react-native";

type CustomTextInputProps = {
  placeholder: string;
  secureTextEntry?: boolean;
  value: string;
  onChangeText: (text: string) => void;
  error?: string;
};

export default function CustomTextInput({
  placeholder,
  secureTextEntry = false,
  value,
  onChangeText,
  error = "",
}: CustomTextInputProps) {
  return (
    <>
      <TextInput
        style={[styles.textInput, error ? styles.errorInput : null]}
        placeholder={placeholder}
        placeholderTextColor="#999"
        secureTextEntry={secureTextEntry}
        value={value}
        onChangeText={onChangeText}
      />
    </>
  );
}

const styles = StyleSheet.create({
  textInput: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    paddingHorizontal: 15,
    paddingVertical: 12,
    fontSize: 16,
    marginBottom: 5,
  },
  errorInput: {
    borderColor: "#ff3b30",
  },
});
