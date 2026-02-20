import React, { useState } from 'react';
import { StyleSheet, View, ActivityIndicator, ViewStyle, ImageStyle } from 'react-native';
import { NitroImage, NitroImageProps } from 'react-native-nitro-image';

interface AppImageProps extends Omit<NitroImageProps, 'image'> {
  source: string | number;
  containerStyle?: ViewStyle;
  imageStyle?: ImageStyle;
  showLoading?: boolean;
}

const AppImage: React.FC<AppImageProps> = ({
  source,
  containerStyle,
  imageStyle,
  showLoading = true,
  ...props
}) => {
  const [isLoading] = useState(false);
  const [hasError] = useState(false);

  // Handle local images (numbers) vs remote sources
  const imageSource = typeof source === 'number' ? source : { url: source };

  return (
    <View style={[styles.container, containerStyle]}>
      <NitroImage
        {...props}
        image={imageSource}
        style={[styles.image, imageStyle] as any}
      />

      {showLoading && isLoading && (
        <View style={styles.overlay}>
          <ActivityIndicator color="#007AFF" />
        </View>
      )}

      {hasError && (
        <View style={[styles.overlay, styles.errorContainer]}>
          <View style={styles.placeholder} />
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
    backgroundColor: '#f0f0f0',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(240, 240, 240, 0.5)',
  },
  errorContainer: {
    backgroundColor: '#f8f8f8',
  },
  placeholder: {
    width: 40,
    height: 40,
    backgroundColor: '#ddd',
    borderRadius: 8,
  },
});

export default AppImage;
