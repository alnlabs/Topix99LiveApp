import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  TextInput,
  TextInputProps,
  ViewStyle,
  TextStyle,
  Animated
} from 'react-native';
import Typography from '../Typography';
import Theme from '../../theme/Theme';

interface AppInputProps extends TextInputProps {
  label?: string;
  error?: string;
  containerStyle?: ViewStyle;
  inputStyle?: TextStyle;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

const AppInput: React.FC<AppInputProps> = ({
  label,
  error,
  containerStyle,
  inputStyle,
  leftIcon,
  rightIcon,
  onFocus,
  onBlur,
  ...props
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const [focusAnim] = useState(new Animated.Value(0));

  const handleFocus = (e: any) => {
    setIsFocused(true);
    Animated.timing(focusAnim, {
      toValue: 1,
      duration: 200,
      useNativeDriver: false,
    }).start();
    onFocus?.(e);
  };

  const handleBlur = (e: any) => {
    setIsFocused(false);
    Animated.timing(focusAnim, {
      toValue: 0,
      duration: 200,
      useNativeDriver: false,
    }).start();
    onBlur?.(e);
  };

  const borderColor = focusAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [error ? Theme.COLORS.danger : Theme.COLORS.border, Theme.COLORS.primary],
  });

  return (
    <View style={[styles.container, containerStyle]}>
      {label && (
        <Typography variant="caption" style={styles.label} color={isFocused ? Theme.COLORS.primary : Theme.COLORS.textSecondary}>
          {label}
        </Typography>
      )}

      <Animated.View
        style={[
          styles.inputContainer,
          { borderColor },
          isFocused && styles.inputFocused
        ]}
      >
        {leftIcon && <View style={styles.leftIcon}>{leftIcon}</View>}

        <TextInput
          {...props}
          style={[styles.input, inputStyle]}
          onFocus={handleFocus}
          onBlur={handleBlur}
          placeholderTextColor={Theme.COLORS.placeholder}
        />

        {rightIcon && <View style={styles.rightIcon}>{rightIcon}</View>}
      </Animated.View>

      {error && (
        <Typography variant="caption" color={Theme.COLORS.danger} style={styles.errorText}>
          {error}
        </Typography>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: Theme.SPACING.lg,
    width: '100%',
  },
  label: {
    marginBottom: Theme.SPACING.xs + 2,
    fontWeight: Theme.TYPOGRAPHY.weight.medium,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 54,
    borderRadius: Theme.RADII.lg,
    borderWidth: 1.5,
    backgroundColor: Theme.COLORS.white,
    paddingHorizontal: Theme.SPACING.md,
  },
  inputFocused: {
    ...Theme.SHADOWS.small,
    shadowColor: Theme.COLORS.primary,
  },
  input: {
    flex: 1,
    height: '100%',
    color: Theme.COLORS.textMain,
    fontSize: Theme.TYPOGRAPHY.size.body,
    fontFamily: Theme.TYPOGRAPHY.fontFamily.body,
  },
  leftIcon: {
    marginRight: Theme.SPACING.sm + 2,
  },
  rightIcon: {
    marginLeft: Theme.SPACING.sm + 2,
  },
  errorText: {
    marginTop: Theme.SPACING.xs,
  },
});

export default AppInput;
