import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, Pressable, ScrollView, SafeAreaView, Alert, Image } from 'react-native';
import { Stack, useRouter } from 'expo-router';
import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';
import { useUser, Recipe } from '@/context/UserContext';
import { ArrowLeft, Plus, X, Camera } from 'lucide-react-native';

export default function AddRecipeScreen() {
    const colorScheme = useColorScheme();
    const theme = Colors[colorScheme ?? 'light'];
    const router = useRouter();
    const { addCustomRecipe } = useUser();

    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [time, setTime] = useState('');
    const [calories, setCalories] = useState('');
    const [ingredientsInput, setIngredientsInput] = useState('');
    const [stepsInput, setStepsInput] = useState('');
    const [image, setImage] = useState('https://images.unsplash.com/photo-1495521821757-a1ef65e533db?q=80&w=2070&auto=format&fit=crop'); // Default placeholder

    const handleSave = () => {
        if (!name || !ingredientsInput || !stepsInput) {
            Alert.alert('Missing Fields', 'Please fill in Name, Ingredients, and Steps.');
            return;
        }

        const newRecipe: Recipe = {
            id: `custom-${Date.now()}`,
            name,
            image,
            rating: 5.0, // Self-love
            reviews: 0,
            time: time || '30 min',
            difficulty: 'Medium',
            calories: calories || '500 kcal',
            description: description || 'A delicious custom recipe.',
            ingredients: ingredientsInput.split('\n').filter(i => i.trim() !== ''),
            steps: stepsInput.split('\n').filter(s => s.trim() !== ''),
            category: 'My Recipes 📝',
            tags: [], // Could add tag selector later
        };

        addCustomRecipe(newRecipe);
        Alert.alert('Success', 'Recipe saved to your cookbook!', [
            { text: 'OK', onPress: () => router.back() }
        ]);
    };

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
            <Stack.Screen options={{ headerShown: false }} />

            {/* Header */}
            <View style={styles.header}>
                <Pressable onPress={() => router.back()} style={styles.backBtn}>
                    <ArrowLeft size={24} color={theme.text} />
                </Pressable>
                <Text style={[styles.title, { color: theme.text }]}>Add New Recipe 📝</Text>
                <Pressable onPress={handleSave} style={styles.saveBtn}>
                    <Text style={styles.saveText}>Save</Text>
                </Pressable>
            </View>

            <ScrollView contentContainerStyle={styles.content}>

                {/* Basic Info */}
                <View style={styles.section}>
                    <Text style={[styles.label, { color: theme.text }]}>Recipe Name</Text>
                    <TextInput
                        style={[styles.input, { color: theme.text, borderColor: theme.border, backgroundColor: theme.surface }]}
                        placeholder="e.g. Grandma's Apple Pie"
                        placeholderTextColor={theme.tabIconDefault}
                        value={name}
                        onChangeText={setName}
                    />
                </View>

                <View style={styles.section}>
                    <Text style={[styles.label, { color: theme.text }]}>Description</Text>
                    <TextInput
                        style={[styles.input, { color: theme.text, borderColor: theme.border, backgroundColor: theme.surface }]}
                        placeholder="Short description..."
                        placeholderTextColor={theme.tabIconDefault}
                        value={description}
                        onChangeText={setDescription}
                        multiline
                    />
                </View>

                <View style={styles.row}>
                    <View style={[styles.section, { flex: 1 }]}>
                        <Text style={[styles.label, { color: theme.text }]}>Time</Text>
                        <TextInput
                            style={[styles.input, { color: theme.text, borderColor: theme.border, backgroundColor: theme.surface }]}
                            placeholder="e.g. 45 min"
                            placeholderTextColor={theme.tabIconDefault}
                            value={time}
                            onChangeText={setTime}
                        />
                    </View>
                    <View style={{ width: 16 }} />
                    <View style={[styles.section, { flex: 1 }]}>
                        <Text style={[styles.label, { color: theme.text }]}>Calories</Text>
                        <TextInput
                            style={[styles.input, { color: theme.text, borderColor: theme.border, backgroundColor: theme.surface }]}
                            placeholder="e.g. 600 kcal"
                            placeholderTextColor={theme.tabIconDefault}
                            value={calories}
                            onChangeText={setCalories}
                        />
                    </View>
                </View>

                {/* Inputs */}
                <View style={styles.section}>
                    <Text style={[styles.label, { color: theme.text }]}>Ingredients (One per line)</Text>
                    <TextInput
                        style={[styles.textArea, { color: theme.text, borderColor: theme.border, backgroundColor: theme.surface }]}
                        placeholder={"Flour\nSugar\nEggs"}
                        placeholderTextColor={theme.tabIconDefault}
                        value={ingredientsInput}
                        onChangeText={setIngredientsInput}
                        multiline
                        textAlignVertical="top"
                    />
                </View>

                <View style={styles.section}>
                    <Text style={[styles.label, { color: theme.text }]}>Steps (One per line)</Text>
                    <TextInput
                        style={[styles.textArea, { color: theme.text, borderColor: theme.border, backgroundColor: theme.surface }]}
                        placeholder={"Mix ingredients.\nBake at 350.\nEnjoy."}
                        placeholderTextColor={theme.tabIconDefault}
                        value={stepsInput}
                        onChangeText={setStepsInput}
                        multiline
                        textAlignVertical="top"
                    />
                </View>

                {/* Image Placeholder - Visual only for now */}
                <View style={styles.section}>
                    <Text style={[styles.label, { color: theme.text }]}>Cover Image</Text>
                    <View style={[styles.imagePlaceholder, { backgroundColor: theme.surface }]}>
                        <Image source={{ uri: image }} style={styles.previewImage} />
                        <View style={styles.cameraIcon}>
                            <Camera size={24} color="#fff" />
                        </View>
                    </View>
                    <Text style={[styles.hint, { color: theme.tabIconDefault }]}>Using default placeholder for now.</Text>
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
    saveBtn: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        backgroundColor: '#10B981',
        borderRadius: 20,
    },
    saveText: {
        color: '#fff',
        fontWeight: '600',
    },
    content: {
        padding: 20,
        paddingBottom: 50,
    },
    section: {
        marginBottom: 20,
    },
    row: {
        flexDirection: 'row',
    },
    label: {
        fontSize: 16,
        fontWeight: '600',
        marginBottom: 8,
    },
    input: {
        borderWidth: 1,
        borderRadius: 12,
        padding: 12,
        fontSize: 16,
    },
    textArea: {
        borderWidth: 1,
        borderRadius: 12,
        padding: 12,
        fontSize: 16,
        height: 120,
    },
    imagePlaceholder: {
        height: 200,
        borderRadius: 12,
        overflow: 'hidden',
        position: 'relative',
        alignItems: 'center',
        justifyContent: 'center',
    },
    previewImage: {
        width: '100%',
        height: '100%',
        opacity: 0.8,
    },
    cameraIcon: {
        position: 'absolute',
        backgroundColor: 'rgba(0,0,0,0.5)',
        padding: 12,
        borderRadius: 30,
    },
    hint: {
        fontSize: 12,
        marginTop: 4,
    },
});
