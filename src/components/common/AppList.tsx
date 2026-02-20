import React from 'react';
import {
  FlatList,
  FlatListProps,
  StyleSheet,
  View,
  ActivityIndicator,
  RefreshControl
} from 'react-native';
import Typography from '../Typography';

interface AppListProps<T> extends FlatListProps<T> {
  isLoading?: boolean;
  isEmpty?: boolean;
  emptyMessage?: string;
  onRefresh?: () => void;
  isRefreshing?: boolean;
}

function AppList<T>({
  isLoading,
  isEmpty,
  emptyMessage = 'No items found',
  onRefresh,
  isRefreshing = false,
  contentContainerStyle,
  ...props
}: AppListProps<T>) {
  if (isLoading && !props.data?.length) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#007AFF" />
      </View>
    );
  }

  const renderEmpty = () => (
    <View style={styles.emptyContainer}>
      <Typography variant="h3" style={styles.emptyIcon}>📭</Typography>
      <Typography color="#666">{emptyMessage}</Typography>
    </View>
  );

  return (
    <FlatList
      {...props}
      contentContainerStyle={[
        isEmpty && { flex: 1 },
        contentContainerStyle
      ]}
      ListEmptyComponent={isEmpty ? renderEmpty : null}
      refreshControl={
        onRefresh ? (
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={onRefresh}
            tintColor="#007AFF"
          />
        ) : undefined
      }
    />
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  emptyIcon: {
    marginBottom: 12,
    fontSize: 48,
  },
});

export default AppList;
