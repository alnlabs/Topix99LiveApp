import { StyleSheet, View, SafeAreaView } from 'react-native';
import Typography from '../components/Typography';

const HomeScreen = () => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Typography variant="h2" style={styles.title}>Welcome to Topix99Live</Typography>
        <Typography variant="body" style={styles.subtitle}>Hyperlocal News & Community Updates</Typography>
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
  title: {
    color: '#333',
    marginBottom: 10,
  },
  subtitle: {
    color: '#666',
    textAlign: 'center',
  },
});

export default HomeScreen;
