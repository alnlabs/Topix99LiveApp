import React, { useEffect, useState } from 'react';
import { StyleSheet, View, Modal, TouchableOpacity, ScrollView, SafeAreaView } from 'react-native';
import Typography from './Typography';
import { usePermissionStore, AppPermissionType } from '../store/permissionStore';
import { RESULTS, openSettings } from 'react-native-permissions';

interface PermissionGateProps {
  onComplete: () => void;
}

const PERMISSION_CONFIG: Record<AppPermissionType, { title: string; description: string; icon: string }> = {
  location: {
    title: 'Precise Location',
    description: 'Get news and updates that are happening exactly where you are.',
    icon: '📍',
  },
  camera: {
    title: 'Camera Access',
    description: 'Required if you want to take photos and share them with the community.',
    icon: '📸',
  },
  photoLibrary: {
    title: 'Photo Gallery',
    description: 'Share existing photos from your gallery to illustrate your posts.',
    icon: '🖼️',
  },
};

const PermissionGate = ({ onComplete }: PermissionGateProps) => {
  const { statuses, hasSkipped, checkAllPermissions, requestPermission, setHasSkipped } = usePermissionStore();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const init = async () => {
      await checkAllPermissions();

      // If user already skipped, don't show the gate
      if (hasSkipped) {
        onComplete();
        return;
      }

      const needsSetup = Object.values(usePermissionStore.getState().statuses).some(
        (s) => s === RESULTS.DENIED || s === RESULTS.LIMITED
      );
      if (needsSetup) {
        setIsVisible(true);
      } else {
        onComplete();
      }
    };
    init();
  }, [checkAllPermissions, onComplete, hasSkipped]);

  const handleGrant = async (type: AppPermissionType) => {
    await requestPermission(type);
  };

  const handleFinish = () => {
    setHasSkipped(true); // Mark as seen so we don't show it again on launch
    setIsVisible(false);
    onComplete();
  };

  const handleSkip = () => {
    setHasSkipped(true);
    setIsVisible(false);
    onComplete();
  };

  return (
    <Modal visible={isVisible} animationType="slide" transparent={false}>
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <Typography variant="h1" style={styles.title}>Welcome to Topix99Live</Typography>
          <Typography variant="body" style={styles.subtitle}>
            To give you the best hyperlocal experience, we need a few permissions.
          </Typography>
        </View>

        <ScrollView style={styles.scroll}>
          {(Object.keys(PERMISSION_CONFIG) as AppPermissionType[]).map((type) => {
            const config = PERMISSION_CONFIG[type];
            const status = statuses[type];
            const isGranted = status === RESULTS.GRANTED || status === RESULTS.LIMITED;
            const isBlocked = status === RESULTS.BLOCKED;

            return (
              <View key={type} style={styles.item}>
                <View style={styles.iconContainer}>
                  <Typography style={{ fontSize: 24 }}>{config.icon}</Typography>
                </View>
                <View style={styles.content}>
                  <Typography variant="h3">{config.title}</Typography>
                  <Typography variant="caption" color="#666">{config.description}</Typography>
                </View>
                <TouchableOpacity
                  style={[
                    styles.grantBtn,
                    isGranted && styles.grantedBtn,
                    isBlocked && styles.blockedBtn
                  ]}
                  onPress={() => {
                    if (isBlocked) {
                      openSettings().catch(() => {});
                    } else if (!isGranted) {
                      handleGrant(type);
                    }
                  }}
                  disabled={isGranted}
                >
                  <Typography variant="caption" color={isGranted ? '#4CAF50' : (isBlocked ? '#F44336' : '#007AFF')} style={{ fontWeight: 'bold' }}>
                    {isGranted ? '✅ Granted' : (isBlocked ? '⚙️ Settings' : 'Enable')}
                  </Typography>
                </TouchableOpacity>
              </View>
            );
          })}
        </ScrollView>

        <View style={styles.footer}>
          <TouchableOpacity
            style={[styles.mainBtn, !Object.values(statuses).some(s => s === RESULTS.GRANTED) && styles.disabledBtn]}
            onPress={handleFinish}
            disabled={!Object.values(statuses).some(s => s === RESULTS.GRANTED)}
          >
            <Typography variant="button">Get Started</Typography>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.skipBtn}
            onPress={handleSkip}
          >
            <Typography variant="caption" color="#666" style={{ fontWeight: '500' }}>Skip for now</Typography>
          </TouchableOpacity>

          <Typography variant="caption" style={styles.disclaimer}>
            You can always change these later in your device settings.
          </Typography>
        </View>
      </SafeAreaView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    padding: 24,
    paddingTop: 40,
  },
  title: {
    marginBottom: 12,
  },
  subtitle: {
    color: '#666',
    lineHeight: 22,
  },
  scroll: {
    flex: 1,
    paddingHorizontal: 24,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  iconContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#f8f8f8',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  content: {
    flex: 1,
  },
  grantBtn: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#f0f7ff',
  },
  grantedBtn: {
    backgroundColor: '#e8f5e9',
  },
  blockedBtn: {
    backgroundColor: '#ffebee',
  },
  footer: {
    padding: 24,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  mainBtn: {
    backgroundColor: '#007AFF',
    height: 50,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  disabledBtn: {
    backgroundColor: '#ccc',
  },
  skipBtn: {
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  disclaimer: {
    textAlign: 'center',
    color: '#999',
    marginTop: 8,
  },
});

export default PermissionGate;
