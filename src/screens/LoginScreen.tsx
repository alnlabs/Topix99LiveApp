import { StyleSheet, View, SafeAreaView, TouchableOpacity, Image } from 'react-native';
import { useAuthStore } from '../store/authStore';
import Typography from '../components/Typography';

const LogoImg = require('../assets/images/logo.png');

const LoginScreen = ({ navigation }: any) => {
  const login = useAuthStore((state) => state.login);

  const handleLogin = (isAdmin = false) => {
    login({ id: '1', name: isAdmin ? 'Admin User' : 'Test User' }, isAdmin);
    // Navigation will automatically switch to Main screen when isAuthenticated becomes true
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Image source={LogoImg} style={styles.logo} resizeMode="contain" />
        <Typography variant="h1" style={styles.title}>Topix99Live</Typography>
        <Typography variant="body" style={styles.subtitle}>Connect with your community</Typography>

        <TouchableOpacity
          style={styles.button}
          onPress={() => handleLogin(false)}
        >
          <Typography variant="button">Login as User</Typography>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, { marginTop: 10, backgroundColor: '#333' }]}
          onPress={() => handleLogin(true)}
        >
          <Typography variant="button">Login as Admin</Typography>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.guestButton}
          onPress={() => navigation.goBack()}
        >
          <Typography variant="body" style={styles.guestButtonText}>Continue as Guest</Typography>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  logo: {
    width: 150,
    height: 150,
    marginBottom: 20,
  },
  title: {
    color: '#007AFF',
    marginBottom: 10,
  },
  subtitle: {
    color: '#666',
    marginBottom: 40,
  },
  button: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 40,
    paddingVertical: 12,
    borderRadius: 8,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
  },
  guestButton: {
    marginTop: 20,
    padding: 10,
  },
  guestButtonText: {
    color: '#007AFF',
    fontWeight: '500',
  },
});

export default LoginScreen;
