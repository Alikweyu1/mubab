import React, { useState,useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors } from '../theme/colors';
import { GoldButton, GoldInput, OutlineButton, GoldDivider } from '../components/UI';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AntDesign } from '@expo/vector-icons';
import * as WebBrowser from 'expo-web-browser';
import * as Google from 'expo-auth-session/providers/google';
import * as AppleAuthentication from 'expo-apple-authentication';


const { height } = Dimensions.get('window');
WebBrowser.maybeCompleteAuthSession();
export default function LoginScreen({ navigation }) {

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
const [request, response, promptAsync] = Google.useAuthRequest({
  androidClientId: 'YOUR_ANDROID_CLIENT_ID.apps.googleusercontent.com',
  iosClientId: 'YOUR_IOS_CLIENT_ID.apps.googleusercontent.com',
  webClientId: 'YOUR_WEB_CLIENT_ID.apps.googleusercontent.com',
});
useEffect(() => {
    if (response?.type === 'success') {
      const { authentication } = response;
      // Handle successful authentication
      console.log('Google authentication successful:', authentication);
      handleGoogleLogin(authentication.accessToken);
    }
  }, [response]);
  const handleAppleLogin = async() => {
    try {
      const credential = await AppleAuthentication.signInAsync({
        requestedScopes: [
          AppleAuthentication.AppleAuthenticationScope.FULL_NAME,
          AppleAuthentication.AppleAuthenticationScope.EMAIL,
        ],
      });
      console.log('Apple credential:', credential);
      // Handle successful authentication with Apple
    } catch (error) {
      if (error.code === 'ERR_CANCELED') {
        //console.log('User canceled Apple sign-in');
      } else {
        //console.error('Error during Apple sign-in:', error);
      }
    }
  };
  const handleGoogleLogin = async(token) => {
    try{
     const res = await fetch('https://www.googleapis.com/userinfo/v2/me', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const userInfo = await res.json();
      console.log('Google user info:', userInfo);
      navigation.replace('MainTabs',{userEmail:userInfo.email});

      // Proceed with your app's login flow using the retrieved user info
    } catch (error) {
      console.error('Error occurred while trying to log in with Google:', error);
    }
  };
  return (
    <View style={styles.container}>
      {/* Background */}
      <LinearGradient colors={['#1A1208', '#0D0B08', '#0D0B08']} style={StyleSheet.absoluteFill} />
      {/* Gold sparkle top */}
      <LinearGradient
        colors={['rgba(201,168,76,0.3)', 'rgba(201,168,76,0.1)', 'transparent']}
        style={styles.sparkle}
      />
      {/* Sparkle dots */}
      {SPARKS.map((s, i) => (
        <View key={i} style={[styles.spark, { left: s.x, top: s.y, width: s.size, height: s.size, opacity: s.op }]} />
      ))}

      <SafeAreaView style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
          {/* Logo */}
          <View style={styles.logoArea}>
            <Text style={styles.logoTitle}>MtaaConnect</Text>
            <View style={styles.logoDivider} />
            <Text style={styles.logoSub}>Connecting Kenyans Abroad</Text>
          </View>

          {/* Form card */}
          <View style={styles.card}>
            <GoldInput
              placeholder="Email"
              value={email}
              onChangeText={setEmail}
              style={styles.input}
            />
            <GoldInput
              placeholder="Password"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              style={styles.input}
            />

            <GoldButton
              title="Log In"
              onPress={() => navigation.replace('MainTabs')}
              style={styles.loginBtn}
            />

            <GoldDivider text="or continue with" />

            <OutlineButton
              title="Continue with Google"
              icon={<AntDesign name="google" size={18} color={colors.textPrimary} />}
              onPress={() => promptAsync()}
              disabled={!request}
              style={styles.socialBtn}
            />
            <OutlineButton
              title="Continue with Apple"
              icon={<AntDesign name="apple" size={18} color={colors.textPrimary} />}
              onPress={() => {handleAppleLogin()}}
              style={[styles.socialBtn, { marginTop: 12 }]}
            />

            <View style={styles.signupRow}>
              <Text style={styles.signupText}>Don't have an account? </Text>
              <TouchableOpacity onPress={() => navigation.navigate('Signup')}>
                <Text style={styles.signupLink}>Sign Up</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const SPARKS = Array.from({ length: 40 }, (_, i) => ({
  x: ((i * 167.3) % 95) + '%',
  y: ((i * 73.1) % 55) + '%',
  size: (i % 3) + 1,
  op: 0.15 + (i % 4) * 0.15,
}));

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  sparkle: { position: 'absolute', top: 0, left: 0, right: 0, height: height * 0.45 },
  spark: { position: 'absolute', borderRadius: 10, backgroundColor: colors.gold },
  scroll: { flexGrow: 1, paddingHorizontal: 28, paddingBottom: 40 },
  logoArea: { alignItems: 'center', paddingTop: height * 0.1, paddingBottom: 40, gap: 10 },
  logoTitle: {
    fontSize: 42, fontWeight: '700', fontStyle: 'italic',
    color: colors.gold, letterSpacing: 1,
    textShadowColor: 'rgba(201,168,76,0.4)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 12,
  },
  logoDivider: { width: 100, height: 1.5, backgroundColor: colors.gold, opacity: 0.4 },
  logoSub: { color: colors.textSecondary, fontSize: 15, letterSpacing: 0.3 },
  card: { gap: 0 },
  input: { marginBottom: 14 },
  loginBtn: { marginTop: 6, marginBottom: 4 },
  socialBtn: { marginTop: 0 },
  signupRow: {
    flexDirection: 'row', justifyContent: 'center', alignItems: 'center',
    marginTop: 28, paddingVertical: 8,
  },
  signupText: { color: colors.textSecondary, fontSize: 14 },
  signupLink: {
    color: colors.textPrimary, fontSize: 14, fontWeight: '700',
    textDecorationLine: 'underline', textDecorationColor: colors.gold,
  },
});
