import React, { useState } from 'react';
import { StyleSheet, View, SafeAreaView, FlatList, Switch, TouchableOpacity } from 'react-native';
import Typography from '../components/Typography';

const INITIAL_SOURCES = [
  { id: '1', name: 'Local Times', type: 'RSS', enabled: true },
  { id: '2', name: 'City Bulletin', type: 'API', enabled: true },
  { id: '3', name: 'Neighborhood Watch', type: 'Community', enabled: false },
];

const SourceManagementScreen = () => {
  const [sources, setSources] = useState(INITIAL_SOURCES);

  const toggleSource = (id: string) => {
    setSources(sources.map((src: any) =>
      src.id === id ? { ...src, enabled: !src.enabled } : src
    ));
  };

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={sources}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <View style={styles.sourceCard}>
            <View>
              <Typography variant="h3" style={styles.sourceName}>{item.name}</Typography>
              <Typography variant="caption" style={styles.sourceType}>{item.type}</Typography>
            </View>
            <Switch
              value={item.enabled}
              onValueChange={() => toggleSource(item.id)}
              trackColor={{ false: '#767577', true: '#34c759' }}
            />
          </View>
        )}
      />
      <TouchableOpacity style={styles.addButton}>
        <Typography variant="button">+ Add Custom Source</Typography>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  list: {
    padding: 16,
  },
  sourceCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#f9f9f9',
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#eee',
  },
  sourceName: {
    color: '#333',
  },
  sourceType: {
    color: '#666',
    marginTop: 2,
  },
  addButton: {
    margin: 16,
    backgroundColor: '#007AFF',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  addButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});

export default SourceManagementScreen;
