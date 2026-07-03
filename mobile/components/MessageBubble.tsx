import { Message } from "@/types";
import { resolveMediaUrl } from "@/lib/media";
import { Image } from "expo-image";
import { View, Text, ActivityIndicator, StyleSheet } from "react-native";
import { format } from "date-fns";
import { LinearGradient } from "expo-linear-gradient";

function MessageBubble({ message, isFromMe }: { message: Message; isFromMe: boolean }) {
  const isImage = message.messageType === "image" && message.imageUrl;
  const imageUri = resolveMediaUrl(message.imageUrl);
  const isPending = message._id.startsWith("temp-");
  const time = format(new Date(message.createdAt), "h:mm a");

  return (
    <View style={[styles.row, isFromMe ? styles.rowRight : styles.rowLeft]}>
      <View style={[styles.bubbleWrapper, isFromMe ? styles.wrapRight : styles.wrapLeft]}>
        {/* Bubble */}
        <View
          style={[
            styles.bubble,
            isFromMe ? styles.bubbleMe : styles.bubbleThem,
            isPending && styles.bubblePending,
          ]}
        >
          {/* Gradient background for sent messages */}
          {isFromMe && (
            <LinearGradient
              colors={["#1565C0", "#2979FF"]}
              style={StyleSheet.absoluteFillObject}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            />
          )}

          {/* Image */}
          {isImage && imageUri ? (
            <View style={styles.imageContainer}>
              <Image
                source={{ uri: imageUri }}
                style={styles.messageImage}
                contentFit="cover"
              />
              {isPending ? (
                <View style={styles.uploadOverlay}>
                  <ActivityIndicator size="small" color="#2979FF" />
                </View>
              ) : null}
            </View>
          ) : null}

          {/* Text */}
          {message.text ? (
            <Text
              style={[
                styles.messageText,
                isFromMe ? styles.textMe : styles.textThem,
                isImage ? styles.captionText : null,
              ]}
            >
              {message.text}
            </Text>
          ) : null}
        </View>

        {/* Timestamp */}
        <Text style={[styles.timestamp, isFromMe ? styles.timestampRight : styles.timestampLeft]}>
          {isPending ? "Sending..." : time}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    marginBottom: 2,
  },
  rowRight: {
    justifyContent: "flex-end",
  },
  rowLeft: {
    justifyContent: "flex-start",
  },
  bubbleWrapper: {
    maxWidth: "82%",
  },
  wrapRight: {
    alignItems: "flex-end",
  },
  wrapLeft: {
    alignItems: "flex-start",
  },
  bubble: {
    borderRadius: 20,
    overflow: "hidden",
    position: "relative",
  },
  bubbleMe: {
    borderBottomRightRadius: 6,
    shadowColor: "#2979FF",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 4,
  },
  bubbleThem: {
    backgroundColor: "#0F1A2E",
    borderBottomLeftRadius: 6,
    borderWidth: 1,
    borderColor: "rgba(41, 121, 255, 0.12)",
  },
  bubblePending: {
    opacity: 0.75,
  },
  imageContainer: {
    position: "relative",
  },
  messageImage: {
    width: 240,
    height: 240,
  },
  uploadOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.35)",
    alignItems: "center",
    justifyContent: "center",
  },
  messageText: {
    fontSize: 15,
    lineHeight: 21,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  captionText: {
    paddingTop: 8,
  },
  textMe: {
    color: "#FFFFFF",
    fontWeight: "400",
  },
  textThem: {
    color: "#E8F0FF",
    fontWeight: "400",
  },
  timestamp: {
    fontSize: 10,
    marginTop: 3,
    marginHorizontal: 4,
    color: "#3A5080",
    fontWeight: "500",
  },
  timestampRight: {
    textAlign: "right",
  },
  timestampLeft: {
    textAlign: "left",
  },
});

export default MessageBubble;
