import notifee, { AndroidImportance, TriggerType, TimestampTrigger } from '@notifee/react-native';
import { Platform } from 'react-native';
import { useNotificationStore } from '../store/notificationStore';

class NotificationService {
  async init() {
    // Create categories/channels for Android
    if (Platform.OS === 'android') {
      await notifee.createChannel({
        id: 'civic',
        name: 'Civic Updates',
        importance: AndroidImportance.HIGH,
      });

      await notifee.createChannel({
        id: 'alerts',
        name: 'Emergency Alerts',
        importance: AndroidImportance.HIGH,
      });

      await notifee.createChannel({
        id: 'community',
        name: 'Community Activity',
        importance: AndroidImportance.DEFAULT,
      });
    }
  }

  async displayLocalNotification(title: string, body: string, type: 'civic' | 'alert' | 'community') {
    // Request permissions (primarily for iOS)
    await notifee.requestPermission();

    // Display a notification
    await notifee.displayNotification({
      title,
      body,
      android: {
        channelId: type,
        pressAction: {
          id: 'default',
        },
      },
    });

    // Add to store
    useNotificationStore.getState().addNotification({ title, body, type });
  }

  async scheduleNotification(title: string, body: string, type: 'civic' | 'alert' | 'community', date: Date) {
    const trigger: TimestampTrigger = {
      type: TriggerType.TIMESTAMP,
      timestamp: date.getTime(),
    };

    await notifee.createTriggerNotification(
      {
        title,
        body,
        android: {
          channelId: type,
        },
      },
      trigger,
    );
  }

  /**
   * Simulates a notification when a new post is detected in a followed area.
   */
  async simulateFollowAlert(areaName: string, postTitle: string) {
    await this.displayLocalNotification(
      `🔔 New update in ${areaName}`,
      postTitle,
      'civic'
    );
  }
}

export const notificationService = new NotificationService();
