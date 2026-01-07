import React from 'react';
import { ScrollView, Text, Pressable, StyleSheet } from 'react-native';
import Colors from '@/constants/Colors';

interface CategoryPillsProps {
    categories: string[];
    selected: string;
    onSelect: (category: string) => void;
}

export default function CategoryPills({ categories, selected, onSelect }: CategoryPillsProps) {
    return (
        <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.container}
        >
            {categories.map((cat) => (
                <Pressable
                    key={cat}
                    onPress={() => onSelect(cat)}
                    style={[
                        styles.pill,
                        selected === cat && styles.activePill,
                    ]}
                >
                    <Text style={[
                        styles.text,
                        selected === cat && styles.activeText
                    ]}>
                        {cat}
                    </Text>
                </Pressable>
            ))}
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: 20,
        gap: 12,
        paddingVertical: 10,
    },
    pill: {
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 25,
        backgroundColor: '#F3F4F6',
        borderWidth: 1,
        borderColor: 'transparent',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    activePill: {
        backgroundColor: '#10B981',
        shadowColor: '#10B981',
        shadowOpacity: 0.4,
        shadowRadius: 8,
        elevation: 8,
    },
    text: {
        fontSize: 15,
        color: '#687076',
        fontWeight: '600',
    },
    activeText: {
        color: '#fff',
        fontWeight: '700',
    },
});
