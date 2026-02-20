import React, { useEffect, useLayoutEffect } from 'react';
import { StyleSheet, View, SafeAreaView, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useNotificationStore, Notification } from '../store/notificationStore';
import AppList from '../components/common/AppList';
import AppCard from '../components/common/AppCard';
import Typography from '../components/Typography';
import Theme from '../theme/Theme';

const NotificationScreen = () => {
  const navigation = useNavigation();
  const { notifications, markAsRead, clearAll } = useNotificationStore();

  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <TouchableOpacity onPress={clearAll} style={{ marginRight: Theme.SPACING.lg }}>
          <Typography variant="caption" color={Theme.COLORS.primary}>Clear All</Typography>
        </TouchableOpacity>
      ),
    });
  }, [navigation, clearAll]);

  useEffect(() => {
    // Optionally mark all as read when opening the screen
    // markAllAsRead();
  }, []);

  const renderItem = ({ item }: { item: Notification }) => (
    <AppCard
      style={[styles.card, !item.isRead && styles.unreadCard] as any}
      onPress={() => markAsRead(item.id)}
      padding={Theme.SPACING.md}
    >
      <View style={styles.cardHeader}>
        <View style={[styles.typeBadge, { backgroundColor: getBadgeColor(item.type) }]}>
          <Typography variant="caption" color={Theme.COLORS.white} style={styles.badgeText}>
            {item.type.toUpperCase()}
          </Typography>
        </View>
        <Typography variant="caption" color={Theme.COLORS.textMuted}>
          {new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </Typography>
      </View>
      <Typography variant="h3" style={styles.notifTitle}>{item.title}</Typography>
      <Typography variant="body" color={Theme.COLORS.gray600}>{item.body}</Typography>
    </AppCard>
  );

  const getBadgeColor = (type: string) => {
    switch (type) {
      case 'alert': return Theme.COLORS.danger;
      case 'civic': return Theme.COLORS.primary;
      case 'community': return Theme.COLORS.success;
      default: return Theme.COLORS.gray500;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <AppList
        data={notifications}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        isEmpty={notifications.length === 0}
        emptyMessage="No new updates in your area yet."
        contentContainerStyle={styles.listContent}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Theme.COLORS.gray100,
  },
  listContent: {
    padding: Theme.SPACING.lg,
  },
  card: {
    marginBottom: Theme.SPACING.md,
  },
  unreadCard: {
    borderLeftWidth: 4,
    borderLeftColor: Theme.COLORS.primary,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Theme.SPACING.sm,
  },
  typeBadge: {
    paddingHorizontal: Theme.SPACING.sm,
    paddingVertical: 2,
    borderRadius: Theme.RADII.sm,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: Theme.TYPOGRAPHY.weight.bold,
  },
  notifTitle: {
    marginBottom: Theme.SPACING.xs,
  },
});

export default NotificationScreen;
