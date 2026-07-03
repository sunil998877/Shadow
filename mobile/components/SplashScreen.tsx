import React, { useEffect, useRef } from "react";
import {
  View,
  Animated,
  Easing,
  Dimensions,
  StyleSheet,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Image } from "expo-image";

const { width, height } = Dimensions.get("window");

interface SplashScreenProps {
  onAnimationComplete?: () => void;
}

export function SplashScreenAnimated({ onAnimationComplete }: SplashScreenProps) {
  // Logo animations
  const logoScale = useRef(new Animated.Value(0)).current;
  const logoOpacity = useRef(new Animated.Value(0)).current;
  const logoTranslateY = useRef(new Animated.Value(40)).current;

  // Text animations
  const textOpacity = useRef(new Animated.Value(0)).current;
  const textTranslateY = useRef(new Animated.Value(20)).current;

  // Tagline animations
  const taglineOpacity = useRef(new Animated.Value(0)).current;

  // Orb animations
  const orb1Opacity = useRef(new Animated.Value(0)).current;
  const orb2Opacity = useRef(new Animated.Value(0)).current;
  const orb3Opacity = useRef(new Animated.Value(0)).current;
  const orb1Scale = useRef(new Animated.Value(0.3)).current;
  const orb2Scale = useRef(new Animated.Value(0.3)).current;
  const orb3Scale = useRef(new Animated.Value(0.3)).current;

  // Pulse ring
  const pulseScale = useRef(new Animated.Value(1)).current;
  const pulseOpacity = useRef(new Animated.Value(0.6)).current;
  const pulseScale2 = useRef(new Animated.Value(1)).current;
  const pulseOpacity2 = useRef(new Animated.Value(0.4)).current;

  // Loading dots
  const dot1Opacity = useRef(new Animated.Value(0.3)).current;
  const dot2Opacity = useRef(new Animated.Value(0.3)).current;
  const dot3Opacity = useRef(new Animated.Value(0.3)).current;

  useEffect(() => {
    // Orbs appear first
    Animated.parallel([
      Animated.timing(orb1Opacity, {
        toValue: 0.7,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(orb1Scale, {
        toValue: 1,
        duration: 800,
        easing: Easing.out(Easing.back(1.5)),
        useNativeDriver: true,
      }),
      Animated.timing(orb2Opacity, {
        toValue: 0.5,
        duration: 900,
        delay: 150,
        useNativeDriver: true,
      }),
      Animated.timing(orb2Scale, {
        toValue: 1,
        duration: 900,
        delay: 150,
        easing: Easing.out(Easing.back(1.5)),
        useNativeDriver: true,
      }),
      Animated.timing(orb3Opacity, {
        toValue: 0.4,
        duration: 1000,
        delay: 300,
        useNativeDriver: true,
      }),
      Animated.timing(orb3Scale, {
        toValue: 1,
        duration: 1000,
        delay: 300,
        easing: Easing.out(Easing.back(1.5)),
        useNativeDriver: true,
      }),
    ]).start();

    // Logo entrance
    setTimeout(() => {
      Animated.parallel([
        Animated.spring(logoScale, {
          toValue: 1,
          tension: 60,
          friction: 8,
          useNativeDriver: true,
        }),
        Animated.timing(logoOpacity, {
          toValue: 1,
          duration: 600,
          useNativeDriver: true,
        }),
        Animated.timing(logoTranslateY, {
          toValue: 0,
          duration: 700,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
      ]).start();
    }, 300);

    // Text appears after logo
    setTimeout(() => {
      Animated.parallel([
        Animated.timing(textOpacity, {
          toValue: 1,
          duration: 600,
          useNativeDriver: true,
        }),
        Animated.timing(textTranslateY, {
          toValue: 0,
          duration: 600,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
      ]).start();
    }, 700);

    // Tagline
    setTimeout(() => {
      Animated.timing(taglineOpacity, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }).start();
    }, 1000);

    // Pulse rings
    setTimeout(() => {
      Animated.loop(
        Animated.parallel([
          Animated.sequence([
            Animated.timing(pulseScale, {
              toValue: 2.2,
              duration: 1600,
              easing: Easing.out(Easing.cubic),
              useNativeDriver: true,
            }),
            Animated.timing(pulseScale, {
              toValue: 1,
              duration: 0,
              useNativeDriver: true,
            }),
          ]),
          Animated.sequence([
            Animated.timing(pulseOpacity, {
              toValue: 0,
              duration: 1600,
              useNativeDriver: true,
            }),
            Animated.timing(pulseOpacity, {
              toValue: 0.6,
              duration: 0,
              useNativeDriver: true,
            }),
          ]),
        ])
      ).start();

      setTimeout(() => {
        Animated.loop(
          Animated.parallel([
            Animated.sequence([
              Animated.timing(pulseScale2, {
                toValue: 2.2,
                duration: 1600,
                easing: Easing.out(Easing.cubic),
                useNativeDriver: true,
              }),
              Animated.timing(pulseScale2, {
                toValue: 1,
                duration: 0,
                useNativeDriver: true,
              }),
            ]),
            Animated.sequence([
              Animated.timing(pulseOpacity2, {
                toValue: 0,
                duration: 1600,
                useNativeDriver: true,
              }),
              Animated.timing(pulseOpacity2, {
                toValue: 0.4,
                duration: 0,
                useNativeDriver: true,
              }),
            ]),
          ])
        ).start();
      }, 800);
    }, 800);

    // Loading dots animation
    const animateDots = () => {
      Animated.sequence([
        Animated.timing(dot1Opacity, { toValue: 1, duration: 300, useNativeDriver: true }),
        Animated.timing(dot2Opacity, { toValue: 1, duration: 300, useNativeDriver: true }),
        Animated.timing(dot3Opacity, { toValue: 1, duration: 300, useNativeDriver: true }),
        Animated.delay(300),
        Animated.parallel([
          Animated.timing(dot1Opacity, { toValue: 0.3, duration: 300, useNativeDriver: true }),
          Animated.timing(dot2Opacity, { toValue: 0.3, duration: 300, useNativeDriver: true }),
          Animated.timing(dot3Opacity, { toValue: 0.3, duration: 300, useNativeDriver: true }),
        ]),
      ]).start(() => animateDots());
    };
    setTimeout(animateDots, 1200);

    // Complete after 2.5 seconds
    const timer = setTimeout(() => {
      onAnimationComplete?.();
    }, 2800);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      {/* Background gradient */}
      <LinearGradient
        colors={["#060B18", "#0A1628", "#0D1B3E", "#060B18"]}
        style={StyleSheet.absoluteFillObject}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      />

      {/* Animated Orbs */}
      <Animated.View
        style={[
          styles.orb,
          {
            width: 320,
            height: 320,
            top: -60,
            left: -80,
            opacity: orb1Opacity,
            transform: [{ scale: orb1Scale }],
          },
        ]}
      >
        <LinearGradient
          colors={["#1565C0", "#2979FF"]}
          style={{ width: "100%", height: "100%", borderRadius: 160 }}
        />
      </Animated.View>

      <Animated.View
        style={[
          styles.orb,
          {
            width: 280,
            height: 280,
            top: height * 0.55,
            right: -70,
            opacity: orb2Opacity,
            transform: [{ scale: orb2Scale }],
          },
        ]}
      >
        <LinearGradient
          colors={["#7B2FF7", "#4A00E0"]}
          style={{ width: "100%", height: "100%", borderRadius: 140 }}
        />
      </Animated.View>

      <Animated.View
        style={[
          styles.orb,
          {
            width: 200,
            height: 200,
            bottom: 60,
            left: -40,
            opacity: orb3Opacity,
            transform: [{ scale: orb3Scale }],
          },
        ]}
      >
        <LinearGradient
          colors={["#00B4D8", "#0077B6"]}
          style={{ width: "100%", height: "100%", borderRadius: 100 }}
        />
      </Animated.View>

      {/* Center content */}
      <View style={styles.centerContent}>
        {/* Pulse rings */}
        <Animated.View
          style={[
            styles.pulseRing,
            {
              opacity: pulseOpacity,
              transform: [{ scale: pulseScale }],
            },
          ]}
        />
        <Animated.View
          style={[
            styles.pulseRing,
            {
              opacity: pulseOpacity2,
              transform: [{ scale: pulseScale2 }],
            },
          ]}
        />

        {/* Logo container */}
        <Animated.View
          style={[
            styles.logoContainer,
            {
              opacity: logoOpacity,
              transform: [
                { scale: logoScale },
                { translateY: logoTranslateY },
              ],
            },
          ]}
        >
          <LinearGradient
            colors={["#1565C0", "#2979FF", "#7B2FF7"]}
            style={styles.logoGlow}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          />
          <Image
            source={require("../assets/images/logo-new.png")}
            style={styles.logo}
            contentFit="contain"
          />
        </Animated.View>

        {/* App name */}
        <Animated.Text
          style={[
            styles.appName,
            {
              opacity: textOpacity,
              transform: [{ translateY: textTranslateY }],
            },
          ]}
        >
          AdoTalk
        </Animated.Text>

        {/* Tagline */}
        <Animated.Text
          style={[
            styles.tagline,
            { opacity: taglineOpacity },
          ]}
        >
          Connect. Chat. Collaborate.
        </Animated.Text>

        {/* Loading dots */}
        <View style={styles.dotsContainer}>
          <Animated.View style={[styles.dot, { opacity: dot1Opacity }]} />
          <Animated.View style={[styles.dot, { opacity: dot2Opacity }]} />
          <Animated.View style={[styles.dot, { opacity: dot3Opacity }]} />
        </View>
      </View>

      {/* Bottom brand text */}
      <Animated.Text style={[styles.bottomText, { opacity: taglineOpacity }]}>
        © 2026 AdoTalk
      </Animated.Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#060B18",
    alignItems: "center",
    justifyContent: "center",
  },
  orb: {
    position: "absolute",
    borderRadius: 999,
    overflow: "hidden",
  },
  centerContent: {
    alignItems: "center",
    justifyContent: "center",
  },
  pulseRing: {
    position: "absolute",
    width: 140,
    height: 140,
    borderRadius: 70,
    borderWidth: 2,
    borderColor: "#2979FF",
  },
  logoContainer: {
    width: 120,
    height: 120,
    borderRadius: 30,
    overflow: "hidden",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#2979FF",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 30,
    elevation: 20,
  },
  logoGlow: {
    position: "absolute",
    width: "100%",
    height: "100%",
    opacity: 0.15,
  },
  logo: {
    width: 110,
    height: 110,
    borderRadius: 28,
  },
  appName: {
    fontSize: 42,
    fontWeight: "800",
    color: "#FFFFFF",
    marginTop: 20,
    letterSpacing: 1.5,
    textShadowColor: "#2979FF",
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 20,
  },
  tagline: {
    fontSize: 14,
    color: "#6B9FFF",
    marginTop: 8,
    letterSpacing: 1,
    fontWeight: "400",
  },
  dotsContainer: {
    flexDirection: "row",
    marginTop: 48,
    gap: 8,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#2979FF",
  },
  bottomText: {
    position: "absolute",
    bottom: 48,
    fontSize: 12,
    color: "#3A5080",
    letterSpacing: 0.5,
  },
});
