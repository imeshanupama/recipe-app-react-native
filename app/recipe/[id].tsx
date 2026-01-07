import React from 'react';
import { View, Text, StyleSheet, Image, ScrollView, Pressable, SafeAreaView, Share } from 'react-native';
import { useLocalSearchParams, useRouter, Stack } from 'expo-router';
import { ArrowLeft, Clock, Flame, Star, CheckCircle, Share2 as ShareIcon } from 'lucide-react-native';
import Colors from '@/constants/Colors';
import { recipes } from '@/data/recipes';
import { useColorScheme } from '@/components/useColorScheme';
import { useUser } from '@/context/UserContext';

export default function RecipeDetailScreen() {
    const { id } = useLocalSearchParams();
    const router = useRouter();
    const colorScheme = useColorScheme();
    const theme = Colors[colorScheme ?? 'light'];
    const { addToShoppingList } = useUser();

    const recipe = recipes.find((r) => r.id === id);

    if (!recipe) {
        return (
            <View style={[styles.container, styles.centered, { backgroundColor: theme.background }]}>
                <Text style={{ color: theme.text }}>Recipe not found</Text>
            </View>
        );
    }

    const handleShare = async () => {
        try {
            await Share.share({
                message: `Check out this recipe for ${recipe.name}! \n\n${recipe.description}\n\nSee it in the Chef Imesh App! 👨‍🍳`,
            });
        } catch (error) {
            console.log('Error sharing:', error);
        }
    };

    return (
        <View style={[styles.container, { backgroundColor: theme.background }]}>
            <Stack.Screen options={{ headerShown: false }} />

            {/* Hero Image */}
            <View style={styles.imageContainer}>
                <Image source={{ uri: recipe.image }} style={styles.image} />
                <Pressable
                    style={[styles.backButton, { backgroundColor: theme.background }]}
                    onPress={() => router.back()}
                >
                    <ArrowLeft size={24} color={theme.text} />
                </Pressable>

                <Pressable
                    style={[styles.shareButton, { backgroundColor: theme.background }]}
                    onPress={handleShare}
                >
                    <ShareIcon size={20} color={theme.text} />
                </Pressable>
            </View>

            <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
                {/* Header Info */}
                <View style={styles.headerInfo}>
                    <Text style={[styles.title, { color: theme.text }]}>{recipe.name}</Text>

                    <View style={styles.statsRow}>
                        <View style={[styles.stat, { backgroundColor: theme.surface }]}>
                            <Star size={16} color="#F59E0B" fill="#F59E0B" />
                            <Text style={[styles.statText, { color: theme.text }]}>{recipe.rating}</Text>
                        </View>
                        <View style={[styles.stat, { backgroundColor: theme.surface }]}>
                            <Clock size={16} color={theme.icon} />
                            <Text style={[styles.statText, { color: theme.text }]}>{recipe.time}</Text>
                        </View>
                        <View style={[styles.stat, { backgroundColor: theme.surface }]}>
                            <Flame size={16} color={theme.icon} />
                            <Text style={[styles.statText, { color: theme.text }]}>{recipe.calories}</Text>
                        </View>
                    </View>

                    <Text style={[styles.description, { color: theme.tabIconDefault }]}>{recipe.description}</Text>
                </View>

                {/* Ingredients */}
                <View style={styles.section}>
                    <Text style={[styles.sectionTitle, { color: theme.text }]}>Ingredients ({recipe.ingredients.length})</Text>
                    {recipe.ingredients.map((ingredient, index) => (
                        <View key={index} style={[styles.ingredientRow, { backgroundColor: theme.surface }]}>
                            <View style={styles.bullet} />
                            <Text style={[styles.ingredientText, { color: theme.text }]}>{ingredient}</Text>
                        </View>
                    ))}
                    <Pressable
                        style={({ pressed }) => [styles.addToCartBtn, { opacity: pressed ? 0.7 : 1, backgroundColor: theme.surface }]}
                        onPress={() => addToShoppingList(recipe.ingredients)}
                    >
                        <Text style={[styles.addToCartText, { color: theme.tint }]}>+ Add to Shopping List 🛒</Text>
                    </Pressable>
                </View>

                {/* Instructions */}
                <View style={styles.section}>
                    <Text style={[styles.sectionTitle, { color: theme.text }]}>Instructions</Text>
                    {recipe.steps.map((step, index) => (
                        <View key={index} style={styles.stepRow}>
                            <View style={[styles.stepNumber, { backgroundColor: theme.tint }]}>
                                <Text style={styles.stepNumberText}>{index + 1}</Text>
                            </View>
                            <Text style={[styles.stepText, { color: theme.text }]}>{step}</Text>
                        </View>
                    ))}
                </View>
            </ScrollView>

            {/* Floating Action Button (Example: Start Cooking or Favorite) */}
            <View style={[styles.footer, { backgroundColor: theme.background, borderColor: theme.border }]}>
                <Pressable
                    style={[styles.primaryButton, { backgroundColor: theme.tint }]}
                    onPress={() => router.push(`/recipe/cook/${id}`)}
                >
                    <Text style={styles.primaryButtonText}>Start Cooking 👨‍🍳</Text>
                </Pressable>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    centered: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    imageContainer: {
        height: 300,
        width: '100%',
        position: 'relative',
    },
    image: {
        width: '100%',
        height: '100%',
        resizeMode: 'cover',
    },
    backButton: {
        position: 'absolute',
        top: 50,
        left: 20,
        padding: 8,
        borderRadius: 20,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 5,
        elevation: 3,
    },
    shareButton: {
        position: 'absolute',
        top: 50,
        right: 20,
        padding: 10,
        borderRadius: 20,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 5,
        elevation: 3,
    },
    content: {
        paddingBottom: 100,
    },
    headerInfo: {
        padding: 20,
    },
    title: {
        fontSize: 26,
        fontWeight: '800',
        marginBottom: 12,
    },
    statsRow: {
        flexDirection: 'row',
        gap: 12,
        marginBottom: 16,
    },
    stat: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 20,
        gap: 6,
    },
    statText: {
        fontWeight: '600',
        fontSize: 14,
    },
    description: {
        fontSize: 16,
        lineHeight: 24,
    },
    section: {
        paddingHorizontal: 20,
        marginBottom: 24,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: '700',
        marginBottom: 16,
    },
    ingredientRow: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 12,
        borderRadius: 12,
        marginBottom: 8,
    },
    bullet: {
        width: 6,
        height: 6,
        borderRadius: 3,
        backgroundColor: '#10B981',
        marginRight: 12,
    },
    ingredientText: {
        fontSize: 16,
        fontWeight: '500',
    },
    addToCartBtn: {
        marginTop: 12,
        padding: 12,
        borderRadius: 12,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: 'rgba(0,0,0,0.05)',
    },
    addToCartText: {
        fontSize: 15,
        fontWeight: '600',
    },
    stepRow: {
        flexDirection: 'row',
        marginBottom: 20,
    },
    stepNumber: {
        width: 30,
        height: 30,
        borderRadius: 15,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 16,
    },
    stepNumberText: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 14,
    },
    stepText: {
        fontSize: 16,
        lineHeight: 24,
        flex: 1,
        marginTop: 2,
    },
    footer: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        padding: 20,
        borderTopWidth: 1,
        paddingBottom: 40,
    },
    primaryButton: {
        paddingVertical: 16,
        borderRadius: 16,
        alignItems: 'center',
    },
    primaryButtonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: '700',
    },
});
