import type { User } from "@/types";
import { Image } from "expo-image";
import { Pressable, Text, View, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

type UserItemProps = {
  user: User;
  isOnline: boolean;
  onPress: () => void;
};

function UserItem({ user, isOnline, onPress }: UserItemProps) {
  return (
    <Pressable onPress={onPress}>
      {({ pressed }) => (
        <View style={[styles.container, pressed && styles.pressed]}>
          {/* Avatar */}
          <View style={styles.avatarContainer}>
            <Image
              source={{ uri: user.avatar }}
              style={styles.avatar}
              contentFit="cover"
            />
            {isOnline && <View style={styles.onlineDot} />}
          </View>

          {/* Info */}
          <View style={styles.info}>
            <View style={styles.topRow}>
              <Text style={styles.name} numberOfLines={1}>
                {user.name}
              </Text>
              {isOnline && (
                <View style={styles.onlineBadge}>
                  <View style={styles.onlineBadgeDot} />
                  <Text style={styles.onlineBadgeText}>Online</Text>
                </View>
              )}
            </View>
            <Text style={styles.email} numberOfLines={1}>
              {user.email}
            </Text>
          </View>

          <Ionicons name="chevron-forward" size={16} color="#3A5080" />
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginBottom: 8,
    backgroundColor: "#0F1A2E",
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "rgba(41, 121, 255, 0.1)",
    gap: 12,
  },
  pressed: {
    opacity: 0.75,
    backgroundColor: "#121E34",
  },
  avatarContainer: {
    position: "relative",
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 2,
    borderColor: "rgba(41, 121, 255, 0.2)",
  },
  onlineDot: {
    position: "absolute",
    bottom: 1,
    right: 1,
    width: 12,
    height: 12,
    backgroundColor: "#10B981",
    borderRadius: 6,
    borderWidth: 2,
    borderColor: "#0F1A2E",
  },
  info: {
    flex: 1,
  },
  topRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
  },
  name: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "600",
    flex: 1,
  },
  onlineBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "rgba(16, 185, 129, 0.12)",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "rgba(16, 185, 129, 0.2)",
  },
  onlineBadgeDot: {
    width: 5,
    height: 5,
    borderRadius: 2.5,
    backgroundColor: "#10B981",
  },
  onlineBadgeText: {
    fontSize: 10,
    color: "#10B981",
    fontWeight: "700",
    letterSpacing: 0.3,
  },
  email: {
    color: "#4A6080",
    fontSize: 12,
    marginTop: 3,
    fontWeight: "400",
  },
});

export default UserItem;
