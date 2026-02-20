import React, { useState } from 'react';
import { StyleSheet, View, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import { summarizeContent } from '../services/AIService';
import Typography from './Typography';
import { useSubscriptionStore } from '../store/subscriptionStore';
import { isFeatureEnabled } from '../config/AppConfig';
import Theme from '../theme/Theme';
import AppCard from './common/AppCard';

interface PostCardProps {
  post: {
    id: string;
    title: string;
    content: string;
    category: string;
    area: string;
    likes_count: number;
    comments_count: number;
  };
}

const PostCard = ({ post }: PostCardProps) => {
  const [summary, setSummary] = useState<string | null>(null);
  const [isSummarizing, setIsSummarizing] = useState(false);
  const { toggleBookmark, isBookmarked } = useSubscriptionStore();
  const bookmarked = isBookmarked(post.id);

  const handleSummarize = async () => {
    setIsSummarizing(true);
    try {
      const result = await summarizeContent({ content: post.content });
      setSummary(result);
    } catch {
      Alert.alert('Error', 'Failed to summarize content');
    } finally {
      setIsSummarizing(false);
    }
  };

  return (
    <AppCard style={styles.card} elevation="small" bordered={false}>
      <View style={styles.header}>
        <View style={styles.categoryBadge}>
          <Typography variant="caption" style={styles.category}>{post.category}</Typography>
        </View>
        {isFeatureEnabled('ENABLE_BOOKMARKS') && (
          <TouchableOpacity
            style={styles.bookmarkBtn}
            onPress={() => toggleBookmark(post.id)}
          >
            <Typography variant="h3" color={bookmarked ? Theme.COLORS.primary : Theme.COLORS.gray400}>
              {bookmarked ? '🔖' : '📑'}
            </Typography>
          </TouchableOpacity>
        )}
      </View>

      <Typography variant="h3" style={styles.title}>{post.title}</Typography>

      <Typography variant="body" style={styles.content} markdown={summary || post.content}>
        {summary && <Typography variant="caption" style={styles.aiBadge}> [AI Summary]</Typography>}
      </Typography>

      {isFeatureEnabled('ENABLE_AI_SUMMARIES') && post.category.toLowerCase().includes('news') && !summary && (
        <TouchableOpacity
          style={styles.summarizeBtn}
          onPress={handleSummarize}
          disabled={isSummarizing}
        >
          {isSummarizing ? (
            <ActivityIndicator size="small" color={Theme.COLORS.primary} />
          ) : (
            <Typography variant="caption" style={styles.summarizeBtnText}>✨ AI Summarize</Typography>
          )}
        </TouchableOpacity>
      )}

      <View style={styles.footer}>
        <View style={styles.locationRow}>
          <Typography style={{ fontSize: 12 }}>📍</Typography>
          <Typography variant="caption" style={styles.area}>{post.area}</Typography>
        </View>

        <View style={styles.actions}>
          {isFeatureEnabled('ENABLE_COMMUNITY') && (
            <>
              <TouchableOpacity style={styles.actionItem}>
                <Typography variant="caption" style={styles.actionText}>🤍 {post.likes_count}</Typography>
              </TouchableOpacity>
              <TouchableOpacity style={styles.actionItem}>
                <Typography variant="caption" style={styles.actionText}>💬 {post.comments_count}</Typography>
              </TouchableOpacity>
            </>
          )}
        </View>
      </View>
    </AppCard>
  );
};

const styles = StyleSheet.create({
  card: {
    marginBottom: Theme.SPACING.lg,
    padding: Theme.SPACING.lg,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Theme.SPACING.sm,
  },
  categoryBadge: {
    backgroundColor: Theme.COLORS.primaryLight,
    paddingHorizontal: Theme.SPACING.sm,
    paddingVertical: Theme.SPACING.xxs,
    borderRadius: Theme.RADII.sm,
  },
  category: {
    color: Theme.COLORS.primary,
    fontWeight: Theme.TYPOGRAPHY.weight.bold,
    textTransform: 'uppercase',
    fontSize: 10,
  },
  bookmarkBtn: {
    padding: Theme.SPACING.xs,
  },
  title: {
    color: Theme.COLORS.textMain,
    marginBottom: Theme.SPACING.xs,
    lineHeight: 24,
  },
  content: {
    color: Theme.COLORS.textSecondary,
    lineHeight: 22,
    marginBottom: Theme.SPACING.md,
  },
  aiBadge: {
    color: Theme.COLORS.primary,
    fontWeight: Theme.TYPOGRAPHY.weight.bold,
  },
  summarizeBtn: {
    paddingVertical: 8,
    paddingHorizontal: Theme.SPACING.md,
    borderRadius: Theme.RADII.md,
    backgroundColor: Theme.COLORS.gray50,
    alignSelf: 'flex-start',
    marginBottom: Theme.SPACING.md,
    borderWidth: 1,
    borderColor: Theme.COLORS.border,
  },
  summarizeBtnText: {
    color: Theme.COLORS.primary,
    fontWeight: Theme.TYPOGRAPHY.weight.medium,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: Theme.SPACING.xs,
    paddingTop: Theme.SPACING.sm,
    borderTopWidth: 1,
    borderTopColor: Theme.COLORS.gray100,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  area: {
    color: Theme.COLORS.textMuted,
    marginLeft: Theme.SPACING.xxs,
  },
  actions: {
    flexDirection: 'row',
  },
  actionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: Theme.SPACING.md,
    padding: Theme.SPACING.xxs,
  },
  actionText: {
    color: Theme.COLORS.textSecondary,
    fontWeight: Theme.TYPOGRAPHY.weight.medium,
  },
});

export default PostCard;
