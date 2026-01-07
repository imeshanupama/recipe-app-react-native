import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, SafeAreaView, Pressable } from 'react-native';
import { Stack, useRouter } from 'expo-router';
import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';
import { useUser } from '@/context/UserContext';
import { Trash2, ArrowLeft, Plus } from 'lucide-react-native';
import Animated, { FadeIn, Layout } from 'react-native-reanimated';

export default function ShoppingListScreen() {
    const colorScheme = useColorScheme();
    const theme = Colors[colorScheme ?? 'light'];
    const router = useRouter();
    const { shoppingList, removeFromShoppingList, clearShoppingList } = useUser();

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
            <Stack.Screen options={{ headerShown: false }} />

            {/* Header */}
            <View style={styles.header}>
                <Pressable onPress={() => router.back()} style={styles.backBtn}>
                    <ArrowLeft size={24} color={theme.text} />
                </Pressable>
                <Text style={[styles.title, { color: theme.text }]}>Shopping List 🛒</Text>
                <View style={{ width: 24 }} />
            </View>

            <FlatList
                data={shoppingList}
                keyExtractor={(item, index) => `${item}-${index}`} // Simple unique key
                contentContainerStyle={styles.listContent}
                renderItem={({ item, index }) => (
                    <Animated.View
                        entering={FadeIn}
                        layout={Layout.springify()}
                        style={[styles.itemRow, { backgroundColor: theme.surface }]}
                    >
                        <Text style={[styles.itemText, { color: theme.text }]}>{item}</Text>
                        <Pressable onPress={() => removeFromShoppingList(item)} style={styles.deleteBtn}>
                            <Trash2 size={20} color="#EF4444" />
                        </Pressable>
                    </Animated.View>
                )}
                ListEmptyComponent={() => (
                    <View style={styles.emptyState}>
                        <Text style={[styles.emptyText, { color: theme.tabIconDefault }]}>
                            Your list is empty. Add ingredients from recipes!
                        </Text>
                    </View>
                )}
                ListFooterComponent={() => (
                    shoppingList.length > 0 ? (
                        <Pressable
                            onPress={clearShoppingList}
                            style={[styles.clearBtn, { borderColor: theme.border }]}
                        >
                            <Text style={styles.clearText}>Clear All</Text>
                        </Pressable>
                    ) : null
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
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 20,
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(0,0,0,0.05)',
    },
    backBtn: {
        padding: 8,
    },
    title: {
        fontSize: 20,
        fontWeight: '700',
    },
    listContent: {
        padding: 20,
    },
    itemRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 16,
        borderRadius: 12,
        marginBottom: 10,
    },
    itemText: {
        fontSize: 16,
        fontWeight: '500',
    },
    deleteBtn: {
        padding: 8,
    },
    emptyState: {
        marginTop: 50,
        alignItems: 'center',
    },
    emptyText: {
        fontSize: 16,
        textAlign: 'center',
    },
    clearBtn: {
        marginTop: 20,
        alignSelf: 'center',
        paddingVertical: 10,
        paddingHorizontal: 20,
        borderWidth: 1,
        borderRadius: 20,
    },
    clearText: {
        color: '#EF4444',
        fontWeight: '600',
    },
});
