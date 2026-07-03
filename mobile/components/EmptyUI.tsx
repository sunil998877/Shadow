import { Ionicons } from "@expo/vector-icons";
import { Pressable, Text, View, StyleSheet } from "react-native";
import { LinearGradient } from "expo-linear-gradient";

type EmptyUIProps = {
  title: string;
  subtitle?: string;
  iconName?: React.ComponentProps<typeof Ionicons>["name"];
  iconColor?: string;
  iconSize?: number;
  buttonLabel?: string;
  onPressButton?: () => void;
};

function EmptyUI({
  title,
  subtitle,
  iconName = "chatbubbles-outline",
  iconColor = "#2979FF",
  iconSize = 36,
  buttonLabel,
  onPressButton,
}: EmptyUIProps) {
  return (
    <View style={styles.container}>
      {/* Icon box with glow */}
      <View style={styles.iconWrapper}>
        <LinearGradient
          colors={["rgba(41,121,255,0.15)", "rgba(123,47,247,0.08)"]}
          style={StyleSheet.absoluteFillObject}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        />
        <Ionicons name={iconName} size={iconSize} color={iconColor} />
      </View>

      <Text style={styles.title}>{title}</Text>
      {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}

      {buttonLabel && onPressButton ? (
        <Pressable onPress={onPressButton}>
          {({ pressed }) => (
            <View style={[styles.btnWrapper, pressed && { opacity: 0.85 }]}>
              <LinearGradient
                colors={["#1565C0", "#2979FF"]}
                style={styles.btn}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
              >
                <Text style={styles.btnText}>{buttonLabel}</Text>
              </LinearGradient>
            </View>
          )}
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 64,
    paddingHorizontal: 32,
  },
  iconWrapper: {
    width: 90,
    height: 90,
    borderRadius: 26,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 20,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "rgba(41, 121, 255, 0.2)",
    shadowColor: "#2979FF",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
  },
  title: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "700",
    textAlign: "center",
    letterSpacing: 0.3,
  },
  subtitle: {
    color: "#4A6080",
    fontSize: 14,
    marginTop: 8,
    textAlign: "center",
    lineHeight: 20,
    fontWeight: "400",
  },
  btnWrapper: {
    marginTop: 28,
    borderRadius: 16,
    overflow: "hidden",
    shadowColor: "#2979FF",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 14,
    elevation: 8,
  },
  btn: {
    paddingHorizontal: 36,
    paddingVertical: 14,
    borderRadius: 16,
    alignItems: "center",
  },
  btnText: {
    color: "#FFFFFF",
    fontWeight: "700",
    fontSize: 15,
    letterSpacing: 0.3,
  },
});

export default EmptyUI;
