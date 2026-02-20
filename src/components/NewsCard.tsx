import React from 'react';
import { StyleSheet, View, TouchableOpacity, Linking, Image } from 'react-native';
import Typography from './Typography';
import AppCard from './common/AppCard';
import { NewsArticle } from '../api/newsApi';
import Theme from '../theme/Theme';

interface NewsCardProps {
    article: NewsArticle;
}

const NewsCard: React.FC<NewsCardProps> = ({ article }) => {
    const handlePress = () => {
        if (article.link) {
            Linking.openURL(article.link);
        }
    };

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        const now = new Date();
        const diffMs = now.getTime() - date.getTime();
        const diffHours = Math.floor(diffMs / (1000 * 60 * 60));

        if (diffHours < 1) return 'Just now';
        if (diffHours < 24) return `${diffHours}h ago`;
        const diffDays = Math.floor(diffHours / 24);
        if (diffDays < 7) return `${diffDays}d ago`;
        return date.toLocaleDateString();
    };

    return (
        <TouchableOpacity onPress={handlePress} activeOpacity={0.7}>
            <AppCard style={styles.card} padding={0}>
                {article.image_url && (
                    <Image
                        source={{ uri: article.image_url }}
                        style={styles.image}
                        resizeMode="cover"
                    />
                )}
                <View style={styles.content}>
                    <Typography variant="h3" style={styles.title} numberOfLines={2}>
                        {article.title}
                    </Typography>
                    {article.description && (
                        <Typography variant="body" style={styles.description} numberOfLines={3}>
                            {article.description}
                        </Typography>
                    )}
                    <View style={styles.meta}>
                        <Typography variant="caption" style={styles.source}>
                            {article.source_id}
                        </Typography>
                        <Typography variant="caption" style={styles.date}>
                            {formatDate(article.pubDate)}
                        </Typography>
                    </View>
                </View>
            </AppCard>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    card: {
        marginBottom: Theme.SPACING.lg,
        overflow: 'hidden',
    },
    image: {
        width: '100%',
        height: 200,
        backgroundColor: Theme.COLORS.gray200,
    },
    content: {
        padding: Theme.SPACING.lg,
    },
    title: {
        marginBottom: Theme.SPACING.sm,
        color: Theme.COLORS.textMain,
    },
    description: {
        marginBottom: Theme.SPACING.md,
        color: Theme.COLORS.gray600,
        lineHeight: 20,
    },
    meta: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    source: {
        color: Theme.COLORS.primary,
        fontWeight: Theme.TYPOGRAPHY.weight.medium,
    },
    date: {
        color: Theme.COLORS.textMuted,
    },
});

export default NewsCard;
