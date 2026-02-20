import React, { useState, useLayoutEffect, useCallback } from 'react';
import { StyleSheet, FlatList, ActivityIndicator, View, SafeAreaView, TouchableOpacity, Image, Alert } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { isFeatureEnabled } from '../config/AppConfig';
import { usePosts } from '../hooks/usePosts';
import PostCard from '../components/PostCard';
import AdCard from '../components/AdCard';
import Typography from '../components/Typography';
import { useLocationStore } from '../store/locationStore';
import { useAuthStore } from '../store/authStore';
import { useSubscriptionStore } from '../store/subscriptionStore';
import PermissionGate from '../components/PermissionGate';
import Theme from '../theme/Theme';

const LogoImg = require('../assets/images/logo.png');

const FeedScreen = ({ navigation }: any) => {
  const { latitude, longitude, radius, setRadius, fetchCurrentLocation, isFetching: isLocFetching } = useLocationStore();
  const { followedAreas, followArea, unfollowArea } = useSubscriptionStore();

  const isFollowing = followedAreas.some(a =>
    a.latitude === latitude && a.longitude === longitude && a.radius === radius
  );

  const handleFollowToggle = useCallback(() => {
    if (isFollowing) {
      const area = followedAreas.find(a =>
        a.latitude === latitude && a.longitude === longitude && a.radius === radius
      );
      if (area) unfollowArea(area.id);
    } else {
      followArea({
        name: `Area near ${latitude.toFixed(2)}, ${longitude.toFixed(2)}`,
        latitude,
        longitude,
        radius
      });
      Alert.alert('Success', 'You are now following this area! You will get prioritized updates.');
    }
  }, [isFollowing, followedAreas, latitude, longitude, radius, followArea, unfollowArea]);
  const { isAdmin, isAuthenticated } = useAuthStore();
  const { data: posts, isLoading, isError, refetch } = usePosts({ lat: latitude, lng: longitude, radius });
  const [setupComplete, setSetupComplete] = useState(false);

  const handleSetupComplete = () => {
    setSetupComplete(true);
    fetchCurrentLocation().catch(console.error);
  };

  const handleLocationPress = useCallback(async () => {
    try {
      await fetchCurrentLocation();
    } catch (err) {
      console.error('Location error:', err);
    }
  }, [fetchCurrentLocation]);

  const FeedHeaderTitle = useCallback(() => (
    <View style={styles.headerBrand}>
      <Image source={LogoImg} style={styles.miniLogo} resizeMode="contain" />
      <Typography variant="h3" style={styles.headerTitleText}>Topic99 Updates</Typography>
    </View>
  ), []);

  const FeedHeaderRight = useCallback(() => (
    <View style={styles.headerRightContainer}>
      <View style={styles.headerActions}>
        {isFeatureEnabled('ENABLE_FOLLOW_AREA') && (
          <TouchableOpacity
            style={styles.headerIconButton}
            onPress={handleFollowToggle}
          >
            <Ionicons
              name={isFollowing ? "notifications" : "notifications-outline"}
              size={22}
              color={isFollowing ? "#34C759" : "#333"}
            />
          </TouchableOpacity>
        )}
        {isAdmin && (
          <TouchableOpacity
            style={styles.headerIconButton}
            onPress={() => navigation.navigate('AdminDashboard')}
          >
            <Ionicons name="shield-checkmark" size={22} color="#333" />
          </TouchableOpacity>
        )}
        {isFeatureEnabled('ENABLE_COMMUNITY') && (
          <TouchableOpacity
            style={styles.headerIconButton}
            onPress={() => isAuthenticated ? navigation.navigate('CreatePost') : navigation.navigate('Login')}
          >
            <Ionicons name="add-circle" size={26} color="#007AFF" />
          </TouchableOpacity>
        )}
      </View>
      <TouchableOpacity
        style={styles.headerLocation}
        onPress={handleLocationPress}
        disabled={isLocFetching}
      >
        <Ionicons name="location" size={20} color="#007AFF" />
        <Typography variant="caption" style={styles.headerLocationText}>
          {isLocFetching ? '...' : `${latitude.toFixed(1)},${longitude.toFixed(1)}`}
        </Typography>
      </TouchableOpacity>
    </View>
  ), [handleFollowToggle, isFollowing, isAdmin, isAuthenticated, navigation, handleLocationPress, isLocFetching, latitude, longitude]);

  useLayoutEffect(() => {
    navigation.setOptions({
      headerLeft: () => null,
      headerTitle: FeedHeaderTitle,
      headerTitleAlign: 'left',
      headerRight: FeedHeaderRight,
      headerStyle: {
        backgroundColor: '#fff',
        elevation: 0,
        shadowOpacity: 0,
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
      },
    });
  }, [navigation, FeedHeaderTitle, FeedHeaderRight]);

  const radii = [500, 1000, 3000, 5000];

  if (!setupComplete) {
    return <PermissionGate onComplete={handleSetupComplete} />;
  }

  if (isLoading || isLocFetching) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#007AFF" />
        {isLocFetching && (
          <Typography variant="caption" style={{ marginTop: 12 }}>Fetching your location...</Typography>
        )}
      </View>
    );
  }

  if (isError) {
    return (
      <View style={styles.center}>
        <Typography color="red">Failed to load posts</Typography>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <FlatList
          horizontal
          data={radii}
          keyExtractor={(item) => item.toString()}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[
                styles.radiusButton,
                radius === item && styles.activeRadius
              ]}
              onPress={() => setRadius(item)}
              activeOpacity={0.7}
            >
              <Typography
                variant="caption"
                style={[
                  styles.radiusText,
                  radius === item && styles.activeRadiusText
                ]}
              >
                {item < 1000 ? `${item}m` : `${item / 1000}km`}
              </Typography>
            </TouchableOpacity>
          )}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.radiusList}
        />
      </View>
      <FlatList
        data={posts}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => (
          <View key={item.id}>
            <PostCard post={item} />
            {(index + 1) % 3 === 0 && <AdCard />}
          </View>
        )}
        contentContainerStyle={styles.listContent}
        onRefresh={refetch}
        refreshing={isLoading}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Theme.COLORS.gray50,
  },
  header: {
    backgroundColor: Theme.COLORS.white,
    paddingVertical: Theme.SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: Theme.COLORS.gray100,
  },
  headerLocation: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Theme.COLORS.gray50,
    paddingHorizontal: Theme.SPACING.sm,
    paddingVertical: Theme.SPACING.xxs,
    borderRadius: Theme.RADII.round,
  },
  headerLocationText: {
    marginLeft: Theme.SPACING.xxs,
    color: Theme.COLORS.gray600,
    fontSize: 11,
    fontWeight: Theme.TYPOGRAPHY.weight.medium,
  },
  headerRightContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingRight: Theme.SPACING.md,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: Theme.SPACING.sm,
  },
  headerIconButton: {
    padding: Theme.SPACING.xs,
    marginRight: Theme.SPACING.xxs,
  },
  headerBrand: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: Theme.SPACING.md,
  },
  miniLogo: {
    width: 28,
    height: 28,
    marginRight: Theme.SPACING.sm,
  },
  headerTitleText: {
    fontSize: Theme.TYPOGRAPHY.size.h3,
    fontWeight: Theme.TYPOGRAPHY.weight.bold,
    color: Theme.COLORS.textMain,
  },
  radiusList: {
    paddingHorizontal: Theme.SPACING.lg,
    paddingBottom: Theme.SPACING.xs,
  },
  radiusButton: {
    paddingHorizontal: Theme.SPACING.lg,
    paddingVertical: Theme.SPACING.sm,
    borderRadius: Theme.RADII.round,
    backgroundColor: Theme.COLORS.gray100,
    marginRight: Theme.SPACING.sm,
    borderWidth: 1,
    borderColor: Theme.COLORS.gray200,
  },
  activeRadius: {
    backgroundColor: Theme.COLORS.primary,
    borderColor: Theme.COLORS.primary,
    ...Theme.SHADOWS.subtle,
  },
  radiusText: {
    color: Theme.COLORS.gray600,
    fontWeight: Theme.TYPOGRAPHY.weight.medium,
  },
  activeRadiusText: {
    color: Theme.COLORS.white,
    fontWeight: Theme.TYPOGRAPHY.weight.bold,
  },
  listContent: {
    padding: Theme.SPACING.lg,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Theme.COLORS.white,
  },
});


export default FeedScreen;
