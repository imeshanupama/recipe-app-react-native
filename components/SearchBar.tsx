import React from 'react';
import { View, TextInput, StyleSheet, Pressable } from 'react-native';
import { Search as SearchIcon, X } from 'lucide-react-native';
import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';

interface SearchBarProps {
    value: string;
    onChangeText: (text: string) => void;
}

export default function SearchBar({ value, onChangeText }: SearchBarProps) {
    const colorScheme = useColorScheme();
    const theme = Colors[colorScheme ?? 'light'];

    return (
        <View style={[styles.container, { backgroundColor: theme.surface, borderColor: theme.border }]}>
            <SearchIcon size={20} color={theme.icon} />
            <TextInput
                style={[styles.input, { color: theme.text }]}
                placeholder="Search recipes..."
                placeholderTextColor={theme.tabIconDefault}
                value={value}
                onChangeText={onChangeText}
                autoCapitalize="none"
            />
            {value.length > 0 && (
                <Pressable onPress={() => onChangeText('')}>
                    <X size={18} color={theme.icon} />
                </Pressable>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 12,
        paddingVertical: 10,
        borderRadius: 12,
        borderWidth: 1,
        gap: 10,
    },
    input: {
        flex: 1,
        fontSize: 16,
    },
});
