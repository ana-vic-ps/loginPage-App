import React, { Component } from "react";
import { TouchableOpacity, Text, StyleSheet, View } from "react-native";

type SocialButtonProps = {
  title: string;
  onPress: () => void;
  backgroundColor: string;
  icon: React.ReactNode;
};

export default class SocialButton extends Component<SocialButtonProps> {
  render() {
    return (
      <TouchableOpacity
        style={[styles.button, { backgroundColor: this.props.backgroundColor }]}
        onPress={this.props.onPress}
      >
        <View style={styles.buttonContent}>
          <View style={styles.iconContainer}>{this.props.icon}</View>
          <Text style={styles.buttonText}>{this.props.title}</Text>
        </View>
      </TouchableOpacity>
    );
  }
}

const styles = StyleSheet.create({
  button: {
    borderRadius: 8,
    paddingVertical: 15,
    paddingHorizontal: 20,
    marginVertical: 8,
    alignItems: "center",
  },
  buttonContent: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  iconContainer: {
    marginRight: 8,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#fff",
  },
});
