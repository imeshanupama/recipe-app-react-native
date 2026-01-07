import React, { useState, useMemo } from 'react';
import { View, Text, StyleSheet, FlatList, SafeAreaView, Pressable, ScrollView } from 'react-native';
import { Stack } from 'expo-router';
import Colors from '@/constants/Colors';
import RecipeCard from '@/components/RecipeCard';
import { useColorScheme } from '@/components/useColorScheme';
import { Carrot, Check, ChefHat } from 'lucide-react-native';
import { useUser } from '@/context/UserContext'; // Add import

export default function FridgeScreen() {
    const colorScheme = useColorScheme();
    const theme = Colors[colorScheme ?? 'light'];
    const [selectedIngredients, setSelectedIngredients] = useState<string[]>([]);
    const { allRecipes } = useUser(); // Get recipes

    // Extract all unique ingredients from recipes
    const allIngredients = useMemo(() => {
        const ingredients = new Set<string>();
        // Use allRecipes instead of static recipes to include custom ones
        allRecipes.forEach(r => {
            r.ingredients.forEach(i => ingredients.add(i));
        });
        return Array.from(ingredients).sort();
    }, [allRecipes]);

    // Filter recipes based on selected ingredients
    // Strategy: Show recipes that contain ANY of the selected ingredients, 
    // sorted by how many ingredients match.
    const matchedRecipes = useMemo(() => {
        if (selectedIngredients.length === 0) return [];

        return allRecipes
            .map(recipe => {
                const matchCount = recipe.ingredients.filter(i => selectedIngredients.includes(i)).length;
                return { ...recipe, matchCount };
            })
            .filter(r => r.matchCount > 0)
            .sort((a, b) => b.matchCount - a.matchCount);
    }, [selectedIngredients, allRecipes]);

    const toggleIngredient = (ingredient: string) => {
        setSelectedIngredients(prev =>
            prev.includes(ingredient)
                ? prev.filter(i => i !== ingredient)
                : [...prev, ingredient]
        );
    };

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
            <Stack.Screen options={{ headerShown: false }} />

            <View style={styles.header}>
                <Text style={[styles.title, { color: theme.text }]}>What's in your fridge? 🥕</Text>
                <Text style={[styles.subtitle, { color: theme.tabIconDefault }]}>
                    Select ingredients you have to find recipes.
                </Text>
            </View>

            <View style={styles.content}>
                {/* Ingredient Selector */}
                <View style={styles.selectorContainer}>
                    <Text style={[styles.sectionHeader, { color: theme.text }]}>Ingredients</Text>
                    <ScrollView style={styles.ingredientsList} contentContainerStyle={styles.ingredientsContent}>
                        <View style={styles.chipContainer}>
                            {allIngredients.map((item) => {
                                const isSelected = selectedIngredients.includes(item);
                                return (
                                    <Pressable
                                        key={item}
                                        onPress={() => toggleIngredient(item)}
                                        style={[
                                            styles.chip,
                                            { backgroundColor: isSelected ? theme.tint : theme.surface, borderColor: theme.border }
                                        ]}
                                    >
                                        <Text style={[
                                            styles.chipText,
                                            { color: isSelected ? '#fff' : theme.text }
                                        ]}>
                                            {item}
                                        </Text>
                                        {isSelected && <Check size={14} color="#fff" />}
                                    </Pressable>
                                )
                            })}
                        </View>
                    </ScrollView>
                </View>

                {/* Results List */}
                <View style={styles.resultsContainer}>
                    <Text style={[styles.sectionHeader, { color: theme.text }]}>
                        Matching Recipes ({matchedRecipes.length})
                    </Text>

                    <FlatList
                        data={matchedRecipes}
                        keyExtractor={(item) => item.id}
                        renderItem={({ item, index }) => <RecipeCard recipe={item} index={index} />}
                        contentContainerStyle={styles.listContent}
                        ListEmptyComponent={() => (
                            <View style={styles.emptyState}>
                                <ChefHat size={48} color={theme.tabIconDefault} />
                                <Text style={[styles.emptyText, { color: theme.tabIconDefault }]}>
                                    {selectedIngredients.length === 0
                                        ? "Select ingredients to see magic!"
                                        : "No matching recipes found."}
                                </Text>
                            </View>
                        )}
                    />
                </View>
            </View>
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
        fontSize: 28,
        fontWeight: '800',
        marginBottom: 8,
    },
    subtitle: {
        fontSize: 16,
    },
    content: {
        flex: 1,
    },
    selectorContainer: {
        height: 200, // Fixed height for ingredients selector
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
    },
    sectionHeader: {
        fontSize: 18,
        fontWeight: '700',
        paddingHorizontal: 20,
        marginBottom: 10,
    },
    ingredientsList: {
        flex: 1,
    },
    ingredientsContent: {
        paddingHorizontal: 20,
        paddingBottom: 20,
    },
    chipContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
    },
    chip: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
        borderWidth: 1,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    chipText: {
        fontSize: 14,
        fontWeight: '500',
    },
    resultsContainer: {
        flex: 1,
        paddingTop: 20,
    },
    listContent: {
        padding: 20,
        paddingBottom: 100,
    },
    emptyState: {
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 50,
        gap: 16,
    },
    emptyText: {
        fontSize: 16,
        fontWeight: '500',
    },
});
