import React from 'react';
import { StyleSheet, View, ViewStyle, TouchableOpacity } from 'react-native';
import Theme from '../../theme/Theme';

interface AppCardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  onPress?: () => void;
  padding?: number;
  elevation?: keyof typeof Theme.SHADOWS;
  bordered?: boolean;
}

const AppCard: React.FC<AppCardProps> = ({
  children,
  style,
  onPress,
  padding = Theme.SPACING.lg,
  elevation = 'small',
  bordered = true,
}) => {
  const Container = onPress ? TouchableOpacity : View;

  return (
    <Container
      style={[
        styles.card,
        Theme.SHADOWS[elevation],
        bordered && styles.bordered,
        { padding },
        style
      ]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      {children}
    </Container>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: Theme.COLORS.surface,
    borderRadius: Theme.RADII.lg,
    width: '100%',
  },
  bordered: {
    borderWidth: 1,
    borderColor: Theme.COLORS.border,
  },
});

export default AppCard;
