import { View, Text, Dimensions, Pressable, ActivityIndicator, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Image } from "expo-image";
import { Ionicons } from "@expo/vector-icons";
import useAuthSocial from "@/hooks/useSocialAuth";
import { LinearGradient } from "expo-linear-gradient";
import { BlurView } from "expo-blur";
import { AnimatedOrb } from "@/components/AnimatedOrb";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withRepeat,
  withSequence,
  Easing,
  withDelay,
  FadeIn,
  FadeInDown,
  FadeInUp,
} from "react-native-reanimated";
import { useEffect } from "react";

const { width, height } = Dimensions.get("window");

const AuthScreen = () => {
  const { handleSocialAuth, loadingStrategy } = useAuthSocial();
  const isLoading = loadingStrategy !== null;

  // Floating animation for logo
  const logoTranslateY = useSharedValue(0);
  const logoBorderGlow = useSharedValue(0);

  useEffect(() => {
    logoTranslateY.value = withRepeat(
      withSequence(
        withTiming(-8, { duration: 2000, easing: Easing.inOut(Easing.ease) }),
        withTiming(8, { duration: 2000, easing: Easing.inOut(Easing.ease) })
      ),
      -1,
      true
    );
    logoBorderGlow.value = withRepeat(
      withSequence(
        withTiming(1, { duration: 1500 }),
        withTiming(0.3, { duration: 1500 })
      ),
      -1,
      true
    );
  }, []);

  const logoAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: logoTranslateY.value }],
  }));

  const glowAnimatedStyle = useAnimatedStyle(() => ({
    opacity: logoBorderGlow.value,
  }));

  return (
    <View style={styles.container}>
      {/* Background */}
      <LinearGradient
        colors={["#060B18", "#0A1628", "#0D1B3E", "#060B18"]}
        style={StyleSheet.absoluteFillObject}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      />

      {/* Animated Orbs */}
      <View style={StyleSheet.absoluteFillObject} pointerEvents="none">
        <AnimatedOrb
          colors={["#1565C0", "#2979FF"]}
          size={320}
          initialX={-100}
          initialY={height * 0.05}
          duration={5000}
        />
        <AnimatedOrb
          colors={["#7B2FF7", "#4A00E0"]}
          size={280}
          initialX={width - 120}
          initialY={height * 0.35}
          duration={4500}
        />
        <AnimatedOrb
          colors={["#00B4D8", "#0077B6"]}
          size={220}
          initialX={width * 0.2}
          initialY={height * 0.65}
          duration={3800}
        />
        <AnimatedOrb
          colors={["#2979FF", "#7B2FF7"]}
          size={160}
          initialX={-40}
          initialY={height * 0.78}
          duration={4200}
        />
      </View>

      {/* Blur overlay */}
      <BlurView
        intensity={55}
        tint="dark"
        style={StyleSheet.absoluteFillObject}
        pointerEvents="none"
      />

      <SafeAreaView style={styles.safeArea}>
        {/* TOP BRANDING */}
        <Animated.View
          entering={FadeInDown.delay(100).duration(700).springify()}
          style={styles.brandingContainer}
        >
          {/* Floating logo with pulse ring */}
          <View style={styles.logoWrapper}>
            {/* Pulsing glow ring */}
            <Animated.View style={[styles.glowRing, glowAnimatedStyle]} />

            <Animated.View style={[styles.logoBox, logoAnimatedStyle]}>
              <LinearGradient
                colors={["#1565C0", "#2979FF", "#7B2FF7"]}
                style={styles.logoGradientBg}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
              />
              <Image
                source={require("../../assets/images/logo-new.png")}
                style={styles.logoImage}
                contentFit="contain"
              />
            </Animated.View>
          </View>

          <Text style={styles.brandName}>AdoTalk</Text>
          <Text style={styles.brandTagline}>Connect · Chat · Collaborate</Text>
        </Animated.View>

        {/* CENTER HERO IMAGE */}
        <Animated.View
          entering={FadeIn.delay(300).duration(800)}
          style={styles.heroContainer}
          className="relative bottom-24"
        >
          <Image
            source={require("../../assets/images/auth.png")}
            style={{ width: width - 48, height: height * 0.28 }}
            contentFit="contain"
          />

          {/* Headline */}
          <Animated.View
            entering={FadeInUp.delay(500).duration(600).springify()}
            style={styles.headlineContainer}
          >
            <Text style={styles.headlineMain}>Connect &amp; Chat</Text>
            <View style={styles.gradientTextWrapper}>
              <Text style={styles.headlineAccent}

              >Seamlessly</Text>
            </View>

          </Animated.View>
        </Animated.View>

        {/* AUTH BUTTONS */}
        <Animated.View
          entering={FadeInUp.delay(700).duration(600).springify()}
          style={styles.authContainer}
          className="flex justify-center items-center flex-row gap-2"
        >
          <View className=" absolute  bottom-40 flex-row justify-between items-center gap-10">
            {/* GOOGLE BTN */}
            <Pressable
              style={({ pressed }) => [
                styles.googleBtn,
                pressed && styles.btnPressed,
              ]}
              disabled={isLoading}
              accessibilityRole="button"
              accessibilityLabel="Continue with Google"
              onPress={() => !isLoading && handleSocialAuth("oauth_google")}
            >
              {loadingStrategy === "oauth_google" ? (
                <ActivityIndicator size="small" color="#1a1a1a" />
              ) : (
                <>

                  <LinearGradient
                    colors={["#2979FF", "#00E5FF"]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={styles.gradientPill}
                  >
                    <View className="flex-row justify-center items-center gap-2  px-6 py-2">
                      <Image
                        source={require("../../assets/images/google.png")}
                        style={{ width: 20, height: 20 }}
                        contentFit="contain"
                      />
                      <Text style={styles.googleBtnText} >Google</Text>
                    </View>
                  </LinearGradient>


                </>
              )}
            </Pressable>

            {/* APPLE BTN */}
            <Pressable
              style={({ pressed }) => [
                styles.appleBtn,
                pressed && styles.btnPressed,
              ]}
              disabled={isLoading}
              accessibilityRole="button"
              accessibilityLabel="Continue with Apple"
              onPress={() => !isLoading && handleSocialAuth("oauth_apple")}
            >
              {loadingStrategy === "oauth_apple" ? (
                <ActivityIndicator size="small" color="#FFFFFF" />
              ) : (
                <>
                  {/* <View className="flex-row justify-center items-center gap-2  px-5 py-2"> */}
                  <LinearGradient
                    colors={["#2979FF", "#00E5FF"]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={styles.gradientPill}
                  >
                    <View className="flex-row justify-center items-center gap-2  px-7 py-2">
                      <Ionicons name="logo-apple" size={20} color="#FFFFFF" />
                      <Text style={styles.appleBtnText}>Apple</Text>
                    </View>
                  </LinearGradient>


                  {/* </View> */}
                </>
              )}
            </Pressable>
          </View>


          <Text style={styles.termsText} className="relative bottom-7">
            By continuing, you agree to our{" "}
            <Text style={styles.termsLink}>Terms of Service</Text>
            {" & "}
            <Text style={styles.termsLink}>Privacy Policy</Text>
          </Text>
        </Animated.View>
      </SafeAreaView>
    </View >
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#060B18",
  },
  safeArea: {
    flex: 1,
  },
  brandingContainer: {
    alignItems: "center",
    paddingTop: 24,
    paddingBottom: 8,
  },
  logoWrapper: {
    width: 100,
    height: 100,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  glowRing: {
    position: "absolute",
    width: 130,
    height: 130,
    borderRadius: 65,
    borderWidth: 2,
    borderColor: "#2979FF",
    shadowColor: "#2979FF",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 20,
  },
  logoBox: {
    width: 90,
    height: 90,
    borderRadius: 22,
    overflow: "hidden",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#2979FF",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.7,
    shadowRadius: 24,
    elevation: 15,
  },
  logoGradientBg: {
    position: "absolute",
    width: "100%",
    height: "100%",
  },
  logoImage: {
    width: 82,
    height: 82,
  },
  brandName: {
    fontSize: 36,
    fontWeight: "800",
    color: "#FFFFFF",
    letterSpacing: 2,
    textShadowColor: "#2979FF",
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 16,
  },
  brandTagline: {
    fontSize: 12,
    color: "#6B9FFF",
    letterSpacing: 1.5,
    marginTop: 4,
    fontWeight: "500",
  },
  heroContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
  },
  headlineContainer: {
    alignItems: "center",
    marginTop: 16,
  },
  headlineMain: {
    fontSize: 36,
    fontWeight: "800",
    color: "#FFFFFF",
    textAlign: "center",
    letterSpacing: 0.5,
  },
  gradientTextWrapper: {
    marginTop: 6,
    borderRadius: 10,
    overflow: "hidden",
  },
  gradientPill: {
    paddingHorizontal: 20,
    paddingVertical: 6,
    borderRadius: 10,
  },
  headlineAccent: {
    fontSize: 28,
    fontWeight: "800",
    color: "#FFFFFF",
    letterSpacing: 2,
    lineHeight: 35,
  },
  headlineSubtitle: {
    fontSize: 14,
    color: "#6B9FFF",
    textAlign: "center",
    marginTop: 12,
    lineHeight: 20,
    maxWidth: 300,
    fontWeight: "400",
  },
  authContainer: {
    paddingHorizontal: 24,
    paddingBottom: 16,
    gap: 12,
  },
  googleBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    backgroundColor: "#FFFFFF",
    paddingVertical: 16,
    borderRadius: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 6,
  },
  googleBtnText: {
    color: "white",
    fontWeight: "700",
    fontSize: 15,
    letterSpacing: 0.3,
  },
  appleBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    backgroundColor: "rgba(41, 121, 255, 0.12)",
    paddingVertical: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "rgba(41, 121, 255, 0.35)",
  },
  appleBtnText: {
    color: "#FFFFFF",
    fontWeight: "700",
    fontSize: 15,
    letterSpacing: 0.3,
  },
  btnPressed: {
    transform: [{ scale: 0.97 }],
    opacity: 0.9,
  },
  termsText: {
    textAlign: "center",
    fontSize: 11,
    color: "#4A6080",
    marginTop: 4,
    lineHeight: 18,
  },
  termsLink: {
    color: "#2979FF",
    fontWeight: "600",
  },
});

export default AuthScreen;
