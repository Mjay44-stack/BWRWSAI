import React, { useState } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  TextInput, 
  TouchableOpacity, 
  SafeAreaView, 
  ScrollView,
  Dimensions,
  Alert
} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { useRouter } from 'expo-router';

export default function LoginScreen() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'login' | 'signup'>('login');
  const [role, setRole] = useState('reader');
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    // These paths must match your folder names in app/ exactly
    if (role === 'admin') {
      router.replace('/admin/dashboard');
    } else if (role === 'bookkeeper') {
      // In your video, this showed an alert. Let's keep that until the file is ready.
      Alert.alert("BWRWSAI", "Bookkeeper dashboard coming soon!");
      // Once ready, change to: router.replace('/bookkeeper/dashboard');
    } else if (role === 'reader') {
      router.replace('/reader/dashboard');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.formCard}>
          <View style={styles.tabBox}>
            <TouchableOpacity 
              style={[styles.tabBtn, activeTab === 'login' && styles.activeTab]} 
              onPress={() => setActiveTab('login')}
            >
              <Text style={[styles.tabText, activeTab === 'login' && styles.activeTabText]}>Login</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={[styles.tabBtn, activeTab === 'signup' && styles.activeTab]} 
              onPress={() => setActiveTab('signup')}
            >
              <Text style={[styles.tabText, activeTab === 'signup' && styles.activeTabText]}>Sign Up</Text>
            </TouchableOpacity>
          </View>

          {activeTab === 'login' ? (
            <View style={styles.authForm}>
              <Text style={styles.h2}>Welcome Back</Text>
              <TextInput 
                style={styles.input} 
                placeholder="Email" 
                placeholderTextColor="#64748b"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
              />
              <TextInput 
                style={styles.input} 
                placeholder="Password" 
                placeholderTextColor="#64748b"
                secureTextEntry 
                value={password}
                onChangeText={setPassword}
              />
              
              <View style={styles.pickerContainer}>
                <Picker
                  selectedValue={role}
                  onValueChange={(itemValue) => setRole(itemValue)}
                  style={styles.picker}
                >
                  <Picker.Item label="Meter Reader" value="reader" />
                  <Picker.Item label="Book Keeper" value="bookkeeper" />
                  <Picker.Item label="Administrator" value="admin" />
                </Picker>
              </View>

              <TouchableOpacity style={styles.submitBtn} onPress={handleLogin}>
                <Text style={styles.submitBtnText}>Enter Dashboard</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <View style={styles.authForm}>
              <Text style={styles.h2}>Create Account</Text>
              <TextInput style={styles.input} placeholder="Full Name" placeholderTextColor="#64748b" />
              <TextInput style={styles.input} placeholder="Email" placeholderTextColor="#64748b" keyboardType="email-address" autoCapitalize="none" />
              <TextInput style={styles.input} placeholder="Create Password" placeholderTextColor="#64748b" secureTextEntry />
              <TextInput style={styles.input} placeholder="Confirm Password" placeholderTextColor="#64748b" secureTextEntry />
              
              <View style={styles.pickerContainer}>
                <Picker
                  selectedValue={role}
                  onValueChange={(itemValue) => setRole(itemValue)}
                  style={styles.picker}
                >
                  <Picker.Item label="Meter Reader" value="reader" />
                  <Picker.Item label="Book Keeper" value="bookkeeper" />
                </Picker>
              </View>

              <TouchableOpacity style={styles.submitBtn} onPress={() => Alert.alert("Success", "Account created successfully!")}>
                <Text style={styles.submitBtnText}>Register</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f1f5f9' },
  scrollContainer: { flexGrow: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  formCard: {
    backgroundColor: 'white',
    padding: 32,
    borderRadius: 12,
    width: '100%',
    maxWidth: 400,
    elevation: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 25,
  },
  tabBox: { flexDirection: 'row', marginBottom: 32, borderBottomWidth: 2, borderBottomColor: '#e2e8f0' },
  tabBtn: { flex: 1, padding: 10, alignItems: 'center' },
  activeTab: { borderBottomWidth: 2, borderBottomColor: '#2563eb' },
  tabText: { fontWeight: '600', color: '#64748b', fontSize: 16 },
  activeTabText: { color: '#2563eb' },
  authForm: { },
  h2: { color: '#1e293b', fontSize: 24, fontWeight: 'bold', textAlign: 'center', marginBottom: 20 },
  input: { padding: 12, borderWidth: 1, borderColor: '#cbd5e1', borderRadius: 6, fontSize: 16, color: '#0f172a', backgroundColor: '#fff', marginBottom: 15 },
  pickerContainer: { borderWidth: 1, borderColor: '#cbd5e1', borderRadius: 6, overflow: 'hidden', backgroundColor: '#fff', marginBottom: 15 },
  picker: { height: 50, width: '100%' },
  submitBtn: { backgroundColor: '#2563eb', padding: 15, borderRadius: 6, alignItems: 'center', marginTop: 10 },
  submitBtnText: { color: 'white', fontWeight: 'bold', fontSize: 16 }
});