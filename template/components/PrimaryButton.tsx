import React, { Component } from "react";
import { TouchableOpacity, Text, StyleSheet, View } from "react-native";

type PrimaryButtonProps = {
  title: string;
  onPress: () => void;
  backgroundColor?: string;
  textColor?: string;
  icon?: React.ReactNode;
};

export default class PrimaryButton extends Component<PrimaryButtonProps> {
  render() {
    const {
      backgroundColor = "#000000ff",
      textColor = "#fff",
      icon,
    } = this.props;

    return (
      <TouchableOpacity
        style={[styles.button, { backgroundColor }]}
        onPress={this.props.onPress}
      >
        <View style={styles.buttonContent}>
          {icon && <View style={styles.iconContainer}>{icon}</View>}
          <Text style={[styles.buttonText, { color: textColor }]}>
            {this.props.title}
          </Text>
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
  },
});
