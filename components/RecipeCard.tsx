import React from 'react';
import { View, Text, StyleSheet, Image, Pressable, Platform } from 'react-native';
import { Star, Clock, Flame } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Colors from '@/constants/Colors';
import { Link } from 'expo-router';
// import { BlurView } from 'expo-blur'; // BlurView can be heavy on Android, use with caution or fallback

interface Recipe {
    id: string;
    name: string;
    image: string;
    rating: number;
    time: string;
    difficulty: string;
    calories: string;
    category: string;
}

export default function RecipeCard({ recipe, index }: { recipe: Recipe; index: number }) {
    // Simple staggered animation effect hook could go here

    return (
        <Link href={`/recipe/${recipe.id}`} asChild>
            <Pressable style={({ pressed }) => [styles.container, pressed && styles.pressed]}>
                <View style={styles.imageContainer}>
                    <Image source={{ uri: recipe.image }} style={styles.image} />

                    {/* Gradient Overlay */}
                    <LinearGradient
                        colors={['transparent', 'rgba(0,0,0,0.8)']}
                        style={styles.gradient}
                    />

                    {/* Cuisine Badge */}
                    <View style={styles.cuisineBadge}>
                        <Text style={styles.cuisineText}>{recipe.category}</Text>
                    </View>

                    <View style={styles.badge}>
                        <Star size={12} color="#F59E0B" fill="#F59E0B" />
                        <Text style={styles.rating}>{recipe.rating}</Text>
                    </View>
                </View>
                <View style={styles.content}>
                    <Text style={styles.title} numberOfLines={1}>{recipe.name}</Text>
                    <View style={styles.details}>
                        <View style={styles.detailItem}>
                            <Clock size={14} color={Colors.light.icon} />
                            <Text style={styles.detailText}>{recipe.time}</Text>
                        </View>
                        <View style={styles.detailItem}>
                            <Flame size={14} color={Colors.light.icon} />
                            <Text style={styles.detailText}>{recipe.calories}</Text>
                        </View>
                    </View>
                </View>
            </Pressable>
        </Link>
    );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#fff', // Use themed color in real usage or stick to card color
        borderRadius: 24, // More rounded
        marginBottom: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.12,
        shadowRadius: 16,
        elevation: 8,
        overflow: 'hidden',
        width: '100%',
        // width: 280 for horizontal scrolling cards
    },
    pressed: {
        opacity: 0.95,
        transform: [{ scale: 0.98 }],
    },
    imageContainer: {
        height: 220, // Taller image
        width: '100%',
        position: 'relative',
    },
    image: {
        width: '100%',
        height: '100%',
        resizeMode: 'cover',
    },
    gradient: {
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 0,
        height: 100,
    },
    cuisineBadge: {
        position: 'absolute',
        top: 16,
        left: 16,
        backgroundColor: 'rgba(255, 255, 255, 0.95)',
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: 12,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    cuisineText: {
        fontSize: 12,
        fontWeight: '700',
        color: '#11181C',
    },
    badge: {
        position: 'absolute',
        top: 16,
        right: 16,
        backgroundColor: 'rgba(0,0,0,0.6)',
        paddingHorizontal: 8,
        paddingVertical: 6,
        borderRadius: 12,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
    rating: {
        color: '#fff',
        fontSize: 12,
        fontWeight: 'bold',
    },
    content: {
        padding: 16,
        paddingTop: 12,
    },
    title: {
        fontSize: 18,
        fontWeight: '800',
        marginBottom: 8,
        color: '#11181C',
        letterSpacing: 0.5,
    },
    details: {
        flexDirection: 'row',
        gap: 16,
    },
    detailItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    detailText: {
        color: '#687076',
        fontSize: 13,
        fontWeight: '500',
    },
});
