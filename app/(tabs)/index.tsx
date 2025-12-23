import React, { useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';

export default function App() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loggedIn, setLoggedIn] = useState(false);
  const [isSignup, setIsSignup] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');

  const API_BASE = 'http://192.168.0.106:3000';

  const handleLogin = async () => {
    try {
      const response = await fetch(`${API_BASE}/api/v1/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        alert('Login successful! Welcome 🚕');

        await AsyncStorage.setItem('token', data.token);
        await AsyncStorage.setItem('user', JSON.stringify(data.user));
        setLoggedIn(true);
      } else {
        alert(data.error || 'Invalid credentials');
      }
    } catch (e) {
      alert('Network error');
    }
  };

  const handleSignup = async () => {
    try {
      console.log('Sending signup request to:', `${API_BASE}/api/v1/signup`);
  
      const res = await fetch(`${API_BASE}/api/v1/signup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          phone,
          password,
          role: 'rider',
        }),
      });
  
      console.log('Raw response:', res);
  
      const data = await res.json();
      console.log('Parsed JSON response:', data);
  
      if (res.ok) {
        //await AsyncStorage.setItem('token', data.token);
        //await AsyncStorage.setItem('user', JSON.stringify(data.user));
        setLoggedIn(true);
        alert('Signup successful! Welcome 🚕');
      } else {
        alert(data.errors?.join(', ') || data.error || 'Signup failed');
      }
    } catch (e) {
      console.error('Network error:', e);
      alert('Network error. Check API_BASE and Wi-Fi connection.');
    }
  };
  
  const handleLogout = async () => {
    await AsyncStorage.removeItem('token');
    await AsyncStorage.removeItem('user');
    setEmail('');
    setPassword('');
  
    // ✅ go back to login screen
    setLoggedIn(false);
  };

 



  if (loggedIn) {
    return (
      <View style={styles.container}>
        <Text style={styles.hello}>Hello 👋</Text>
        <TouchableOpacity style={styles.button} onPress={handleLogout}>
          <Text style={styles.buttonText}>Logout</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🚕 Clone Uber</Text>
      {isSignup && (
  <>
    <TextInput
      style={styles.input}
      placeholder="Name"
      value={name}
      onChangeText={setName}
    />
    <TextInput
      style={styles.input}
      placeholder="Phone"
      value={phone}
      onChangeText={setPhone}
    />
  </>
)}

      <TextInput
        style={styles.input}
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
      />

      <TextInput
        style={styles.input}
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

<TouchableOpacity
  style={styles.button}
  onPress={isSignup ? handleSignup : handleLogin}
>
  <Text style={styles.buttonText}>
    {isSignup ? 'Sign Up' : 'Login'}
  </Text>
</TouchableOpacity>

     

      <TouchableOpacity onPress={() => setIsSignup(!isSignup)}>
  <Text style={{ marginTop: 15 }}>
    {isSignup
      ? 'Already have an account? Login'
      : "Don't have an account? Sign up"}
  </Text>
</TouchableOpacity>

    </View>
  );
}

// ✅ styles MUST be defined like this
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    marginBottom: 20,
    fontWeight: 'bold',
  },
  input: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
  },
  button: {
    backgroundColor: '#000',
    padding: 14,
    borderRadius: 8,
    width: '100%',
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  hello: {
    fontSize: 32,
    fontWeight: 'bold',
  },
});
