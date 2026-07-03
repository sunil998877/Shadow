import UserItem from "@/components/UserItem";
import { useGetOrCreateChat } from "@/hooks/useChats";
import { useUsers } from "@/hooks/useUsers";
import { useSocketStore } from "@/lib/socket";
import { getChatHref } from "@/lib/chat-navigation";
import { User } from "@/types";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  Text,
  TextInput,
  View,
  ScrollView,
  StyleSheet,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";

const NewChatScreen = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const { data: allUsers, isLoading } = useUsers();
  const { mutate: getOrCreateChat, isPending: isCreatingChat } = useGetOrCreateChat();
  const { onlineUsers } = useSocketStore();

  const users = allUsers?.filter((u) => {
    if (!searchQuery.trim()) return true;
    const query = searchQuery.toLowerCase();
    return u.name?.toLowerCase().includes(query) || u.email?.toLowerCase().includes(query);
  });

  const handleUserSelect = (user: User) => {
    getOrCreateChat(user._id, {
      onSuccess: (chat) => {
        router.dismiss();
        setTimeout(() => {
          router.push(getChatHref(chat));
        }, 100);
      },
    });
  };

  return (
    <SafeAreaView style={styles.overlay} edges={["top"]}>
      <View style={styles.sheetWrapper}>
        {/* Bottom sheet panel */}
        <View style={styles.sheet}>
          {/* Drag handle */}
          <View style={styles.dragHandleRow}>
            <View style={styles.dragHandle} />
          </View>

          {/* Header */}
          <View style={styles.header}>
            <Pressable onPress={() => router.back()}>
              {({ pressed }) => (
                <View style={[styles.closeBtn, pressed && { opacity: 0.7 }]}>
                  <Ionicons name="close" size={18} color="#2979FF" />
                </View>
              )}
            </Pressable>
            <View style={styles.headerText}>
              <Text style={styles.headerTitle}>New Chat</Text>
              <Text style={styles.headerSubtitle}>Pick someone to message</Text>
            </View>
          </View>

          {/* Search bar */}
          <View style={styles.searchContainer}>
            <View style={styles.searchBar}>
              <Ionicons name="search" size={17} color="#3A5080" style={styles.searchIcon} />
              <TextInput
                placeholder="Search by name or email"
                placeholderTextColor="#3A5080"
                style={styles.searchInput}
                value={searchQuery}
                onChangeText={setSearchQuery}
                autoCapitalize="none"
              />
              {searchQuery.length > 0 && (
                <Pressable onPress={() => setSearchQuery("")} style={styles.clearBtn}>
                  <Ionicons name="close-circle" size={17} color="#3A5080" />
                </Pressable>
              )}
            </View>
          </View>

          {/* User list */}
          <View style={styles.listArea}>
            {isCreatingChat || isLoading ? (
              <View style={styles.centered}>
                <View style={styles.loadingBox}>
                  <ActivityIndicator size="large" color="#2979FF" />
                </View>
                <Text style={styles.loadingText}>Finding people...</Text>
              </View>
            ) : !users || users.length === 0 ? (
              <View style={styles.centered}>
                <View style={styles.emptyIconBox}>
                  <Ionicons name="person-outline" size={32} color="#3A5080" />
                </View>
                <Text style={styles.emptyTitle}>No users found</Text>
                <Text style={styles.emptySubtitle}>Try a different search term</Text>
              </View>
            ) : (
              <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
              >
                {/* Section label */}
                <View style={styles.sectionLabelRow}>
                  <Text style={styles.sectionLabel}>People</Text>
                  <View style={styles.countBadge}>
                    <Text style={styles.countText}>{users.length}</Text>
                  </View>
                </View>

                {users.map((user) => (
                  <UserItem
                    key={user._id}
                    user={user}
                    isOnline={onlineUsers.has(user._id)}
                    onPress={() => handleUserSelect(user)}
                  />
                ))}
              </ScrollView>
            )}
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(6, 11, 24, 0.75)",
  },
  sheetWrapper: {
    flex: 1,
    justifyContent: "flex-end",
  },
  sheet: {
    height: "92%",
    backgroundColor: "#080F1E",
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    overflow: "hidden",
    borderTopWidth: 1,
    borderColor: "rgba(41, 121, 255, 0.15)",
  },
  dragHandleRow: {
    alignItems: "center",
    paddingTop: 12,
    paddingBottom: 4,
  },
  dragHandle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: "rgba(41, 121, 255, 0.2)",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 16,
    gap: 14,
  },
  closeBtn: {
    width: 40,
    height: 40,
    borderRadius: 13,
    backgroundColor: "rgba(41, 121, 255, 0.1)",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "rgba(41, 121, 255, 0.2)",
  },
  headerText: {
    flex: 1,
  },
  headerTitle: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "800",
    letterSpacing: 0.3,
  },
  headerSubtitle: {
    color: "#4A6080",
    fontSize: 13,
    marginTop: 2,
    fontWeight: "400",
  },
  searchContainer: {
    paddingHorizontal: 20,
    paddingBottom: 12,
  },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#0F1A2E",
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: "rgba(41, 121, 255, 0.15)",
    gap: 10,
  },
  searchIcon: {
    marginRight: 2,
  },
  searchInput: {
    flex: 1,
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "400",
  },
  clearBtn: {
    padding: 2,
  },
  listArea: {
    flex: 1,
    paddingHorizontal: 16,
  },
  centered: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  loadingBox: {
    width: 64,
    height: 64,
    borderRadius: 18,
    backgroundColor: "rgba(41, 121, 255, 0.1)",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "rgba(41, 121, 255, 0.2)",
  },
  loadingText: {
    color: "#4A6080",
    marginTop: 14,
    fontSize: 14,
    fontWeight: "500",
  },
  emptyIconBox: {
    width: 72,
    height: 72,
    borderRadius: 22,
    backgroundColor: "rgba(41, 121, 255, 0.06)",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 14,
    borderWidth: 1,
    borderColor: "rgba(41, 121, 255, 0.1)",
  },
  emptyTitle: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "700",
  },
  emptySubtitle: {
    color: "#4A6080",
    fontSize: 13,
    marginTop: 6,
    textAlign: "center",
  },
  scrollContent: {
    paddingBottom: 32,
    paddingTop: 4,
  },
  sectionLabelRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 10,
    paddingHorizontal: 4,
  },
  sectionLabel: {
    color: "#3A5080",
    fontSize: 11,
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 1.2,
  },
  countBadge: {
    backgroundColor: "rgba(41, 121, 255, 0.15)",
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "rgba(41, 121, 255, 0.2)",
  },
  countText: {
    color: "#6B9FFF",
    fontSize: 11,
    fontWeight: "700",
  },
});

export default NewChatScreen;
