import React, { useState } from 'react';
import { StyleSheet, View, SafeAreaView, ScrollView, Switch, TouchableOpacity } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';
import { APP_CONFIG } from '../config/AppConfig';
import { useLocationStore } from '../store/locationStore';
import { useAuthStore } from '../store/authStore';
import { useNewsStore } from '../store/newsStore';
import { NewsCategory } from '../api/newsApi';
import Typography from '../components/Typography';
import AppCard from '../components/common/AppCard';
import AppButton from '../components/common/AppButton';
import Theme from '../theme/Theme';

const TOPICS = ['Civic Issues', 'Local News', 'Events', 'Business Offers', 'Emergency Alerts'];

const NEWS_CATEGORIES: { key: NewsCategory; label: string }[] = [
  { key: 'top', label: 'General' },
  { key: 'business', label: 'Business' },
  { key: 'technology', label: 'Technology' },
  { key: 'sports', label: 'Sports' },
  { key: 'entertainment', label: 'Entertainment' },
  { key: 'health', label: 'Health' },
  { key: 'science', label: 'Science' },
];

const SettingsScreen = () => {
  const navigation = useNavigation();
  const { logout, isAuthenticated } = useAuthStore();
  const { radius, setRadius } = useLocationStore();
  const { selectedCategories: newsCategories, toggleCategory: toggleNewsCategory } = useNewsStore();
  const [selectedTopics, setSelectedTopics] = useState(['Civic Issues', 'Local News']);

  const [notifConfig, setNotifConfig] = useState({
    civic: true,
    alerts: true,
    community: true,
  });

  const toggleTopic = (topic: string) => {
    setSelectedTopics(prev =>
      prev.includes(topic) ? prev.filter(t => t !== topic) : [...prev, topic]
    );
  };

  const toggleNotif = (key: keyof typeof notifConfig) => {
    setNotifConfig(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>

        <View style={styles.sectionHeader}>
          <Ionicons name="map-outline" size={20} color={Theme.COLORS.primary} />
          <Typography variant="h3" style={styles.sectionTitle}>Feed Preferences</Typography>
        </View>
        <AppCard style={styles.card}>
          <Typography variant="bodyBold" style={styles.label}>
            Discovery Radius: {radius < 1000 ? `${radius}m` : `${radius / 1000}km`}
          </Typography>
          <View style={styles.radiusRow}>
            {[500, 1000, 3000, 5000].map(r => (
              <AppButton
                key={r}
                title={r < 1000 ? `${r}m` : `${r / 1000}k`}
                variant={radius === r ? 'primary' : 'outline'}
                style={styles.radiusBtn}
                textStyle={{ fontSize: 12 }}
                onPress={() => setRadius(r)}
              />
            ))}
          </View>
        </AppCard>

        <View style={styles.sectionHeader}>
          <Ionicons name="pricetags-outline" size={20} color={Theme.COLORS.primary} />
          <Typography variant="h3" style={styles.sectionTitle}>Topics of Interest</Typography>
        </View>
        <AppCard style={styles.card}>
          <View style={styles.topicContainer}>
            {TOPICS.map(topic => (
              <AppButton
                key={topic}
                title={topic}
                variant={selectedTopics.includes(topic) ? 'primary' : 'ghost'}
                style={[styles.topicChip, selectedTopics.includes(topic) && styles.activeTopicChip] as any}
                textStyle={{ fontSize: 12, color: selectedTopics.includes(topic) ? Theme.COLORS.white : Theme.COLORS.gray600 }}
                onPress={() => toggleTopic(topic)}
              />
            ))}
          </View>
        </AppCard>

        <View style={styles.sectionHeader}>
          <Ionicons name="newspaper-outline" size={20} color={Theme.COLORS.primary} />
          <Typography variant="h3" style={styles.sectionTitle}>News Categories</Typography>
        </View>
        <AppCard style={styles.card}>
          <View style={styles.topicContainer}>
            {NEWS_CATEGORIES.map(category => (
              <AppButton
                key={category.key}
                title={category.label}
                variant={newsCategories.includes(category.key) ? 'primary' : 'ghost'}
                style={[styles.topicChip, newsCategories.includes(category.key) && styles.activeTopicChip] as any}
                textStyle={{ fontSize: 12, color: newsCategories.includes(category.key) ? Theme.COLORS.white : Theme.COLORS.gray600 }}
                onPress={() => toggleNewsCategory(category.key)}
              />
            ))}
          </View>
        </AppCard>

        <View style={styles.sectionHeader}>
          <Ionicons name="notifications-outline" size={20} color={Theme.COLORS.primary} />
          <Typography variant="h3" style={styles.sectionTitle}>Notifications</Typography>
        </View>
        <AppCard style={styles.card} padding={0}>
          <View style={styles.settingRow}>
            <View style={styles.settingLabelContainer}>
              <View style={[styles.iconBox, { backgroundColor: Theme.COLORS.primaryLight }]}>
                <Ionicons name="megaphone-outline" size={18} color={Theme.COLORS.primary} />
              </View>
              <View>
                <Typography variant="body">Civic Updates</Typography>
                <Typography variant="caption" color={Theme.COLORS.textMuted}>Local infrastructure and community news</Typography>
              </View>
            </View>
            <Switch
              value={notifConfig.civic}
              onValueChange={() => toggleNotif('civic')}
              trackColor={{ false: Theme.COLORS.gray300, true: Theme.COLORS.primary }}
              thumbColor={Theme.COLORS.white}
            />
          </View>

          <View style={styles.settingRow}>
            <View style={styles.settingLabelContainer}>
              <View style={[styles.iconBox, { backgroundColor: Theme.COLORS.danger + '15' }]}>
                <Ionicons name="alert-circle-outline" size={18} color={Theme.COLORS.danger} />
              </View>
              <View>
                <Typography variant="body">Emergency Alerts</Typography>
                <Typography variant="caption" color={Theme.COLORS.textMuted}>Safety warnings and urgent notifications</Typography>
              </View>
            </View>
            <Switch
              value={notifConfig.alerts}
              onValueChange={() => toggleNotif('alerts')}
              trackColor={{ false: Theme.COLORS.gray300, true: Theme.COLORS.primary }}
              thumbColor={Theme.COLORS.white}
            />
          </View>

          <View style={styles.divider} />

          <View style={styles.settingRow}>
            <View style={styles.settingLabelContainer}>
              <View style={[styles.iconBox, { backgroundColor: Theme.COLORS.success + '15' }]}>
                <Ionicons name="people-outline" size={18} color={Theme.COLORS.success} />
              </View>
              <View>
                <Typography variant="body">Community Mentions</Typography>
                <Typography variant="caption" color={Theme.COLORS.textMuted}>Activity on your posts and comments</Typography>
              </View>
            </View>
            <Switch
              value={notifConfig.community}
              onValueChange={() => toggleNotif('community')}
              trackColor={{ false: Theme.COLORS.gray300, true: Theme.COLORS.primary }}
              thumbColor={Theme.COLORS.white}
            />
          </View>
        </AppCard>

        <View style={styles.sectionHeader}>
          <Ionicons name="information-circle-outline" size={20} color={Theme.COLORS.primary} />
          <Typography variant="h3" style={styles.sectionTitle}>Support</Typography>
        </View>
        <AppCard style={styles.card} padding={0}>
          <TouchableOpacity
            style={styles.settingRow}
            onPress={() => (navigation as any).navigate('About')}
          >
            <View style={styles.settingLabelContainer}>
              <View style={[styles.iconBox, { backgroundColor: Theme.COLORS.gray100 }]}>
                <Ionicons name="help-circle-outline" size={18} color={Theme.COLORS.gray600} />
              </View>
              <View>
                <Typography variant="body">About the App</Typography>
                <Typography variant="caption" color={Theme.COLORS.textMuted}>Version info, legal, and credits</Typography>
              </View>
            </View>
            <Ionicons name="chevron-forward" size={20} color={Theme.COLORS.gray400} />
          </TouchableOpacity>
        </AppCard>

        {isAuthenticated && (
          <AppButton
            title="Logout"
            variant="danger"
            style={styles.logoutBtn}
            onPress={logout}
          />
        )}

        <Typography variant="caption" style={styles.versionText}>Version {APP_CONFIG.VERSION || '1.0.42'} (Beta)</Typography>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Theme.COLORS.gray100,
  },
  scrollContent: {
    padding: Theme.SPACING.lg,
    paddingBottom: Theme.SPACING.xxl,
  },
  mainTitle: {
    marginBottom: Theme.SPACING.xl,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Theme.SPACING.sm,
    marginTop: Theme.SPACING.sm,
  },
  sectionTitle: {
    marginLeft: Theme.SPACING.sm,
  },
  card: {
    marginBottom: Theme.SPACING.xl,
  },
  label: {
    marginBottom: Theme.SPACING.lg,
  },
  radiusRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  radiusBtn: {
    flex: 1,
    marginHorizontal: Theme.SPACING.xs,
    height: 40,
    paddingHorizontal: 0,
  },
  topicContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -Theme.SPACING.xs,
  },
  topicChip: {
    height: 36,
    marginHorizontal: Theme.SPACING.xs,
    marginBottom: Theme.SPACING.sm,
    paddingHorizontal: Theme.SPACING.md,
    borderRadius: Theme.RADII.round,
    borderWidth: 1,
    borderColor: Theme.COLORS.border,
  },
  activeTopicChip: {
    borderColor: Theme.COLORS.primary,
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: Theme.SPACING.lg,
    paddingHorizontal: Theme.SPACING.lg,
  },
  settingLabelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconBox: {
    width: 36,
    height: 36,
    borderRadius: Theme.RADII.md,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Theme.SPACING.md,
  },
  divider: {
    height: 1,
    backgroundColor: Theme.COLORS.gray200,
  },
  logoutBtn: {
    marginTop: Theme.SPACING.lg,
  },
  versionText: {
    textAlign: 'center',
    marginTop: Theme.SPACING.xl,
    color: Theme.COLORS.textMuted,
  },
});


export default SettingsScreen;
