import React from 'react';
import {
  ActivityIndicator,
  Alert,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  View
} from 'react-native';
import {useAuth} from '@dogapp/shared-core';

export function LoginScreen() {
  const {login, verifyOtp, isHydrating} = useAuth();
  const [mobileNumber, setMobileNumber] = React.useState('');
  const [otp, setOtp] = React.useState('');
  const [isOtpStep, setIsOtpStep] = React.useState(false);

  const handleLogin = React.useCallback(async () => {
    const normalizedMobile = mobileNumber.trim();
    if (!normalizedMobile) {
      Alert.alert('Mobile number required', 'Please enter a mobile number to continue.');
      return;
    }

    await login(normalizedMobile);
    setIsOtpStep(true);
  }, [login, mobileNumber]);

  const handleVerifyOtp = React.useCallback(async () => {
    const isValid = await verifyOtp(otp);
    if (!isValid) {
      Alert.alert('Invalid OTP', 'Use OTP 1234 for this demo login.');
    }
  }, [otp, verifyOtp]);

  if (isHydrating) {
    return (
      <SafeAreaView style={styles.loadingContainer}>
        <ActivityIndicator size="large" />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Text style={styles.title}>Main App Login</Text>
        <Text style={styles.subtitle}>Use any mobile number and OTP 1234.</Text>

        <TextInput
          value={mobileNumber}
          onChangeText={setMobileNumber}
          keyboardType="phone-pad"
          placeholder="Enter mobile number"
          editable={!isOtpStep}
          style={[styles.input, isOtpStep && styles.inputDisabled]}
        />

        {!isOtpStep ? (
          <Pressable style={styles.button} onPress={handleLogin}>
            <Text style={styles.buttonText}>Send OTP</Text>
          </Pressable>
        ) : (
          <>
            <TextInput
              value={otp}
              onChangeText={setOtp}
              keyboardType="number-pad"
              placeholder="Enter OTP"
              style={styles.input}
            />
            <Pressable style={styles.button} onPress={handleVerifyOtp}>
              <Text style={styles.buttonText}>Verify OTP</Text>
            </Pressable>
          </>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {flex: 1, backgroundColor: '#F3F6FF'},
  loadingContainer: {flex: 1, alignItems: 'center', justifyContent: 'center'},
  container: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 20,
    gap: 12
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#141C2E'
  },
  subtitle: {
    marginBottom: 8,
    color: '#455468'
  },
  input: {
    borderWidth: 1,
    borderColor: '#D2D8E2',
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12
  },
  inputDisabled: {
    opacity: 0.65
  },
  button: {
    backgroundColor: '#145A9E',
    borderRadius: 10,
    alignItems: 'center',
    paddingVertical: 12
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: '600'
  }
});
