import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { colors } from "../theme/colors";
import { GoldButton, GoldInput } from "../components/UI";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { Modal, FlatList } from 'react-native';
import * as Localization from 'expo-localization';

const { height } = Dimensions.get("window");
const COUNTRIES = [
  { name: "Kenya", code: "254", sname:"KE",flag: "🇰🇪" },
  { name: "United States", code: "1", sname:"US",flag: "🇺🇸" },
  { name: "United Kingdom", code: "44", sname:"GB",flag: "🇬🇧" },
];
export default function SignupScreen({ navigation }) {
  const [fullName, setFullName] = useState("");
  const [country, setCountry] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [agree, setAgree] = useState(false);
 
  const [isModalVisible, setIsModalVisible] = useState(false);
 const getDeviceCountry = () => {
    // Localization.region returns the ISO code (e.g., "KE", "GB", "US")
    const regionCode = Localization.region; 
    
    const residentCountry = COUNTRIES.find(c => c.short === regionCode);
    //console.log('Device region code:', regionCode, 'Matched country:', residentCountry);
    // Fallback to the first country (Kenya) if device region isn't in our list
    return residentCountry || COUNTRIES[0];
  };
   const [selectedCountry, setSelectedCountry] = useState(getDeviceCountry());
  const handleSelect = (item) => {
  setSelectedCountry(item);
  setIsModalVisible(false);
};

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={["#1A1208", "#0D0B08"]}
        style={StyleSheet.absoluteFill}
      />

      <SafeAreaView style={{ flex: 1 }}>
        {/* Back Button and Title */}
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={styles.backBtn}
          >
            <Ionicons name="arrow-back" size={24} color={colors.gold} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Register</Text>
        </View>

        <ScrollView
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled"
        >
          <Text style={styles.subText}>
            Enter your details below to create your MtaaHub account.
          </Text>

          <View style={styles.form}>
            {/* Full Name */}
            <Text style={styles.label}>Full Name</Text>
            <GoldInput
              placeholder="Eg. Jessica Clarke"
              value={fullName}
              onChangeText={setFullName}
              style={styles.input}
            />

            {/* Country Picker Mock */}
            <Text style={styles.label}>Country</Text>
            <TouchableOpacity
              style={styles.picker}
              onPress={() => 
                /* Open a Modal or ActionSheet to call setSelectedCountry */
                setIsModalVisible(true)
              }
            >
              <View style={styles.countryInner}>
                <Text style={{ fontSize: 18 }}>{selectedCountry.flag}</Text>
                <Text style={styles.pickerTextActive}>
                  {selectedCountry.name}
                </Text>
              </View>
              <Ionicons name="caret-down" size={14} color={colors.gold} />
            </TouchableOpacity>

            {/* Phone Number with Flag */}
            <Text style={styles.label}>Phone Number</Text>
            <View style={styles.phoneContainer}>
              <View style={styles.flagArea}>
                <Text style={{ fontSize: 18 }}>{selectedCountry.flag}</Text>
                <Text style={styles.countryCode}>{selectedCountry.code}</Text>
                <View style={styles.divider} />
              </View>
              <GoldInput
                placeholder="Eg. 712 345 678"
                value={phone}
                onChangeText={setPhone}
                keyboardType="phone-pad"
                // Use containerStyle to make the component fill the rest of the row
                containerStyle={styles.phoneInputContainer}
                // If GoldInput has an internal style prop for the TextInput itself
                style={styles.textInputStyle}
              />
            </View>

            {/* Email */}
            <Text style={styles.label}>Email Address</Text>
            <GoldInput
              placeholder="Eg. jessica@gmail.com"
              value={email}
              onChangeText={setEmail}
              style={styles.input}
            />

            {/* Terms and Conditions */}
            <TouchableOpacity
              style={styles.checkboxRow}
              onPress={() => setAgree(!agree)}
            >
              <View style={[styles.checkbox, agree && styles.checkboxActive]}>
                {agree && <Ionicons name="checkmark" size={12} color="black" />}
              </View>
              <Text style={styles.termsText}>
                I agree to the{" "}
                <Text style={styles.termsLink}>Terms & Conditions</Text>
              </Text>
            </TouchableOpacity>

            <GoldButton
              title="Continue"
              onPress={() => {}}
              disabled={!agree}
              style={[styles.continueBtn, !agree && { opacity: 0.5 }]}
            />
          </View>
        </ScrollView>
         <Modal
  visible={isModalVisible}
  animationType="slide"
  transparent={true}
>
  <View style={styles.modalOverlay}>
    <View style={styles.modalContent}>
      <View style={styles.modalHeader}>
        <Text style={styles.modalTitle}>Select Country</Text>
        <TouchableOpacity onPress={() => setIsModalVisible(false)}>
          <Ionicons name="close" size={24} color={colors.gold} />
        </TouchableOpacity>
      </View>

      <FlatList
        data={COUNTRIES}
        keyExtractor={(item) => item.code}
        renderItem={({ item }) => (
          <TouchableOpacity 
            style={styles.countryItem} 
            onPress={() => handleSelect(item)}
          >
            <View style={styles.countryItemLeft}>
              <Text style={{ fontSize: 22 }}>{item.flag}</Text>
              <Text style={styles.countryItemName}>{item.name}</Text>
            </View>
            <Text style={styles.countryItemCode}>+{item.code}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  </View>
</Modal>
      </SafeAreaView>
      
    </View>
    
  );
 
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0D0B08" },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 15,
    gap: 15,
  },
  headerTitle: { color: colors.gold, fontSize: 24, fontWeight: "700" },
  scroll: { paddingHorizontal: 25, paddingBottom: 40 },
  subText: {
    color: colors.textSecondary,
    fontSize: 15,
    lineHeight: 22,
    marginBottom: 30,
  },

  label: { color: "#FFF", fontSize: 14, fontWeight: "600", marginBottom: 10 },
  input: { marginBottom: 20 },
pickerTextActive: { 
    color: '#FFF', // Changed from #888 to #FFF since it's now "selected"
    fontSize: 15,
    fontWeight: '500' 
  },
  countryInner: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    gap: 10 
  },
  countryCode: { 
    color: '#FFF', 
    fontSize: 14, 
    fontWeight: '700', // Bold for better visibility
    minWidth: 30,      // Prevents layout jump when switching between 2 and 3 digit codes
  },
  verticalDivider: { 
    width: 1, 
    height: 22, 
    backgroundColor: '#333', 
    marginLeft: 8 
  },
  picker: {
    backgroundColor: "#1A1712",
    height: 55,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#2A241A",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 15,
    marginBottom: 20,
  },
  pickerText: { color: "#888", fontSize: 15 },

  phoneContainer: {
    flexDirection: "row",
    backgroundColor: "#1A1712",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#2A241A",
    height: 55,
    marginBottom: 20,
    alignItems: "center",

    overflow: "hidden",
  },
  flagArea: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    gap: 8,
  },
  countryCode: { color: "#FFF", fontSize: 14 },
  divider: { width: 1, height: "60%", backgroundColor: "#333", marginLeft: 5 },
  phoneInput: {
    flex: 1,
    backgroundColor: "transparent",
    borderWidth: 0,
  },

  checkboxRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 10,
    marginBottom: 30,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: colors.gold,
    marginRight: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  checkboxActive: { backgroundColor: colors.gold },
  termsText: { color: colors.textSecondary, fontSize: 14 },
  termsLink: { color: colors.gold, textDecorationLine: "underline" },

  continueBtn: { marginTop: 10 },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.7)', // Dim the background
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#1A1712',
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    height: '60%', // Takes up half the screen
    padding: 20,
    borderTopWidth: 1,
    borderColor: '#2A241A',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    paddingBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#2A241A',
  },
  modalTitle: {
    color: colors.gold,
    fontSize: 18,
    fontWeight: '700',
  },
  countryItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 0.5,
    borderBottomColor: '#2A241A',
  },
  countryItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
  },
  countryItemName: {
    color: '#FFF',
    fontSize: 16,
  },
  countryItemCode: {
    color: colors.gold,
    fontSize: 14,
    fontWeight: '600',
  },
});
