import React, { useState, useRef } from 'react';
import { StyleSheet, View, TextInput, TouchableOpacity, ScrollView, SafeAreaView, Alert } from 'react-native';
import Typography from '../components/Typography';
import { launchImageLibrary } from 'react-native-image-picker';
import GetLocation from 'react-native-get-location';
import { EnrichedTextInput, EnrichedTextInputInstance } from 'react-native-enriched';
import { usePermissionStore } from '../store/permissionStore';
import { RESULTS, openSettings } from 'react-native-permissions';

const CATEGORIES = [
  'Road Issue', 'Water Problem', 'Power Cut', 'Emergency',
  'Lost & Found', 'Events', 'Civic Updates', 'Business Offers'
];

const CreatePostScreen = ({ navigation }: any) => {
  const [title, setTitle] = useState('');
  const [contentHtml, setContentHtml] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [image, setImage] = useState<any>(null);
  const [location, setLocation] = useState<any>(null);
  const enrichedRef = useRef<EnrichedTextInputInstance>(null);
  const { requestPermission } = usePermissionStore();

  const handleImagePicker = async () => {
    const status = await requestPermission('photoLibrary');

    if (status === RESULTS.GRANTED || status === RESULTS.LIMITED) {
      const result = await launchImageLibrary({ mediaType: 'photo', quality: 0.8 });
      if (result.assets && result.assets.length > 0) {
        setImage(result.assets[0]);
      }
    } else if (status === RESULTS.BLOCKED) {
      Alert.alert(
        'Permission Required',
        'Gallery access is needed to upload photos. Please enable it in Settings.',
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Settings', onPress: () => openSettings() }
        ]
      );
    }
  };

  const handleLocationDetect = async () => {
    try {
      const loc = await GetLocation.getCurrentPosition({
        enableHighAccuracy: true,
        timeout: 15000,
      });
      setLocation(loc);
      Alert.alert('Location Detected', `Lat: ${loc.latitude.toFixed(4)}, Lng: ${loc.longitude.toFixed(4)}`);
    } catch {
      Alert.alert('Error', 'Could not detect location. Please check permissions.');
    }
  };

  const handleSubmit = () => {
    if (!title || !contentHtml) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    // Logic to save post will go here
    Alert.alert('Success', 'Post created successfully!', [
      { text: 'OK', onPress: () => navigation.goBack() }
    ]);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Typography variant="h3" style={styles.label}>Category</Typography>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryList}>
          {CATEGORIES.map((cat) => (
            <TouchableOpacity
              key={cat}
              style={[styles.categoryButton, category === cat && styles.activeCategory]}
              onPress={() => setCategory(cat)}
            >
              <Typography
                variant="caption"
                color={category === cat ? '#fff' : '#666'}
                style={category === cat ? { fontWeight: 'bold' } : undefined}
              >
                {cat}
              </Typography>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <Typography variant="h3" style={styles.label}>Title</Typography>
        <TextInput
          style={styles.input}
          placeholder="What's happening?"
          value={title}
          onChangeText={setTitle}
        />

        <View style={styles.row}>
          <TouchableOpacity style={styles.secondaryButton} onPress={handleImagePicker}>
            <Typography variant="caption" style={styles.secondaryButtonText}>
              {image ? '📷 Image Selected' : '📁 Add Image'}
            </Typography>
          </TouchableOpacity>

          <TouchableOpacity style={styles.secondaryButton} onPress={handleLocationDetect}>
            <Typography variant="caption" style={styles.secondaryButtonText}>
              {location ? '📍 Location Set' : '📍 Detect Location'}
            </Typography>
          </TouchableOpacity>
        </View>

        <Typography variant="h3" style={styles.label}>Description</Typography>

        <View style={styles.toolbar}>
          <TouchableOpacity
            style={styles.toolBtn}
            onPress={() => enrichedRef.current?.toggleBold()}
          >
            <Typography style={{ fontWeight: 'bold' }}>B</Typography>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.toolBtn}
            onPress={() => enrichedRef.current?.toggleItalic()}
          >
            <Typography style={{ fontStyle: 'italic' }}>I</Typography>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.toolBtn}
            onPress={() => enrichedRef.current?.toggleUnderline()}
          >
            <Typography style={{ textDecorationLine: 'underline' }}>U</Typography>
          </TouchableOpacity>
        </View>

        <EnrichedTextInput
          ref={enrichedRef}
          style={styles.enrichedInput}
          placeholder="Provide more details..."
          onChangeHtml={(e) => setContentHtml(e.nativeEvent.value)}
        />

        <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
          <Typography variant="button">Post Update</Typography>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollContent: {
    padding: 20,
  },
  label: {
    color: '#333',
    marginBottom: 8,
    marginTop: 16,
  },
  categoryList: {
    flexDirection: 'row',
    marginBottom: 10,
  },
  categoryButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#f0f0f0',
    marginRight: 10,
  },
  activeCategory: {
    backgroundColor: '#007AFF',
  },
  categoryText: {
    color: '#666',
  },
  activeCategoryText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#f9f9f9',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 16,
  },
  secondaryButton: {
    flex: 0.48,
    backgroundColor: '#f0f0f0',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ddd',
  },
  secondaryButtonText: {
    color: '#333',
    fontWeight: '600',
  },
  textArea: {
    height: 120,
  },
  submitButton: {
    backgroundColor: '#007AFF',
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 30,
  },
  submitButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  toolbar: {
    flexDirection: 'row',
    backgroundColor: '#f0f0f0',
    padding: 8,
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
    borderBottomWidth: 0,
  },
  toolBtn: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    marginRight: 8,
    backgroundColor: '#fff',
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  enrichedInput: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#f9f9f9',
    minHeight: 150,
  },
});

export default CreatePostScreen;
