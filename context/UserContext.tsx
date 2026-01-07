import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { recipes as staticRecipes } from '@/data/recipes';

// Define the Recipe interface here or import it if we extracted it properly. 
// For now, let's assume loose typing or redefine it to avoid circular deps if recipes.ts was not typed.
// Actually recipes.ts exports the array but not the type usually unless explicitly defined.
// Let's define a local interface for safety.
export interface Recipe {
    id: string;
    name: string;
    image: string;
    rating: number;
    reviews?: number;
    time: string;
    difficulty: string;
    calories: string;
    description: string;
    ingredients: string[];
    steps: string[];
    category: string;
    tags: string[];
}

interface UserContextType {
    userName: string;
    setUserName: (name: string) => void;
    shoppingList: string[];
    addToShoppingList: (ingredients: string[]) => void;
    removeFromShoppingList: (ingredient: string) => void;
    toggleShoppingItem: (ingredient: string) => void;
    clearShoppingList: () => void;

    // New Features
    preferences: { isVegetarian: boolean; isGlutenFree: boolean; isVegan: boolean };
    togglePreference: (pref: 'isVegetarian' | 'isGlutenFree' | 'isVegan') => void;

    allRecipes: Recipe[];
    addCustomRecipe: (recipe: Recipe) => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children }: { children: React.ReactNode }) {
    const [userName, setUserNameState] = useState('Chef Imesh');
    const [shoppingList, setShoppingList] = useState<string[]>([]);

    const [preferences, setPreferences] = useState({
        isVegetarian: false,
        isGlutenFree: false,
        isVegan: false,
    });

    // Custom user recipes
    const [customRecipes, setCustomRecipes] = useState<Recipe[]>([]);

    const [loading, setLoading] = useState(true);

    // Load data from storage on mount
    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        try {
            const storedName = await AsyncStorage.getItem('userName');
            const storedList = await AsyncStorage.getItem('shoppingList');
            const storedPrefs = await AsyncStorage.getItem('preferences');
            const storedRecipes = await AsyncStorage.getItem('customRecipes');

            if (storedName) setUserNameState(storedName);
            if (storedList) setShoppingList(JSON.parse(storedList));
            if (storedPrefs) setPreferences(JSON.parse(storedPrefs));
            if (storedRecipes) setCustomRecipes(JSON.parse(storedRecipes));
        } catch (e) {
            console.error('Failed to load user data', e);
        } finally {
            setLoading(false);
        }
    };

    /* --- User Name Management --- */
    const setUserName = async (name: string) => {
        setUserNameState(name);
        await AsyncStorage.setItem('userName', name);
    };

    /* --- Shopping List Management --- */
    const addToShoppingList = async (ingredients: string[]) => {
        const newList = [...new Set([...shoppingList, ...ingredients])];
        setShoppingList(newList);
        await AsyncStorage.setItem('shoppingList', JSON.stringify(newList));
    };

    const removeFromShoppingList = async (ingredient: string) => {
        const newList = shoppingList.filter(item => item !== ingredient);
        setShoppingList(newList);
        await AsyncStorage.setItem('shoppingList', JSON.stringify(newList));
    };

    const toggleShoppingItem = async (ingredient: string) => {
        removeFromShoppingList(ingredient);
    };

    const clearShoppingList = async () => {
        setShoppingList([]);
        await AsyncStorage.setItem('shoppingList', JSON.stringify([]));
    };

    /* --- Preferences Management --- */
    const togglePreference = async (pref: 'isVegetarian' | 'isGlutenFree' | 'isVegan') => {
        const newPrefs = { ...preferences, [pref]: !preferences[pref] };
        setPreferences(newPrefs);
        await AsyncStorage.setItem('preferences', JSON.stringify(newPrefs));
    };

    /* --- Recipe Management --- */
    const addCustomRecipe = async (recipe: Recipe) => {
        const newRecipes = [...customRecipes, recipe];
        setCustomRecipes(newRecipes);
        await AsyncStorage.setItem('customRecipes', JSON.stringify(newRecipes));
    };

    // derived state: allRecipes combined and filtered
    const allRecipes = useMemo(() => {
        // 1. Combine static and custom
        const combined = [...staticRecipes, ...customRecipes];

        // 2. Filter based on preferences
        return combined.filter(recipe => {
            if (preferences.isVegetarian && !recipe.tags?.includes('Vegetarian')) return false;
            if (preferences.isVegan && !recipe.tags?.includes('Vegan')) return false;
            if (preferences.isGlutenFree && !recipe.tags?.includes('Gluten-Free')) return false;
            return true;
        });
    }, [preferences, customRecipes]);

    return (
        <UserContext.Provider value={{
            userName,
            setUserName,
            shoppingList,
            addToShoppingList,
            removeFromShoppingList,
            toggleShoppingItem,
            clearShoppingList,
            preferences,
            togglePreference,
            allRecipes, // Now providing the unified filtered list
            addCustomRecipe
        }}>
            {children}
        </UserContext.Provider>
    );
}

export function useUser() {
    const context = useContext(UserContext);
    if (context === undefined) {
        throw new Error('useUser must be used within a UserProvider');
    }
    return context;
}
