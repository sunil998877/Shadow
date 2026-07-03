import ChatItem from "@/components/ChatItem";
import EmptyUI from "@/components/EmptyUI";
import { useChats } from "@/hooks/useChats";
import { getChatHref } from "@/lib/chat-navigation";
import { Chat } from "@/types";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  RefreshControl,
  Text,
  View,
  StyleSheet,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { Image } from "expo-image";

const ChatsTab = () => {
  const router = useRouter();
  const { data: chats, isLoading, error, refetch, isRefetching } = useChats();

  if (isLoading) {
    return (
      <View style={styles.container}>
        <LinearGradient
          colors={["#060B18", "#0A1628", "#0D1B3E"]}
          style={StyleSheet.absoluteFillObject}
        />
        <SafeAreaView style={styles.safeArea} edges={["top"]}>
          <View style={styles.centered}>
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color="#2979FF" />
            </View>
            <Text style={styles.loadingText}>Loading chats...</Text>
          </View>
        </SafeAreaView>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.container}>
        <LinearGradient
          colors={["#060B18", "#0A1628", "#0D1B3E"]}
          style={StyleSheet.absoluteFillObject}
        />
        <SafeAreaView style={styles.safeArea} edges={["top"]}>
          <View style={styles.centered}>
            <View style={styles.errorIconBox}>
              <Ionicons name="cloud-offline-outline" size={32} color="#EF4444" />
            </View>
            <Text style={styles.errorTitle}>Couldn&apos;t load chats</Text>
            <Text style={styles.errorSubtitle}>Check your connection and try again</Text>
            <Pressable style={styles.retryBtn} onPress={() => refetch()}>
              <LinearGradient
                colors={["#1565C0", "#2979FF"]}
                style={styles.retryBtnGradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
              >
                <Text style={styles.retryBtnText}>Retry</Text>
              </LinearGradient>
            </Pressable>
          </View>
        </SafeAreaView>
      </View>
    );
  }

  const handleChatPress = (chat: Chat) => {
    router.push(getChatHref(chat));
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={["#060B18", "#0A1628", "#0D1B3E"]}
        style={StyleSheet.absoluteFillObject}
      />
      <SafeAreaView style={styles.safeArea} edges={["top"]}>
        <FlatList
          data={chats}
          keyExtractor={(item) => item._id}
          renderItem={({ item }) => (
            <ChatItem chat={item} onPress={() => handleChatPress(item)} />
          )}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
          refreshControl={
            <RefreshControl
              refreshing={isRefetching}
              onRefresh={refetch}
              tintColor="#2979FF"
              colors={["#2979FF"]}
            />
          }
          ListHeaderComponent={<Header chatCount={chats?.length ?? 0} />}
          ListEmptyComponent={
            <EmptyUI
              title="No chats yet"
              subtitle="Start a conversation and your messages will show up here."
              iconName="chatbubbles-outline"
              buttonLabel="Start New Chat"
              onPressButton={() => router.push("/new-chat")}
            />
          }
        />
      </SafeAreaView>
    </View>
  );
};

export default ChatsTab;

function Header({ chatCount }: { chatCount: number }) {
  const router = useRouter();

  return (
    <View style={styles.header}>
      <View style={styles.headerLeft}>
        <View style={styles.logoSmall}>
          <Image
            source={require("../../assets/images/logo-new.png")}
            style={{ width: 28, height: 28 }}
            contentFit="contain"
          />
        </View>
        <View>
          <Text style={styles.headerTitle}>Chats</Text>
          <Text style={styles.headerSubtitle}>
            {chatCount > 0
              ? `${chatCount} conversation${chatCount === 1 ? "" : "s"}`
              : "Your messages"}
          </Text>
        </View>
      </View>
      <Pressable
        style={styles.newChatBtn}
        onPress={() => router.push("/new-chat")}
      >
        <LinearGradient
          colors={["#1565C0", "#2979FF"]}
          style={styles.newChatBtnGradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <Ionicons name="create-outline" size={22} color="#FFFFFF" />
        </LinearGradient>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#060B18",
  },
  safeArea: {
    flex: 1,
  },
  centered: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
  },
  loadingContainer: {
    width: 72,
    height: 72,
    borderRadius: 20,
    backgroundColor: "rgba(41, 121, 255, 0.1)",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "rgba(41, 121, 255, 0.2)",
  },
  loadingText: {
    color: "#6B9FFF",
    marginTop: 16,
    fontSize: 14,
    fontWeight: "500",
  },
  errorIconBox: {
    width: 72,
    height: 72,
    borderRadius: 20,
    backgroundColor: "rgba(239, 68, 68, 0.1)",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },
  errorTitle: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "700",
  },
  errorSubtitle: {
    color: "#6B9FFF",
    fontSize: 14,
    marginTop: 8,
    textAlign: "center",
  },
  retryBtn: {
    marginTop: 24,
    borderRadius: 14,
    overflow: "hidden",
  },
  retryBtnGradient: {
    paddingHorizontal: 32,
    paddingVertical: 14,
    borderRadius: 14,
  },
  retryBtnText: {
    color: "#FFFFFF",
    fontWeight: "700",
    fontSize: 15,
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 24,
    flexGrow: 1,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingTop: 8,
    paddingBottom: 16,
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  logoSmall: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: "rgba(41, 121, 255, 0.15)",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "rgba(41, 121, 255, 0.25)",
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: "800",
    color: "#FFFFFF",
    letterSpacing: 0.3,
  },
  headerSubtitle: {
    color: "#4A6080",
    fontSize: 13,
    marginTop: 1,
    fontWeight: "500",
  },
  newChatBtn: {
    borderRadius: 14,
    overflow: "hidden",
    shadowColor: "#2979FF",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 8,
  },
  newChatBtnGradient: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
});
