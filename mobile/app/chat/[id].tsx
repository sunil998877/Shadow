import EmptyUI from "@/components/EmptyUI";
import MessageBubble from "@/components/MessageBubble";
import { useCurrentUser } from "@/hooks/useAuth";
import { useMessages } from "@/hooks/useMessages";
import { useUploadImage } from "@/hooks/useUploadImage";
import { useSocketStore } from "@/lib/socket";
import { getCallMeetingUrl } from "@/lib/media";
import { MessageSender } from "@/types";
import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import * as ImagePicker from "expo-image-picker";
import * as Linking from "expo-linking";
import { router, useLocalSearchParams, usePathname } from "expo-router";
import { useCallback, useEffect, useRef, useState } from "react";
import { resolveObjectId } from "@/lib/object-id";
import {
  View,
  Text,
  Pressable,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
  TextInput,
  Alert,
  Keyboard,
  StyleSheet,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";

type ChatParams = {
  id: string;
  participantId: string;
  name: string;
  avatar: string;
  participantEmail?: string;
};

const ChatDetailScreen = () => {
  const params = useLocalSearchParams<ChatParams>();
  const pathname = usePathname();
  const chatId = resolveObjectId(params.id, pathname.split("/").pop());
  const avatar = Array.isArray(params.avatar) ? params.avatar[0] : params.avatar;
  const name = Array.isArray(params.name) ? params.name[0] : params.name;
  const participantId = Array.isArray(params.participantId)
    ? params.participantId[0]
    : params.participantId;

  useEffect(() => {
    if (!chatId) {
      router.replace("/(tabs)");
    }
  }, [chatId]);

  const [messageText, setMessageText] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [pendingImage, setPendingImage] = useState<{ uri: string; base64: string } | null>(null);
  const scrollViewRef = useRef<ScrollView>(null);

  const { data: currentUser } = useCurrentUser();
  const { data: messages, isLoading } = useMessages(chatId);
  const { mutateAsync: uploadImage, isPending: isUploadingImage } = useUploadImage();

  const { joinChat, leaveChat, sendMessage, sendTyping, isConnected, onlineUsers, typingUsers } =
    useSocketStore();

  const isOnline = participantId ? onlineUsers.has(participantId) : false;
  const isTyping = chatId ? typingUsers.get(chatId) === participantId : false;

  const typingTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (chatId && isConnected) joinChat(chatId);
    return () => {
      if (chatId) leaveChat(chatId);
    };
  }, [chatId, isConnected, joinChat, leaveChat]);

  const scrollToEnd = useCallback((animated = true) => {
    setTimeout(() => {
      scrollViewRef.current?.scrollToEnd({ animated });
    }, 50);
  }, []);

  useEffect(() => {
    if (messages && messages.length > 0) {
      scrollToEnd();
    }
  }, [messages, scrollToEnd]);

  useEffect(() => {
    const showEvent = Platform.OS === "ios" ? "keyboardWillShow" : "keyboardDidShow";
    const showSub = Keyboard.addListener(showEvent, () => scrollToEnd());
    return () => showSub.remove();
  }, [scrollToEnd]);

  const handleTyping = useCallback(
    (text: string) => {
      setMessageText(text);
      if (!isConnected || !chatId) return;
      if (text.length > 0) {
        sendTyping(chatId, true);
        if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
        typingTimeoutRef.current = setTimeout(() => {
          sendTyping(chatId, false);
        }, 2000);
      } else {
        if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
        sendTyping(chatId, false);
      }
    },
    [chatId, isConnected, sendTyping]
  );

  const handleGoBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/(tabs)");
    }
  };

  const handlePickImage = async () => {
    if (!chatId || !currentUser || !isConnected || isSending || isUploadingImage) return;
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      Alert.alert("Permission required", "Please allow photo library access to send images.");
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      quality: 0.7,
      base64: true,
    });
    if (result.canceled || !result.assets[0]?.base64) return;
    const asset = result.assets[0];
    const mimeType = asset.mimeType ?? "image/jpeg";
    const base64Image = `data:${mimeType};base64,${asset.base64}`;
    setPendingImage({ uri: asset.uri, base64: base64Image });
    scrollToEnd();
  };

  const handleClearPendingImage = () => {
    setPendingImage(null);
  };

  const handleSendImage = async () => {
    if (!pendingImage || !chatId || !currentUser || isUploadingImage) return;
    if (!isConnected) {
      Alert.alert("Connecting to Server", "Please wait while we establish connection to the chat server.");
      return;
    }
    setIsSending(true);
    try {
      const imageUrl = await uploadImage(pendingImage.base64);
      const caption = messageText.trim();
      sendMessage(
        chatId,
        caption,
        { _id: currentUser._id, name: currentUser.name, email: currentUser.email, avatar: currentUser.avatar },
        imageUrl
      );
      setPendingImage(null);
      setMessageText("");
      scrollToEnd();
    } catch {
      Alert.alert("Upload failed", "Could not send image. Please try again.");
    } finally {
      setIsSending(false);
    }
  };

  const handleStartCall = (withVideo: boolean) => {
    if (!chatId || !name) return;
    const url = getCallMeetingUrl(chatId, withVideo);
    const callType = withVideo ? "video" : "voice";
    Alert.alert(
      withVideo ? "Video call" : "Voice call",
      `Start a ${callType} call with ${name}?`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Join",
          onPress: async () => {
            const canOpen = await Linking.canOpenURL(url);
            if (!canOpen) {
              Alert.alert("Unable to start call", "Could not open the call link on this device.");
              return;
            }
            Linking.openURL(url);
          },
        },
      ]
    );
  };

  const handleSend = () => {
    if (pendingImage) {
      void handleSendImage();
      return;
    }
    if (!messageText.trim() || isSending || !currentUser || !chatId) return;
    if (!isConnected) {
      Alert.alert("Connecting to Server", "Please wait while we establish connection to the chat server.");
      return;
    }
    if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
    sendTyping(chatId, false);
    setIsSending(true);
    sendMessage(chatId, messageText.trim(), {
      _id: currentUser._id,
      name: currentUser.name,
      email: currentUser.email,
      avatar: currentUser.avatar,
    });
    setMessageText("");
    setIsSending(false);
    scrollToEnd();
  };

  const canSend =
    Boolean(pendingImage || messageText.trim()) && !isSending && !isUploadingImage;

  if (!chatId) {
    return (
      <View style={styles.loadingScreen}>
        <LinearGradient colors={["#060B18", "#0A1628"]} style={StyleSheet.absoluteFillObject} />
        <ActivityIndicator size="large" color="#2979FF" />
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      <LinearGradient
        colors={["#060B18", "#0A1628", "#0D1B3E"]}
        style={StyleSheet.absoluteFillObject}
      />
      <SafeAreaView style={styles.safeArea} edges={["top", "bottom"]}>
        {/* ── Header ── */}
        <View style={styles.header}>
          {/* Back button */}
          <Pressable onPress={handleGoBack}>
            {({ pressed }) => (
              <View style={[styles.headerBtn, pressed && { opacity: 0.7 }]}>
                <Ionicons name="arrow-back" size={20} color="#2979FF" />
              </View>
            )}
          </Pressable>

          {/* Avatar + Name */}
          <View style={styles.headerInfo}>
            <View style={styles.avatarWrap}>
              {avatar && (
                <Image
                  source={avatar}
                  style={styles.headerAvatar}
                  contentFit="cover"
                />
              )}
              {isOnline && <View style={styles.headerOnlineDot} />}
            </View>
            <View style={styles.headerTextWrap}>
              <Text style={styles.headerName} numberOfLines={1}>
                {name}
              </Text>
              <Text
                style={[
                  styles.headerStatus,
                  isTyping && styles.headerStatusTyping,
                ]}
              >
                {isTyping ? "typing..." : isOnline ? "Online" : "Offline"}
              </Text>
            </View>
          </View>

          {/* Call buttons */}
          <View style={styles.headerActions}>
            <Pressable
              onPress={() => handleStartCall(false)}
              accessibilityRole="button"
              accessibilityLabel="Voice call"
            >
              {({ pressed }) => (
                <View style={[styles.headerBtn, pressed && { opacity: 0.7 }]}>
                  <Ionicons name="call-outline" size={19} color="#2979FF" />
                </View>
              )}
            </Pressable>
            <Pressable
              onPress={() => handleStartCall(true)}
              accessibilityRole="button"
              accessibilityLabel="Video call"
            >
              {({ pressed }) => (
                <View style={[styles.headerBtn, pressed && { opacity: 0.7 }]}>
                  <Ionicons name="videocam-outline" size={20} color="#2979FF" />
                </View>
              )}
            </Pressable>
          </View>
        </View>

        {/* ── Messages ── */}
        <KeyboardAvoidingView
          style={styles.flex}
          behavior={Platform.OS === "ios" ? "padding" : "height"}
        >
          {isLoading ? (
            <View style={styles.centered}>
              <ActivityIndicator size="large" color="#2979FF" />
            </View>
          ) : !messages || messages.length === 0 ? (
            <View style={styles.flex}>
              <EmptyUI
                title="No messages yet"
                subtitle="Start the conversation!"
                iconName="chatbubbles-outline"
                iconColor="#2979FF"
                iconSize={48}
              />
            </View>
          ) : (
            <ScrollView
              ref={scrollViewRef}
              style={styles.flex}
              contentContainerStyle={styles.messageList}
              showsVerticalScrollIndicator={false}
              keyboardShouldPersistTaps="handled"
              keyboardDismissMode="interactive"
              onContentSizeChange={() => scrollToEnd(false)}
            >
              {messages.map((message) => {
                const senderId = (message.sender as MessageSender)._id;
                const isFromMe = currentUser ? senderId === currentUser._id : false;
                return <MessageBubble key={message._id} message={message} isFromMe={isFromMe} />;
              })}
            </ScrollView>
          )}

          {/* ── Composer ── */}
          <View style={styles.composer}>
            {/* Pending image preview */}
            {pendingImage ? (
              <View style={styles.pendingImageRow}>
                <View style={styles.pendingImageContainer}>
                  <Image
                    source={{ uri: pendingImage.uri }}
                    style={styles.pendingImage}
                    contentFit="cover"
                  />
                  <Pressable
                    onPress={handleClearPendingImage}
                    disabled={isUploadingImage}
                    style={styles.clearImageBtn}
                    accessibilityRole="button"
                    accessibilityLabel="Remove photo"
                  >
                    <Ionicons name="close" size={14} color="#FFFFFF" />
                  </Pressable>
                </View>
                <View style={styles.pendingImageInfo}>
                  <Text style={styles.pendingImageTitle}>Photo selected</Text>
                  <Text style={styles.pendingImageSub}>Add a caption and tap send</Text>
                </View>
              </View>
            ) : null}

            {/* Input row */}
            <View style={styles.inputRow}>
              {/* Attach */}
              <Pressable
                onPress={handlePickImage}
                disabled={isSending || isUploadingImage || !isConnected}
                accessibilityRole="button"
                accessibilityLabel="Attach photo"
              >
                {({ pressed }) => (
                  <View style={[styles.attachBtn, pressed && { opacity: 0.6 }]}>
                    <Ionicons name="add" size={24} color="#4A6080" />
                  </View>
                )}
              </Pressable>

              {/* Text input */}
              <View style={styles.inputBox}>
                <TextInput
                  placeholder={pendingImage ? "Add a caption..." : "Message..."}
                  placeholderTextColor="#3A5080"
                  style={styles.textInput}
                  multiline
                  value={messageText}
                  onChangeText={handleTyping}
                  onSubmitEditing={handleSend}
                  editable={!isSending && !isUploadingImage}
                  onFocus={() => scrollToEnd()}
                />
              </View>

              {/* Send button */}
              <Pressable
                style={[styles.sendBtn, !canSend && styles.sendBtnDisabled]}
                onPress={handleSend}
                disabled={!canSend}
              >
                {canSend ? (
                  <LinearGradient
                    colors={["#1565C0", "#2979FF"]}
                    style={styles.sendBtnGradient}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                  >
                    {isSending || isUploadingImage ? (
                      <ActivityIndicator size="small" color="#FFFFFF" />
                    ) : (
                      <Ionicons name="send" size={17} color="#FFFFFF" />
                    )}
                  </LinearGradient>
                ) : (
                  <>
                    {isSending || isUploadingImage ? (
                      <ActivityIndicator size="small" color="#FFFFFF" />
                    ) : (
                      <Ionicons name="send" size={17} color="rgba(41, 121, 255, 0.4)" />
                    )}
                  </>
                )}
              </Pressable>
            </View>
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#060B18",
  },
  loadingScreen: {
    flex: 1,
    backgroundColor: "#060B18",
    alignItems: "center",
    justifyContent: "center",
  },
  safeArea: {
    flex: 1,
  },
  flex: {
    flex: 1,
  },
  centered: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  // Header
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: "rgba(9, 15, 30, 0.95)",
    borderBottomWidth: 1,
    borderBottomColor: "rgba(41, 121, 255, 0.12)",
    gap: 10,
  },
  headerBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: "rgba(41, 121, 255, 0.1)",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "rgba(41, 121, 255, 0.15)",
  },
  headerInfo: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  avatarWrap: {
    position: "relative",
  },
  headerAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: "rgba(41, 121, 255, 0.3)",
  },
  headerOnlineDot: {
    position: "absolute",
    bottom: 0,
    right: 0,
    width: 11,
    height: 11,
    backgroundColor: "#10B981",
    borderRadius: 5.5,
    borderWidth: 2,
    borderColor: "#090F1E",
  },
  headerTextWrap: {
    flex: 1,
  },
  headerName: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "700",
    letterSpacing: 0.2,
  },
  headerStatus: {
    color: "#3A5080",
    fontSize: 12,
    marginTop: 1,
    fontWeight: "500",
  },
  headerStatusTyping: {
    color: "#2979FF",
    fontStyle: "italic",
  },
  headerActions: {
    flexDirection: "row",
    gap: 8,
  },
  // Messages
  messageList: {
    paddingHorizontal: 14,
    paddingVertical: 14,
    paddingBottom: 8,
  },
  // Composer
  composer: {
    backgroundColor: "rgba(9, 15, 30, 0.95)",
    paddingTop: 8,
    paddingBottom: 6,
    borderTopWidth: 1,
    borderTopColor: "rgba(41, 121, 255, 0.1)",
  },
  pendingImageRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
    marginHorizontal: 14,
    marginBottom: 10,
    backgroundColor: "rgba(41, 121, 255, 0.08)",
    borderRadius: 16,
    padding: 10,
    borderWidth: 1,
    borderColor: "rgba(41, 121, 255, 0.15)",
  },
  pendingImageContainer: {
    position: "relative",
  },
  pendingImage: {
    width: 64,
    height: 64,
    borderRadius: 10,
  },
  clearImageBtn: {
    position: "absolute",
    top: -6,
    right: -6,
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: "#1A2840",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1.5,
    borderColor: "rgba(41,121,255,0.3)",
  },
  pendingImageInfo: {
    flex: 1,
    paddingTop: 4,
  },
  pendingImageTitle: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "600",
  },
  pendingImageSub: {
    color: "#4A6080",
    fontSize: 11,
    marginTop: 3,
  },
  inputRow: {
    flexDirection: "row",
    alignItems: "flex-end",
    paddingHorizontal: 10,
    gap: 8,
  },
  attachBtn: {
    width: 42,
    height: 42,
    borderRadius: 13,
    backgroundColor: "rgba(41, 121, 255, 0.06)",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 2,
    borderWidth: 1,
    borderColor: "rgba(41,121,255,0.1)",
  },
  inputBox: {
    flex: 1,
    backgroundColor: "rgba(15, 26, 46, 0.9)",
    borderRadius: 22,
    paddingHorizontal: 16,
    minHeight: 46,
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "rgba(41, 121, 255, 0.15)",
  },
  textInput: {
    color: "#FFFFFF",
    fontSize: 15,
    maxHeight: 120,
    paddingTop: Platform.OS === "ios" ? 12 : 8,
    paddingBottom: Platform.OS === "ios" ? 12 : 8,
  },
  sendBtn: {
    width: 46,
    height: 46,
    borderRadius: 14,
    overflow: "hidden",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
    marginBottom: 0,
    shadowColor: "#2979FF",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 6,
  },
  sendBtnDisabled: {
    backgroundColor: "rgba(41, 121, 255, 0.04)",
    shadowOpacity: 0,
    elevation: 0,
    borderWidth: 1,
    borderColor: "rgba(41, 121, 255, 0.15)",
  },
  sendBtnGradient: {
    width: "100%",
    height: "100%",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 14,
  },
});

export default ChatDetailScreen;
