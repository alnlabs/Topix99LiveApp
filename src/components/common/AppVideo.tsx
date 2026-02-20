import React, { useState, useRef } from 'react';
import {
  StyleSheet,
  View,
  TouchableOpacity,
  ActivityIndicator,
  ViewStyle
} from 'react-native';
import Video from 'react-native-video';
import Typography from '../Typography';

type AppVideoProps = any & {
  containerStyle?: ViewStyle;
  showControls?: boolean;
};

const AppVideo: React.FC<AppVideoProps> = ({
  containerStyle,
  showControls = true,
  ...props
}) => {
  const [isLoading, setIsLoading] = useState(true);
  const [isPaused, setIsPaused] = useState(true);
  const [hasError, setHasError] = useState(false);
  const videoRef = useRef<any>(null);

  const togglePlay = () => {
    setIsPaused(!isPaused);
  };

  return (
    <View style={[styles.container, containerStyle]}>
      <Video
        {...props}
        ref={videoRef}
        style={styles.video}
        paused={isPaused}
        onLoadStart={() => setIsLoading(true)}
        onLoad={() => setIsLoading(false)}
        onError={() => {
          setIsLoading(false);
          setHasError(true);
        }}
        repeat={true}
        resizeMode="cover"
      />

      {isLoading && (
        <View style={styles.overlay}>
          <ActivityIndicator color="#fff" size="large" />
        </View>
      )}

      {hasError && (
        <View style={[styles.overlay, styles.errorOverlay]}>
          <Typography color="#fff">Failed to load video</Typography>
        </View>
      )}

      {showControls && !isLoading && !hasError && (
        <TouchableOpacity style={styles.controlOverlay} onPress={togglePlay}>
          {isPaused && (
            <View style={styles.playButton}>
              <Typography style={{ fontSize: 32 }}>▶️</Typography>
            </View>
          )}
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#000',
    overflow: 'hidden',
    borderRadius: 12,
  },
  video: {
    width: '100%',
    height: '100%',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.3)',
  },
  errorOverlay: {
    backgroundColor: '#333',
  },
  controlOverlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
  },
  playButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default AppVideo;
