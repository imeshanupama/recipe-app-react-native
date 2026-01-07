import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, SafeAreaView } from 'react-native';
import { Stack } from 'expo-router';
import Colors from '@/constants/Colors';
import { recipes } from '@/data/recipes';
import SearchBar from '@/components/SearchBar';
import RecipeCard from '@/components/RecipeCard';
import { useColorScheme } from '@/components/useColorScheme';

export default function SearchScreen() {
    const [query, setQuery] = useState('');
    const colorScheme = useColorScheme();
    const theme = Colors[colorScheme ?? 'light'];

    const filteredRecipes = recipes.filter(r =>
        r.name.toLowerCase().includes(query.toLowerCase()) ||
        r.ingredients.some(i => i.toLowerCase().includes(query.toLowerCase()))
    );

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
            <Stack.Screen options={{ headerShown: false }} />

            <View style={styles.header}>
                <Text style={[styles.title, { color: theme.text }]}>Discover</Text>
                <SearchBar value={query} onChangeText={setQuery} />
            </View>

            <FlatList
                data={filteredRecipes}
                keyExtractor={(item) => item.id}
                renderItem={({ item, index }) => <RecipeCard recipe={item} index={index} />}
                contentContainerStyle={styles.list}
                ListEmptyComponent={() => (
                    <View style={styles.emptyState}>
                        <Text style={[styles.emptyText, { color: theme.tabIconDefault }]}>
                            No recipes found for "{query}"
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
        marginBottom: 16,
    },
    list: {
        padding: 20,
        paddingBottom: 100,
    },
    emptyState: {
        marginTop: 50,
        alignItems: 'center',
    },
    emptyText: {
        fontSize: 16,
    },
});
