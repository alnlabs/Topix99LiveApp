import React, { useLayoutEffect, useCallback } from 'react';
import { StyleSheet, View, SafeAreaView, ScrollView, TouchableOpacity, Image } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';
import Typography from '../components/Typography';
import AppCard from '../components/common/AppCard';
import Theme from '../theme/Theme';
import { useLocationStore } from '../store/locationStore';

const LogoImg = require('../assets/images/logo.png');

const EXPLORE_CATEGORIES = [
    { id: 'events', title: 'Nearby Events', icon: 'calendar-outline', color: '#FF9500' },
    { id: 'dining', title: 'Local Favorites', icon: 'restaurant-outline', color: '#FF3B30' },
    { id: 'services', title: 'Essential Services', icon: 'medkit-outline', color: '#34C759' },
    { id: 'emergency', title: 'Emergency Contacts', icon: 'call-outline', color: '#FF3B30' },
];

const FeedLogo = () => (
    <View style={styles.headerBrand}>
        <Image source={LogoImg} style={styles.miniLogo} resizeMode="contain" />
        <Typography variant="h3" style={styles.headerTitleText}>Topic99 Updates</Typography>
    </View>
);

const ExploreScreen = () => {
    const navigation = useNavigation();
    const { latitude, longitude, fetchCurrentLocation, isFetching } = useLocationStore();

    const handleLocationPress = useCallback(async () => {
        try {
            await fetchCurrentLocation();
        } catch (err) {
            console.error('Location error:', err);
        }
    }, [fetchCurrentLocation]);

    const LocationButton = useCallback(() => (
        <TouchableOpacity
            style={styles.headerLocation}
            onPress={handleLocationPress}
            disabled={isFetching}
        >
            <Ionicons name="location" size={20} color={Theme.COLORS.primary} />
            <Typography variant="caption" style={styles.headerLocationText}>
                {isFetching ? '...' : `${latitude.toFixed(1)},${longitude.toFixed(1)}`}
            </Typography>
        </TouchableOpacity>
    ), [handleLocationPress, isFetching, latitude, longitude]);

    useLayoutEffect(() => {
        navigation.setOptions({
            headerLeft: () => null,
            headerTitle: FeedLogo,
            headerTitleAlign: 'left',
            headerRight: LocationButton,
            headerStyle: {
                backgroundColor: Theme.COLORS.white,
                elevation: 0,
                shadowOpacity: 0,
                borderBottomWidth: 1,
                borderBottomColor: Theme.COLORS.border,
            },
        });
    }, [navigation, LocationButton]);

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                <View style={styles.promoCard}>
                    <Typography variant="h2" color={Theme.COLORS.white} style={styles.promoTitle}>
                        Discover Hyderabad
                    </Typography>
                    <Typography variant="body" color={Theme.COLORS.white} style={styles.promoSubtitle}>
                        Find the best events and spots in your neighborhood.
                    </Typography>
                </View>

                <Typography variant="h3" style={styles.sectionTitle}>Categories</Typography>
                <View style={styles.grid}>
                    {EXPLORE_CATEGORIES.map(cat => (
                        <TouchableOpacity key={cat.id} style={styles.gridItem} activeOpacity={0.7}>
                            <View style={[styles.iconContainer, { backgroundColor: cat.color + '15' }]}>
                                <Ionicons name={cat.icon} size={26} color={cat.color} />
                            </View>
                            <Typography variant="caption" style={styles.gridLabel}>{cat.title}</Typography>
                        </TouchableOpacity>
                    ))}
                </View>

                <View style={styles.sectionHeader}>
                    <Typography variant="h3">Trending Highlights</Typography>
                    <TouchableOpacity>
                        <Typography variant="caption" color={Theme.COLORS.primary}>See all</Typography>
                    </TouchableOpacity>
                </View>

                <AppCard style={styles.highlightCard} elevation="subtle" padding={Theme.SPACING.lg}>
                    <View style={styles.highlightHeader}>
                        <Typography variant="h3" style={{ fontSize: 17 }}>Neighborhood Sunday Market</Typography>
                        <View style={styles.badge}>
                            <Typography variant="caption" color={Theme.COLORS.white} style={{ fontWeight: 'bold', fontSize: 10 }}>FEATURED</Typography>
                        </View>
                    </View>
                    <Typography variant="body" color={Theme.COLORS.textSecondary} style={styles.highlightText}>
                        Fresh produce, local crafts, and live music. This Sunday at Jubilee Hills Public Park.
                    </Typography>
                    <TouchableOpacity style={styles.learnMore}>
                        <Typography variant="caption" color={Theme.COLORS.primary} style={{ fontWeight: Theme.TYPOGRAPHY.weight.bold }}>
                            Learn More
                        </Typography>
                        <Ionicons name="arrow-forward" size={14} color={Theme.COLORS.primary} style={{ marginLeft: 4 }} />
                    </TouchableOpacity>
                </AppCard>

                <AppCard style={styles.highlightCard} elevation="subtle" padding={Theme.SPACING.lg}>
                    <Typography variant="h3" style={{ fontSize: 17 }}>Safe Communities Program</Typography>
                    <Typography variant="body" color={Theme.COLORS.textSecondary} style={styles.highlightText}>
                        Join 5,000+ residents in our new safety network.
                    </Typography>
                    <TouchableOpacity style={styles.learnMore}>
                        <Typography variant="caption" color={Theme.COLORS.primary} style={{ fontWeight: Theme.TYPOGRAPHY.weight.bold }}>
                            View Details
                        </Typography>
                        <Ionicons name="arrow-forward" size={14} color={Theme.COLORS.primary} style={{ marginLeft: 4 }} />
                    </TouchableOpacity>
                </AppCard>

                <View style={{ height: Theme.SPACING.xxl }} />
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Theme.COLORS.gray50,
    },
    scrollContent: {
        padding: Theme.SPACING.lg,
    },
    headerBrand: {
        flexDirection: 'row',
        alignItems: 'center',
        marginLeft: -Theme.SPACING.sm,
    },
    miniLogo: {
        width: 32,
        height: 32,
        marginRight: Theme.SPACING.sm,
    },
    headerTitleText: {
        fontSize: Theme.TYPOGRAPHY.size.h3,
        fontWeight: Theme.TYPOGRAPHY.weight.bold,
        color: Theme.COLORS.textMain,
    },
    headerLocation: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Theme.COLORS.gray50,
        paddingHorizontal: Theme.SPACING.sm,
        paddingVertical: Theme.SPACING.xs,
        borderRadius: Theme.RADII.round,
        marginRight: Theme.SPACING.md,
    },
    headerLocationText: {
        marginLeft: Theme.SPACING.xxs,
        color: Theme.COLORS.gray600,
        fontSize: 11,
    },
    promoCard: {
        backgroundColor: Theme.COLORS.primary,
        borderRadius: Theme.RADII.lg,
        padding: Theme.SPACING.xl,
        marginBottom: Theme.SPACING.xl,
        ...Theme.SHADOWS.medium,
    },
    promoTitle: {
        marginBottom: Theme.SPACING.xs,
        fontWeight: Theme.TYPOGRAPHY.weight.heavy,
    },
    promoSubtitle: {
        opacity: 0.95,
        lineHeight: 22,
    },
    sectionTitle: {
        marginBottom: Theme.SPACING.md,
        fontWeight: Theme.TYPOGRAPHY.weight.bold,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: Theme.SPACING.md,
        marginTop: Theme.SPACING.sm,
    },
    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        marginHorizontal: -Theme.SPACING.xs,
        marginBottom: Theme.SPACING.lg,
    },
    gridItem: {
        width: '25%',
        padding: Theme.SPACING.xs,
        alignItems: 'center',
    },
    iconContainer: {
        width: 56,
        height: 56,
        borderRadius: Theme.RADII.md,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: Theme.SPACING.xs,
    },
    gridLabel: {
        textAlign: 'center',
        fontWeight: Theme.TYPOGRAPHY.weight.medium,
        fontSize: 11,
    },
    highlightCard: {
        marginBottom: Theme.SPACING.md,
    },
    highlightHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: Theme.SPACING.xs,
    },
    badge: {
        backgroundColor: Theme.COLORS.success,
        paddingHorizontal: 6,
        paddingVertical: 2,
        borderRadius: Theme.RADII.xs,
    },
    highlightText: {
        marginBottom: Theme.SPACING.md,
        lineHeight: 22,
    },
    learnMore: {
        flexDirection: 'row',
        alignItems: 'center',
    },
});

export default ExploreScreen;
