import React, { useState } from 'react';
import { StyleSheet, View, Text, FlatList, SafeAreaView, Platform } from 'react-native';
import { Stack } from 'expo-router';
import Colors from '@/constants/Colors';
import { categories } from '@/data/recipes';
import CategoryPills from '@/components/CategoryPills';
import RecipeCard from '@/components/RecipeCard';
import { useColorScheme } from '@/components/useColorScheme';
import { useUser } from '@/context/UserContext';
import Animated, { FadeInDown } from 'react-native-reanimated';

export default function HomeScreen() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? 'light'];
  const { userName, allRecipes } = useUser();

  const filteredRecipes = selectedCategory === 'All'
    ? allRecipes
    : allRecipes.filter(r => r.category === selectedCategory);

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <Stack.Screen options={{ headerShown: false }} />

      <View style={styles.header}>
        <Text style={[styles.greeting, { color: theme.tabIconDefault }]}>Good Morning,</Text>
        <Text style={[styles.username, { color: theme.text }]}>{userName} 👋</Text>
      </View>

      <View style={{ height: 70, marginBottom: 10 }}>
        <CategoryPills
          categories={categories}
          selected={selectedCategory}
          onSelect={setSelectedCategory}
        />
      </View>

      <FlatList
        data={filteredRecipes}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => (
          <Animated.View entering={FadeInDown.delay(index * 100).springify()}>
            <RecipeCard recipe={item} index={index} />
          </Animated.View>
        )}
        contentContainerStyle={styles.recipeList}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={() => (
          <Text style={[styles.sectionTitle, { color: theme.text }]}>
            {selectedCategory === 'All' ? 'Trending Now 🔥' : `${selectedCategory} Recipes`}
          </Text>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: Platform.OS === 'android' ? 30 : 0,
  },
  header: {
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 10,
  },
  greeting: {
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  username: {
    fontSize: 26, // Slightly smaller to fit long name if needed, or keep 28
    fontWeight: '800',
    marginTop: 6,
    letterSpacing: -0.5,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 20,
    marginTop: 10,
    letterSpacing: 0.5,
  },
  recipeList: {
    padding: 24,
    paddingTop: 10,
    paddingBottom: 100, // Extra padding for tab bar
  },
});
