import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TextInput, Pressable, ScrollView, Switch } from 'react-native';
import { Stack } from 'expo-router';
import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';
import { useUser } from '@/context/UserContext';
import { UserCircle, Heart, ChefHat, Settings, LogOut, Info, Plus } from 'lucide-react-native';
import { Link, useRouter } from 'expo-router';

export default function ProfileScreen() {
    const colorScheme = useColorScheme();
    const theme = Colors[colorScheme ?? 'light'];
    const { userName, setUserName, preferences, togglePreference } = useUser();

    const [isEditing, setIsEditing] = useState(false);
    const [tempName, setTempName] = useState(userName);

    const saveName = () => {
        setUserName(tempName);
        setIsEditing(false);
    };

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
            <Stack.Screen options={{ headerShown: false }} />

            <ScrollView>
                {/* Header Profile Section */}
                <View style={styles.header}>
                    <View style={[styles.avatar, { backgroundColor: theme.tint }]}>
                        <Text style={styles.avatarText}>{userName.charAt(0).toUpperCase()}</Text>
                    </View>

                    <View style={styles.nameContainer}>
                        {isEditing ? (
                            <View style={styles.editRow}>
                                <TextInput
                                    style={[styles.input, { color: theme.text, borderColor: theme.border }]}
                                    value={tempName}
                                    onChangeText={setTempName}
                                    autoFocus
                                />
                                <Pressable onPress={saveName} style={[styles.saveBtn, { backgroundColor: theme.tint }]}>
                                    <Text style={styles.saveBtnText}>Save</Text>
                                </Pressable>
                            </View>
                        ) : (
                            <Pressable onPress={() => { setTempName(userName); setIsEditing(true); }}>
                                <Text style={[styles.name, { color: theme.text }]}>{userName} ✎</Text>
                                <Text style={[styles.subtitle, { color: theme.tabIconDefault }]}>Master Chef</Text>
                            </Pressable>
                        )}
                    </View>
                </View>

                {/* Menu Items */}
                <View style={styles.menu}>
                    <Link href="/add-recipe" asChild>
                        <Pressable style={[styles.menuItem, { backgroundColor: theme.surface }]}>
                            <View style={[styles.iconContainer, { backgroundColor: '#FEF3C7' }]}>
                                <Plus size={24} color="#D97706" />
                            </View>
                            <View style={styles.menuTextContainer}>
                                <Text style={[styles.menuTitle, { color: theme.text }]}>Add New Recipe</Text>
                                <Text style={[styles.menuSub, { color: theme.tabIconDefault }]}>Create your own masterpiece</Text>
                            </View>
                        </Pressable>
                    </Link>

                    <Link href="/shopping-list" asChild>
                        <Pressable style={[styles.menuItem, { backgroundColor: theme.surface }]}>
                            <View style={styles.iconContainer}>
                                <ChefHat size={24} color={theme.tint} />
                            </View>
                            <View style={styles.menuTextContainer}>
                                <Text style={[styles.menuTitle, { color: theme.text }]}>My Shopping List</Text>
                                <Text style={[styles.menuSub, { color: theme.tabIconDefault }]}>View ingredients to buy</Text>
                            </View>
                        </Pressable>
                    </Link>

                    <View style={[styles.menuItem, { backgroundColor: theme.surface }]}>
                        <View style={[styles.iconContainer, { backgroundColor: '#FCE7F3' }]}>
                            <Heart size={24} color="#EC4899" />
                        </View>
                        <View style={styles.menuTextContainer}>
                            <Text style={[styles.menuTitle, { color: theme.text }]}>Dietary Preferences</Text>
                            <View style={styles.preferenceRow}>
                                <View style={styles.prefToggle}>
                                    <Text style={[styles.prefLabel, { color: theme.tabIconDefault }]}>Vegetarian</Text>
                                    <Switch
                                        value={preferences.isVegetarian}
                                        onValueChange={() => togglePreference('isVegetarian')}
                                        trackColor={{ false: '#767577', true: '#10B981' }}
                                    />
                                </View>
                                <View style={styles.prefToggle}>
                                    <Text style={[styles.prefLabel, { color: theme.tabIconDefault }]}>Gluten-Free</Text>
                                    <Switch
                                        value={preferences.isGlutenFree}
                                        onValueChange={() => togglePreference('isGlutenFree')}
                                        trackColor={{ false: '#767577', true: '#10B981' }}
                                    />
                                </View>
                            </View>
                        </View>
                    </View>

                    <Link href="/modal" asChild>
                        <Pressable style={[styles.menuItem, { backgroundColor: theme.surface }]}>
                            <View style={[styles.iconContainer, { backgroundColor: '#E0F2FE' }]}>
                                <Info size={24} color="#0EA5E9" />
                            </View>
                            <View style={styles.menuTextContainer}>
                                <Text style={[styles.menuTitle, { color: theme.text }]}>About App</Text>
                                <Text style={[styles.menuSub, { color: theme.tabIconDefault }]}>Version 1.2.0</Text>
                            </View>
                        </Pressable>
                    </Link>
                </View>

                {/* Statistics or History Placeholder */}
                <View style={[styles.statsContainer, { backgroundColor: theme.surface }]}>
                    <Text style={[styles.statsTitle, { color: theme.text }]}>Cooking Stats</Text>
                    <View style={styles.statsRow}>
                        <View style={styles.statItem}>
                            <Text style={[styles.statValue, { color: theme.tint }]}>12</Text>
                            <Text style={[styles.statLabel, { color: theme.tabIconDefault }]}>Recipes Cooked</Text>
                        </View>
                        <View style={[styles.statDivider, { backgroundColor: theme.border }]} />
                        <View style={styles.statItem}>
                            <Text style={[styles.statValue, { color: theme.tint }]}>5</Text>
                            <Text style={[styles.statLabel, { color: theme.tabIconDefault }]}>Favorites</Text>
                        </View>
                    </View>
                </View>

            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    header: {
        alignItems: 'center',
        paddingVertical: 30,
        gap: 16,
    },
    avatar: {
        width: 100,
        height: 100,
        borderRadius: 50,
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
        elevation: 5,
    },
    avatarText: {
        fontSize: 48,
        color: '#fff',
        fontWeight: 'bold',
    },
    nameContainer: {
        alignItems: 'center',
        minHeight: 60,
    },
    name: {
        fontSize: 24,
        fontWeight: '700',
    },
    subtitle: {
        fontSize: 16,
        marginTop: 4,
    },
    editRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
    },
    input: {
        fontSize: 20,
        borderBottomWidth: 1,
        paddingVertical: 4,
        minWidth: 150,
        textAlign: 'center',
    },
    saveBtn: {
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 8,
    },
    saveBtnText: {
        color: '#fff',
        fontWeight: '600',
    },
    menu: {
        padding: 20,
        gap: 16,
    },
    menuItem: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        borderRadius: 16,
        gap: 16,
    },
    iconContainer: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: '#DCFCE7', // Light green default
        alignItems: 'center',
        justifyContent: 'center',
    },
    menuTextContainer: {
        flex: 1,
    },
    menuTitle: {
        fontSize: 16,
        fontWeight: '600',
    },
    menuSub: {
        fontSize: 14,
    },
    statsContainer: {
        margin: 20,
        marginTop: 0,
        padding: 20,
        borderRadius: 20,
    },
    statsTitle: {
        fontSize: 18,
        fontWeight: '700',
        marginBottom: 16,
    },
    statsRow: {
        flexDirection: 'row',
        justifyContent: 'space-around',
    },
    statItem: {
        alignItems: 'center',
    },
    statValue: {
        fontSize: 24,
        fontWeight: '800',
        marginBottom: 4,
    },
    statLabel: {
        fontSize: 14,
    },
    statDivider: {
        width: 1,
        height: '80%',
    },
    preferenceRow: {
        marginTop: 8,
        gap: 8,
    },
    prefToggle: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        width: 150,
    },
    prefLabel: {
        fontSize: 14,
    },
});
