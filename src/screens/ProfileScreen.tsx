import React, { useState, useLayoutEffect } from 'react';
import { StyleSheet, View, SafeAreaView, Modal, TouchableOpacity, ViewStyle, TextStyle } from 'react-native';
import { useAuthStore } from '../store/authStore';
import PostCard from '../components/PostCard';
import Typography from '../components/Typography';
import AppImage from '../components/common/AppImage';
import AppList from '../components/common/AppList';
import AppButton from '../components/common/AppButton';
import AppInput from '../components/common/AppInput';
import { useSubscriptionStore } from '../store/subscriptionStore';
import { usePosts } from '../hooks/usePosts';
import { useLocationStore } from '../store/locationStore';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';
import Theme from '../theme/Theme';

const ProfileScreen = () => {
  const navigation = useNavigation<any>();
  const { user, updateUser, isAuthenticated } = useAuthStore();
  const { bookmarkedPostIds } = useSubscriptionStore();
  const { latitude, longitude, radius } = useLocationStore();
  const { data: allPosts } = usePosts({ lat: latitude, lng: longitude, radius });

  const [activeTab, setActiveTab] = useState<'posts' | 'saved'>('posts');
  const [isEditModalVisible, setEditModalVisible] = useState(false);
  const [editName, setEditName] = useState(user?.name || '');
  const [editBio, setEditBio] = useState(user?.bio || 'Living in Hyderabad | Community Watcher');

  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <TouchableOpacity
          onPress={() => navigation.navigate('Settings')}
          style={{ marginRight: Theme.SPACING.lg }}
        >
          <Ionicons name="settings-outline" size={24} color={Theme.COLORS.textMain} />
        </TouchableOpacity>
      ),
    });
  }, [navigation]);

  if (!isAuthenticated) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.guestContainer}>
          <View style={styles.guestIconBg}>
            <Ionicons name="person-outline" size={60} color={Theme.COLORS.primary} />
          </View>
          <Typography variant="h2" style={styles.guestTitle}>Join the Community</Typography>
          <Typography variant="body" style={styles.guestText}>
            Log in to see your updates, saved posts, and customize your profile.
          </Typography>
          <AppButton
            title="Log In / Sign Up"
            style={styles.guestLoginBtn}
            onPress={() => navigation.navigate('Login')}
          />
        </View>
      </SafeAreaView>
    );
  }

  const savedPosts = allPosts?.filter((p: any) => bookmarkedPostIds.includes(p.id)) || [];

  const handleSaveProfile = () => {
    updateUser({ name: editName, bio: editBio });
    setEditModalVisible(false);
  };

  const MOCK_USER_POSTS = [
    {
      id: '101',
      title: 'Broken streetlight on 5th Ave',
      content: 'The streetlight has been out for three days. It is very dark at night.',
      category: 'Civic Updates',
      area: 'Jubilee Hills',
      likes_count: 5,
      comments_count: 1,
    }
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <AppImage
          source={{ uri: `https://ui-avatars.com/api/?name=${user?.name || 'User'}&background=${Theme.COLORS.primary.replace('#', '')}&color=fff&size=200` }}
          containerStyle={styles.avatarContainer}
        />
        <Typography variant="h2" style={styles.userName}>{user?.name || 'User'}</Typography>
        <Typography variant="body" style={styles.userBio}>{user?.bio || editBio}</Typography>

        <AppButton
          title="Edit Profile"
          variant="outline"
          style={styles.editBtn}
          onPress={() => setEditModalVisible(true)}
        />
      </View>

      <View style={styles.tabs}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'posts' && styles.activeTab] as ViewStyle[]}
          onPress={() => setActiveTab('posts')}
        >
          <Typography variant="caption" style={[styles.tabText, activeTab === 'posts' && styles.activeTabText] as TextStyle[]}>
            My Updates
          </Typography>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'saved' && styles.activeTab] as ViewStyle[]}
          onPress={() => setActiveTab('saved')}
        >
          <Typography variant="caption" style={[styles.tabText, activeTab === 'saved' && styles.activeTabText] as TextStyle[]}>
            Saved
          </Typography>
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        <AppList
          data={activeTab === 'posts' ? MOCK_USER_POSTS : savedPosts}
          keyExtractor={(item: any) => item.id}
          renderItem={({ item }: { item: any }) => <PostCard post={item} />}
          isEmpty={(activeTab === 'posts' ? MOCK_USER_POSTS : savedPosts).length === 0}
          emptyMessage={activeTab === 'posts' ? "You haven't posted any updates yet." : "No saved posts yet."}
          contentContainerStyle={styles.listContent}
        />
      </View>

      <Modal visible={isEditModalVisible} animationType="slide" transparent={false}>
        <SafeAreaView style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <Typography variant="h2">Edit Profile</Typography>
            <AppButton title="Cancel" variant="ghost" onPress={() => setEditModalVisible(false)} />
          </View>

          <View style={styles.modalBody}>
            <AppInput
              label="Display Name"
              value={editName}
              onChangeText={setEditName}
              placeholder="Enter your name"
            />
            <AppInput
              label="Bio"
              value={editBio}
              onChangeText={setEditBio}
              placeholder="Tell us about yourself"
              multiline
            />

            <AppButton
              title="Save Changes"
              style={styles.saveBtn}
              onPress={handleSaveProfile}
            />
          </View>
        </SafeAreaView>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Theme.COLORS.white,
  },
  header: {
    alignItems: 'center',
    padding: Theme.SPACING.xl,
    backgroundColor: Theme.COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: Theme.COLORS.border,
  },
  avatarContainer: {
    width: 100,
    height: 100,
    borderRadius: Theme.RADII.round,
    marginBottom: Theme.SPACING.md,
    borderWidth: 3,
    borderColor: Theme.COLORS.primaryLight,
  },
  userName: {
    marginBottom: Theme.SPACING.xs,
  },
  userBio: {
    color: Theme.COLORS.gray600,
    marginBottom: Theme.SPACING.lg,
    textAlign: 'center',
  },
  editBtn: {
    height: 40,
    paddingHorizontal: Theme.SPACING.xl,
    borderRadius: Theme.RADII.round,
  },
  tabs: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: Theme.COLORS.border,
    backgroundColor: Theme.COLORS.white,
  },
  tab: {
    flex: 1,
    paddingVertical: Theme.SPACING.md,
    alignItems: 'center',
  },
  activeTab: {
    borderBottomWidth: 2,
    borderBottomColor: Theme.COLORS.primary,
  },
  tabText: {
    color: Theme.COLORS.gray600,
    fontWeight: Theme.TYPOGRAPHY.weight.medium,
  },
  activeTabText: {
    color: Theme.COLORS.primary,
    fontWeight: Theme.TYPOGRAPHY.weight.bold,
  },
  content: {
    flex: 1,
    backgroundColor: Theme.COLORS.gray100,
  },
  listContent: {
    paddingBottom: Theme.SPACING.xl,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: Theme.COLORS.white,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: Theme.SPACING.lg,
    borderBottomWidth: 1,
    borderBottomColor: Theme.COLORS.border,
  },
  modalBody: {
    padding: Theme.SPACING.lg,
  },
  saveBtn: {
    marginTop: Theme.SPACING.lg,
  },
  guestContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: Theme.SPACING.xxl,
    backgroundColor: Theme.COLORS.white,
  },
  guestIconBg: {
    width: 100,
    height: 100,
    borderRadius: Theme.RADII.round,
    backgroundColor: Theme.COLORS.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Theme.SPACING.xl,
  },
  guestTitle: {
    marginBottom: Theme.SPACING.sm,
    textAlign: 'center',
  },
  guestText: {
    color: Theme.COLORS.gray600,
    textAlign: 'center',
    marginBottom: Theme.SPACING.xxl,
    lineHeight: 22,
  },
  guestLoginBtn: {
    width: '100%',
    borderRadius: Theme.RADII.lg,
  },
});


export default ProfileScreen;
