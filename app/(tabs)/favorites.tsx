import React from 'react';
import { View, Text, StyleSheet, FlatList, SafeAreaView } from 'react-native';
import { Stack } from 'expo-router';
import Colors from '@/constants/Colors';
import { recipes } from '@/data/recipes';
import RecipeCard from '@/components/RecipeCard';
import { useColorScheme } from '@/components/useColorScheme';
import { Heart } from 'lucide-react-native';

export default function FavoritesScreen() {
    const colorScheme = useColorScheme();
    const theme = Colors[colorScheme ?? 'light'];

    // Mock favorites: IDs 1 and 4
    const favoriteRecipes = recipes.filter(r => ['1', '4'].includes(r.id));

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
            <Stack.Screen options={{ headerShown: false }} />

            <View style={styles.header}>
                <Text style={[styles.title, { color: theme.text }]}>Favorites</Text>
            </View>

            <FlatList
                data={favoriteRecipes}
                keyExtractor={(item) => item.id}
                renderItem={({ item, index }) => <RecipeCard recipe={item} index={index} />}
                contentContainerStyle={styles.list}
                ListEmptyComponent={() => (
                    <View style={styles.emptyState}>
                        <Heart size={64} color={theme.tabIconDefault} />
                        <Text style={[styles.emptyText, { color: theme.tabIconDefault }]}>
                            No favorites yet
                        </Text>
                    </View>
                )}
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    header: {
        padding: 20,
        paddingBottom: 10,
    },
    title: {
        fontSize: 32,
        fontWeight: '800',
    },
    list: {
        padding: 20,
        paddingBottom: 100,
    },
    emptyState: {
        marginTop: 100,
        alignItems: 'center',
        gap: 16,
    },
    emptyText: {
        fontSize: 18,
        fontWeight: '500',
    },
});
