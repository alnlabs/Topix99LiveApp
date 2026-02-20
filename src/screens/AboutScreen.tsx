import React from 'react';
import { StyleSheet, View, SafeAreaView, ScrollView, TouchableOpacity, Linking, Image } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Typography from '../components/Typography';
import AppCard from '../components/common/AppCard';
import Theme from '../theme/Theme';
import { APP_CONFIG } from '../config/AppConfig';

const AboutScreen = () => {
  const handleLink = (url: string) => {
    Linking.openURL(url).catch(err => console.error("Couldn't load page", err));
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.logoContainer}>
          <View style={styles.logoWrapper}>
            <Image
              source={require('../assets/images/logo.png')}
              style={styles.logo}
              resizeMode="contain"
            />
          </View>
          <Typography variant="h1" style={styles.appName}>Topix99Live</Typography>
          <Typography variant="caption" color={Theme.COLORS.textMuted}>
            Version {APP_CONFIG.VERSION || '1.0.42'} (Beta)
          </Typography>
        </View>

        <AppCard style={styles.card}>
          <Typography variant="body" style={styles.description}>
            Topix99Live is a community-driven platform designed to keep you connected with what matters most in your local area.
            From civic updates and safety alerts to the latest news from across India, we bring the community closer to you.
          </Typography>
        </AppCard>

        <View style={styles.sectionHeader}>
          <Typography variant="h3">Legal & Support</Typography>
        </View>
        <AppCard style={styles.card} padding={0}>
          <TouchableOpacity style={styles.listItem} onPress={() => handleLink('https://topix99.live/privacy')}>
            <View style={styles.listItemContent}>
              <Ionicons name="shield-checkmark-outline" size={20} color={Theme.COLORS.gray600} />
              <Typography variant="body" style={styles.listItemText}>Privacy Policy</Typography>
            </View>
            <Ionicons name="chevron-forward" size={20} color={Theme.COLORS.gray400} />
          </TouchableOpacity>

          <View style={styles.divider} />

          <TouchableOpacity style={styles.listItem} onPress={() => handleLink('https://topix99.live/terms')}>
            <View style={styles.listItemContent}>
              <Ionicons name="document-text-outline" size={20} color={Theme.COLORS.gray600} />
              <Typography variant="body" style={styles.listItemText}>Terms of Service</Typography>
            </View>
            <Ionicons name="chevron-forward" size={20} color={Theme.COLORS.gray400} />
          </TouchableOpacity>

          <View style={styles.divider} />

          <TouchableOpacity style={styles.listItem} onPress={() => handleLink('mailto:support@topix99.live')}>
            <View style={styles.listItemContent}>
              <Ionicons name="mail-outline" size={20} color={Theme.COLORS.gray600} />
              <Typography variant="body" style={styles.listItemText}>Contact Support</Typography>
            </View>
            <Ionicons name="chevron-forward" size={20} color={Theme.COLORS.gray400} />
          </TouchableOpacity>
        </AppCard>

        <View style={styles.sectionHeader}>
          <Typography variant="h3">Connect with Us</Typography>
        </View>
        <AppCard style={styles.card} padding={0}>
          <View style={styles.socialRow}>
            <TouchableOpacity style={styles.socialIcon} onPress={() => handleLink(APP_CONFIG.SOCIAL_LINKS.X)}>
              <Ionicons name="logo-twitter" size={24} color={Theme.COLORS.textMain} />
              <Typography variant="caption">X</Typography>
            </TouchableOpacity>
            <TouchableOpacity style={styles.socialIcon} onPress={() => handleLink(APP_CONFIG.SOCIAL_LINKS.INSTAGRAM)}>
              <Ionicons name="logo-instagram" size={24} color={Theme.COLORS.textMain} />
              <Typography variant="caption">Instagram</Typography>
            </TouchableOpacity>
            <TouchableOpacity style={styles.socialIcon} onPress={() => handleLink(APP_CONFIG.SOCIAL_LINKS.FACEBOOK)}>
              <Ionicons name="logo-facebook" size={24} color={Theme.COLORS.textMain} />
              <Typography variant="caption">Facebook</Typography>
            </TouchableOpacity>
            <TouchableOpacity style={styles.socialIcon} onPress={() => handleLink(APP_CONFIG.SOCIAL_LINKS.WEBSITE)}>
              <Ionicons name="globe-outline" size={24} color={Theme.COLORS.textMain} />
              <Typography variant="caption">Web</Typography>
            </TouchableOpacity>
          </View>
        </AppCard>

        <View style={styles.sectionHeader}>
          <Typography variant="h3">More Apps from Aln Labs</Typography>
        </View>
        <AppCard style={styles.card} padding={0}>
          {APP_CONFIG.OTHER_APPS.map((app, index) => (
            <React.Fragment key={app.id}>
              {index > 0 && <View style={styles.divider} />}
              <TouchableOpacity style={styles.listItem} onPress={() => handleLink(app.url)}>
                <View style={styles.listItemContent}>
                  <View style={styles.appIconPlaceholder}>
                    <Ionicons name="apps-outline" size={18} color={Theme.COLORS.primary} />
                  </View>
                  <Typography variant="body" style={styles.listItemText}>{app.name}</Typography>
                </View>
                <Typography variant="caption" color={Theme.COLORS.primary}>View</Typography>
              </TouchableOpacity>
            </React.Fragment>
          ))}
        </AppCard>

        <View style={styles.sectionHeader}>
          <Typography variant="h3">Credits</Typography>
        </View>
        <AppCard style={styles.card}>
          <Typography variant="caption" style={styles.creditText}>
            News data provided by <Typography variant="caption" color={Theme.COLORS.primary} onPress={() => handleLink('https://newsdata.io')}>NewsData.io</Typography>
          </Typography>
          <Typography variant="caption" style={styles.creditText}>
            Designed and built with ❤️ by the Topic99 Team.
          </Typography>
        </AppCard>

        <Typography variant="caption" style={styles.footerText}>
          &copy; {new Date().getFullYear()} Aln Labs. All rights reserved.
        </Typography>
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
  logoContainer: {
    alignItems: 'center',
    marginTop: Theme.SPACING.xl,
    marginBottom: Theme.SPACING.xxl,
  },
  logoWrapper: {
    width: 140,
    height: 140,
    borderRadius: Theme.RADII.round,
    backgroundColor: Theme.COLORS.white,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Theme.SPACING.lg,
    ...Theme.SHADOWS.small,
  },
  logo: {
    width: 100,
    height: 100,
  },
  appName: {
    fontSize: 32,
    fontWeight: 'bold',
    color: Theme.COLORS.textMain,
    marginBottom: Theme.SPACING.xxs,
  },
  card: {
    marginBottom: Theme.SPACING.lg,
  },
  description: {
    lineHeight: 22,
    color: Theme.COLORS.gray700,
  },
  sectionHeader: {
    marginTop: Theme.SPACING.lg,
    marginBottom: Theme.SPACING.sm,
    paddingHorizontal: Theme.SPACING.xs,
  },
  listItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: Theme.SPACING.lg,
    paddingHorizontal: Theme.SPACING.lg,
  },
  listItemContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  listItemText: {
    marginLeft: Theme.SPACING.md,
  },
  divider: {
    height: 1,
    backgroundColor: Theme.COLORS.gray200,
  },
  socialRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: Theme.SPACING.xl,
  },
  socialIcon: {
    alignItems: 'center',
  },
  appIconPlaceholder: {
    width: 32,
    height: 32,
    borderRadius: Theme.RADII.md,
    backgroundColor: Theme.COLORS.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
  },
  creditText: {
    textAlign: 'center',
    marginBottom: Theme.SPACING.xs,
  },
  footerText: {
    textAlign: 'center',
    marginTop: Theme.SPACING.xl,
    color: Theme.COLORS.textMuted,
  },
});

export default AboutScreen;
