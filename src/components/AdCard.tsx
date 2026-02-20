import { StyleSheet, View, TouchableOpacity } from 'react-native';
import Typography from './Typography';
import Theme from '../theme/Theme';

const AdCard = () => {
  return (
    <View style={styles.card}>
      <Typography variant="caption" style={styles.adLabel}>Sponsored</Typography>
      <View style={styles.content}>
        <View style={styles.imagePlaceholder} />
        <View style={styles.details}>
          <Typography variant="h3" style={styles.brand}>Local Bakers Co.</Typography>
          <Typography variant="caption" style={styles.tagline}>Fresh bread delivered to your doorstep in Jubilee Hills!</Typography>
          <TouchableOpacity style={styles.cta}>
            <Typography variant="caption" color={Theme.COLORS.white} style={{ fontWeight: Theme.TYPOGRAPHY.weight.bold }}>Order Now</Typography>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fffbe6', // Soft ad background, can keep or add to theme
    borderRadius: Theme.RADII.md,
    padding: Theme.SPACING.md,
    marginBottom: Theme.SPACING.lg,
    borderWidth: 1,
    borderColor: '#ffe58f',
  },
  adLabel: {
    fontSize: 10,
    color: '#856404',
    fontWeight: Theme.TYPOGRAPHY.weight.bold,
    marginBottom: Theme.SPACING.sm,
    textTransform: 'uppercase',
  },
  content: {
    flexDirection: 'row',
  },
  imagePlaceholder: {
    width: 60,
    height: 60,
    borderRadius: Theme.RADII.sm,
    backgroundColor: '#ffe58f',
    marginRight: Theme.SPACING.md,
  },
  details: {
    flex: 1,
  },
  brand: {
    fontSize: Theme.TYPOGRAPHY.size.body,
    fontWeight: Theme.TYPOGRAPHY.weight.bold,
    color: Theme.COLORS.textMain,
  },
  tagline: {
    fontSize: Theme.TYPOGRAPHY.size.caption,
    color: Theme.COLORS.gray600,
    marginTop: 2,
    marginBottom: Theme.SPACING.sm,
  },
  cta: {
    backgroundColor: '#856404',
    paddingHorizontal: Theme.SPACING.md,
    paddingVertical: Theme.SPACING.xs,
    borderRadius: Theme.RADII.sm,
    alignSelf: 'flex-start',
  },
  ctaText: {
    color: Theme.COLORS.white,
    fontSize: Theme.TYPOGRAPHY.size.caption,
    fontWeight: Theme.TYPOGRAPHY.weight.bold,
  },
});

export default AdCard;
