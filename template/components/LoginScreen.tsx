import React, { useState } from "react";
import { View, Text, StyleSheet, Alert } from "react-native";
import { useNavigation } from "@react-navigation/native";
import CustomTextInput from "./CustomTextInput";
import PrimaryButton from "./PrimaryButton";
import SocialButton from "./SocialButton";
import HelpText from "./HelpText";
import { Ionicons, FontAwesome } from "@expo/vector-icons";

const LoginScreen = () => {
  const navigation = useNavigation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const predefinedEmail = "user@example.com";
  const predefinedPassword = "Password123!";

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePassword = (password: string) => {
    const passwordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    return passwordRegex.test(password);
  };

  const handleEmailChange = (text: string) => {
    setEmail(text);
    setEmailError("");
  };

  const handlePasswordChange = (text: string) => {
    setPassword(text);
    setPasswordError("");
  };

  const validateForm = () => {
    let isValid = true;

    if (!email) {
      setEmailError("Email é obrigatório");
      isValid = false;
    } else if (!validateEmail(email)) {
      setEmailError("Por favor, insira um email válido");
      isValid = false;
    }

    if (!password) {
      setPasswordError("Senha é obrigatória");
      isValid = false;
    } else if (!validatePassword(password)) {
      setPasswordError("Senha não atende aos requisitos");
      isValid = false;
    }

    return isValid;
  };

  const checkPredefinedCredentials = () => {
    if (email === predefinedEmail && password === predefinedPassword) {
      return true;
    } else {
      Alert.alert(
        "Erro",
        "Email ou senha não correspondem ao exemplo pré-definido"
      );
      return false;
    }
  };

  const handleEmailLogin = () => {
    if (validateForm() && checkPredefinedCredentials()) {
      navigation.navigate("Home" as never);
    }
  };

  const handleFacebookLogin = () => {
    if (validateForm() && checkPredefinedCredentials()) {
      Alert.alert(
        "Login com Facebook",
        "Login com Facebook realizado com sucesso!"
      );
      navigation.navigate("Home" as never);
    }
  };

  const handleGoogleLogin = () => {
    if (validateForm() && checkPredefinedCredentials()) {
      Alert.alert(
        "Login com Google",
        "Login com Google realizado com sucesso!"
      );
      navigation.navigate("Home" as never);
    }
  };

  const handleSignUp = () => {
    Alert.alert("Cadastro", "Cadastrar clicado");
  };

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Login</Text>

        <View style={styles.formContainer}>
          <Text style={styles.label}>E-mail</Text>
          <CustomTextInput
            placeholder="Enter your e-mail"
            value={email}
            onChangeText={handleEmailChange}
            error={emailError}
          />
          <HelpText text="Please enter a valid email e.g. user@example.com" />
          {emailError ? (
            <Text style={styles.errorText}>{emailError}</Text>
          ) : null}

          <Text style={styles.label}>Password</Text>
          <CustomTextInput
            placeholder="Enter your password"
            secureTextEntry={true}
            value={password}
            onChangeText={handlePasswordChange}
            error={passwordError}
          />
          <HelpText
            text="Please enter a valid password.&#10;• Minimum 8 characters&#10;• At least one uppercase letter, one lowercase letter, one number and one special character."
          />
          {passwordError ? (
            <Text style={styles.errorText}>{passwordError}</Text>
          ) : null}

          <PrimaryButton
            title="Login with E-mail"
            onPress={handleEmailLogin}
            icon={<Ionicons name="mail" size={20} color="#fff" />}
          />

          <SocialButton
            title="Login with Facebook"
            backgroundColor="#0075f4"
            icon={<FontAwesome name="facebook" size={20} color="#fff" />}
            onPress={handleFacebookLogin}
          />

          <SocialButton
            title="Login with Google"
            backgroundColor="#FF0000"
            icon={<FontAwesome name="google" size={20} color="#fff" />}
            onPress={handleGoogleLogin}
          />
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Don&apos;t have an account?
            <Text style={styles.linkText} onPress={handleSignUp}>
              {" "}
              Sign up
            </Text>
          </Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f7f7f7ff",
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 50,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 30,
  },
  formContainer: {
    flex: 1,
  },
  label: {
    fontSize: 16,
    fontWeight: "500",
    marginBottom: 8,
    marginTop: 15,
  },
  footer: {
    paddingBottom: 30,
    alignItems: "center",
  },
  footerText: {
    fontSize: 14,
    color: "#666",
  },
  linkText: {
    color: "#007AFF",
    fontWeight: "500",
  },
  errorText: {
    color: "red",
    fontSize: 12,
    marginTop: 4,
    marginBottom: 8,
  },
});

export default LoginScreen;
