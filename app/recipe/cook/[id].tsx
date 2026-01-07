import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Pressable, SafeAreaView, Dimensions } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import * as Speech from 'expo-speech';
import { ChevronLeft, ChevronRight, X, Volume2, RotateCcw } from 'lucide-react-native';
import Colors from '@/constants/Colors';
import { recipes } from '@/data/recipes';
import { useColorScheme } from '@/components/useColorScheme';
import Animated, { FadeIn, SlideInRight, SlideOutLeft } from 'react-native-reanimated';

const { width } = Dimensions.get('window');

export default function CookMode() {
    const { id } = useLocalSearchParams();
    const router = useRouter();
    const colorScheme = useColorScheme();
    const theme = Colors[colorScheme ?? 'light'];

    const recipe = recipes.find((r) => r.id === id);
    const [currentStep, setCurrentStep] = useState(0);

    useEffect(() => {
        // Speak automatically on step change (optional, can be annoying if not expected, so let's auto-speak only on first mount or user interaction preference. For now, let's auto-speak)
        speakStep();
        return () => {
            Speech.stop();
        };
    }, [currentStep]);

    if (!recipe) return null;

    const totalSteps = recipe.steps.length;
    const isLastStep = currentStep === totalSteps - 1;

    const speakStep = () => {
        Speech.stop();
        Speech.speak(recipe.steps[currentStep], {
            language: 'en',
            pitch: 1.0,
            rate: 0.9,
        });
    };

    const nextStep = () => {
        if (currentStep < totalSteps - 1) {
            setCurrentStep(prev => prev + 1);
        }
    };

    const prevStep = () => {
        if (currentStep > 0) {
            setCurrentStep(prev => prev - 1);
        }
    };

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>

            {/* Header */}
            <View style={styles.header}>
                <Pressable onPress={() => { Speech.stop(); router.back(); }} style={styles.closeBtn}>
                    <X size={24} color={theme.text} />
                </Pressable>
                <Text style={[styles.progress, { color: theme.tabIconDefault }]}>
                    Step {currentStep + 1} of {totalSteps}
                </Text>
            </View>

            {/* Main Content */}
            <View style={styles.content}>
                <Animated.View
                    key={currentStep}
                    entering={SlideInRight}
                    exiting={SlideOutLeft}
                    style={styles.stepContainer}
                >
                    <Text style={[styles.stepText, { color: theme.text }]}>
                        {recipe.steps[currentStep]}
                    </Text>
                </Animated.View>

                <Pressable onPress={speakStep} style={[styles.replayBtn, { backgroundColor: theme.surface }]}>
                    <Volume2 size={24} color={theme.tint} />
                    <Text style={[styles.replayText, { color: theme.tint }]}>Read again</Text>
                </Pressable>
            </View>

            {/* Footer Controls */}
            <View style={styles.controls}>
                <Pressable
                    onPress={prevStep}
                    disabled={currentStep === 0}
                    style={[styles.controlBtn, currentStep === 0 && styles.disabledBtn]}
                >
                    <ChevronLeft size={32} color={currentStep === 0 ? theme.tabIconDefault : theme.text} />
                </Pressable>

                <Pressable
                    onPress={isLastStep ? () => { Speech.stop(); router.back(); } : nextStep}
                    style={[styles.mainBtn, { backgroundColor: theme.tint }]}
                >
                    <Text style={styles.mainBtnText}>
                        {isLastStep ? 'Done' : 'Next Step'}
                    </Text>
                    {!isLastStep && <ChevronRight size={20} color="#fff" />}
                </Pressable>
            </View>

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
    },
    closeBtn: {
        padding: 8,
    },
    progress: {
        fontSize: 16,
        fontWeight: '600',
    },
    content: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 30,
    },
    stepContainer: {
        marginBottom: 40,
        width: '100%',
    },
    stepText: {
        fontSize: 28,
        fontWeight: '800',
        textAlign: 'center',
        lineHeight: 38,
    },
    replayBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingVertical: 12,
        borderRadius: 30,
        gap: 8,
    },
    replayText: {
        fontSize: 16,
        fontWeight: '600',
    },
    controls: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 30,
        paddingBottom: 50,
    },
    controlBtn: {
        padding: 16,
        borderRadius: 50,
        borderWidth: 1,
        borderColor: 'transparent',
    },
    disabledBtn: {
        opacity: 0.5,
    },
    mainBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 16,
        paddingHorizontal: 32,
        borderRadius: 50,
        gap: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
        elevation: 5,
    },
    mainBtnText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: '700',
    },
});
