import { Chat } from "@/types";
import { Image } from "expo-image";
import { View, Text, Pressable, StyleSheet } from "react-native";
import { formatDistanceToNow } from "date-fns";
import { Ionicons } from "@expo/vector-icons";
import { useSocketStore } from "@/lib/socket";

function getLastMessagePreview(chat: Chat) {
  const last = chat.lastMessage;
  if (!last) return "No messages yet";
  if (last.messageType === "image" || last.imageUrl) {
    return last.text?.trim() || "Photo";
  }
  return last.text || "No messages yet";
}

const ChatItem = ({ chat, onPress }: { chat: Chat; onPress: () => void }) => {
  const participant = chat.participant;
  const { onlineUsers, typingUsers, unreadChats } = useSocketStore();

  const isOnline = onlineUsers.has(participant._id);
  const isTyping = typingUsers.get(chat._id) === participant._id;
  const hasUnread = unreadChats.has(chat._id);
  const preview = getLastMessagePreview(chat);
  const isPhotoPreview = preview === "Photo";

  return (
    <Pressable onPress={onPress}>
      {({ pressed }) => (
        <View style={[styles.container, pressed && styles.pressed]}>
          {/* Avatar */}
          <View style={styles.avatarContainer}>
            <Image
              source={participant.avatar}
              style={styles.avatar}
              contentFit="cover"
            />
            {isOnline && <View style={styles.onlineDot} />}
          </View>

          {/* Content */}
          <View style={styles.content}>
            <View style={styles.topRow}>
              <Text
                style={[styles.name, hasUnread && styles.nameUnread]}
                numberOfLines={1}
              >
                {participant.name}
              </Text>
              <Text style={styles.time}>
                {chat.lastMessageAt
                  ? formatDistanceToNow(new Date(chat.lastMessageAt), { addSuffix: false })
                  : ""}
              </Text>
            </View>

            <View style={styles.bottomRow}>
              {isTyping ? (
                <Text style={styles.typingText}>typing...</Text>
              ) : (
                <>
                  {isPhotoPreview && (
                    <Ionicons
                      name="image-outline"
                      size={13}
                      color={hasUnread ? "#2979FF" : "#4A6080"}
                      style={{ marginRight: 3 }}
                    />
                  )}
                  <Text
                    style={[styles.preview, hasUnread && styles.previewUnread]}
                    numberOfLines={1}
                  >
                    {preview}
                  </Text>
                </>
              )}
              {hasUnread && (
                <View style={styles.unreadBadge}>
                  <Text style={styles.unreadText}>1</Text>
                </View>
              )}
            </View>
          </View>
        </View>
      )}
    </Pressable>
  );
};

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
  },
  pressed: {
    opacity: 0.75,
    backgroundColor: "#121E34",
  },
  avatarContainer: {
    position: "relative",
  },
  avatar: {
    width: 54,
    height: 54,
    borderRadius: 27,
    borderWidth: 2,
    borderColor: "rgba(41, 121, 255, 0.2)",
  },
  onlineDot: {
    position: "absolute",
    bottom: 1,
    right: 1,
    width: 13,
    height: 13,
    backgroundColor: "#10B981",
    borderRadius: 6.5,
    borderWidth: 2,
    borderColor: "#0F1A2E",
  },
  content: {
    flex: 1,
    marginLeft: 12,
  },
  topRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
  },
  name: {
    fontSize: 15,
    fontWeight: "600",
    color: "#FFFFFF",
    flex: 1,
  },
  nameUnread: {
    color: "#6B9FFF",
    fontWeight: "700",
  },
  time: {
    fontSize: 11,
    color: "#3A5080",
    fontWeight: "500",
  },
  bottomRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 4,
    gap: 2,
  },
  preview: {
    fontSize: 13,
    color: "#4A6080",
    flex: 1,
    fontWeight: "400",
  },
  previewUnread: {
    color: "#8FA8C8",
    fontWeight: "600",
  },
  typingText: {
    fontSize: 13,
    color: "#2979FF",
    fontStyle: "italic",
    flex: 1,
    fontWeight: "500",
  },
  unreadBadge: {
    minWidth: 20,
    height: 20,
    paddingHorizontal: 6,
    backgroundColor: "#2979FF",
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  unreadText: {
    fontSize: 10,
    fontWeight: "800",
    color: "#FFFFFF",
  },
});

export default ChatItem;
