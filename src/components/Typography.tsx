import { Text, TextStyle, StyleSheet, TextProps, StyleProp } from 'react-native';
import { EnrichedMarkdownText } from 'react-native-enriched-markdown';
import Theme from '../theme/Theme';

type TypographyVariant =
  | 'h1'
  | 'h2'
  | 'h3'
  | 'body'
  | 'bodyBold'
  | 'caption'
  | 'button';

interface TypographyProps extends TextProps {
  variant?: TypographyVariant;
  style?: StyleProp<TextStyle>;
  color?: string;
  markdown?: string;
}

const Typography: React.FC<TypographyProps> = ({
  variant = 'body',
  color,
  style,
  children,
  markdown,
  ...props
}) => {
  const getVariantStyle = () => {
    switch (variant) {
      case 'h1':
        return styles.h1;
      case 'h2':
        return styles.h2;
      case 'h3':
        return styles.h3;
      case 'bodyBold':
        return styles.bodyBold;
      case 'caption':
        return styles.caption;
      case 'button':
        return styles.button;
      case 'body':
      default:
        return styles.body;
    }
  };

  const variantStyle = getVariantStyle();

  if (markdown) {
    const flattenedStyle = StyleSheet.flatten([variantStyle, color ? { color } : {}, style]) as TextStyle;
    return (
      <EnrichedMarkdownText
        markdown={markdown}
        containerStyle={flattenedStyle}
        markdownStyle={{
          paragraph: {
            fontFamily: flattenedStyle.fontFamily,
            fontSize: flattenedStyle.fontSize,
            color: (flattenedStyle.color as string) || color,
          }
        }}
      />
    );
  }

  return (
    <Text
      style={[variantStyle, color ? { color } : {}, style]}
      {...props}
    >
      {children}
    </Text>
  );
};

const styles = StyleSheet.create({
  h1: {
    fontFamily: Theme.TYPOGRAPHY.fontFamily.heading,
    fontSize: Theme.TYPOGRAPHY.size.h1,
    fontWeight: Theme.TYPOGRAPHY.weight.bold,
    color: Theme.COLORS.textMain,
  },
  h2: {
    fontFamily: Theme.TYPOGRAPHY.fontFamily.heading,
    fontSize: Theme.TYPOGRAPHY.size.h2,
    fontWeight: Theme.TYPOGRAPHY.weight.bold,
    color: Theme.COLORS.textMain,
  },
  h3: {
    fontFamily: Theme.TYPOGRAPHY.fontFamily.heading,
    fontSize: Theme.TYPOGRAPHY.size.h3,
    fontWeight: Theme.TYPOGRAPHY.weight.bold,
    color: Theme.COLORS.textMain,
  },
  body: {
    fontFamily: Theme.TYPOGRAPHY.fontFamily.body,
    fontSize: Theme.TYPOGRAPHY.size.body,
    color: Theme.COLORS.gray700,
  },
  bodyBold: {
    fontFamily: Theme.TYPOGRAPHY.fontFamily.body,
    fontSize: Theme.TYPOGRAPHY.size.body,
    fontWeight: Theme.TYPOGRAPHY.weight.bold,
    color: Theme.COLORS.gray700,
  },
  caption: {
    fontFamily: Theme.TYPOGRAPHY.fontFamily.body,
    fontSize: Theme.TYPOGRAPHY.size.caption,
    color: Theme.COLORS.textSecondary,
  },
  button: {
    fontFamily: Theme.TYPOGRAPHY.fontFamily.body,
    fontSize: Theme.TYPOGRAPHY.size.body,
    fontWeight: Theme.TYPOGRAPHY.weight.medium,
    color: Theme.COLORS.white,
  },
});

export default Typography;
