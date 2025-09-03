import React, { useEffect, useRef, useState } from "react";
import { Animated, Easing, StyleSheet, TextInput } from "react-native";

type Props = {
  visible: boolean;
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  duration?: number;
};

export default function SearchInputAnimated({
  visible,
  value,
  onChangeText,
  placeholder = "Search....",
  duration = 300,
}: Props) {
  const [mounted, setMounted] = useState(visible);

  const opacity = useRef(new Animated.Value(visible ? 1 : 0)).current;
  const translateY = useRef(new Animated.Value(visible ? 0 : -12)).current;
  const scale = useRef(new Animated.Value(visible ? 1 : 0.95)).current;

  const inputRef = useRef<TextInput | null>(null);

  useEffect(() => {
    if (visible) {
      setMounted(true);
      Animated.parallel([
        Animated.timing(opacity, {
          toValue: 1,
          duration,
          easing: Easing.out(Easing.exp), // smooth easing
          useNativeDriver: true,
        }),
        Animated.timing(translateY, {
          toValue: 0,
          duration,
          easing: Easing.out(Easing.exp),
          useNativeDriver: true,
        }),
        Animated.spring(scale, {
          toValue: 1,
          useNativeDriver: true,
          friction: 6,
          tension: 50,
        }),
      ]).start(() => inputRef.current?.focus());
    } else {
      Animated.parallel([
        Animated.timing(opacity, {
          toValue: 0,
          duration: Math.round(duration * 0.7),
          easing: Easing.in(Easing.exp),
          useNativeDriver: true,
        }),
        Animated.timing(translateY, {
          toValue: -12,
          duration: Math.round(duration * 0.7),
          easing: Easing.in(Easing.exp),
          useNativeDriver: true,
        }),
        Animated.timing(scale, {
          toValue: 0.95,
          duration: Math.round(duration * 0.7),
          easing: Easing.in(Easing.exp),
          useNativeDriver: true,
        }),
      ]).start(() => setMounted(false));
    }
  }, [visible]);

  if (!mounted) return null;

  return (
    <Animated.View
      style={[
        styles.wrapper,
        {
          opacity,
          transform: [{ translateY }, { scale }],
        },
        { marginBottom: visible ? 10 : 0 },
      ]}
    >
      <TextInput
        ref={inputRef}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#888"
        style={styles.input}
        returnKeyType="search"
        autoCorrect={false}
      />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginHorizontal: 16,
    marginTop: 12,
  },
  input: {
    height: 44,
    borderRadius: 10,
    paddingHorizontal: 12,
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#e5e7eb",
    fontSize: 16,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 2,
  },
});
