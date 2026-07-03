import { useAuth, useUser } from "@clerk/clerk-expo";
import { View, Text, ScrollView, Pressable, StyleSheet } from "react-native";
import { Image } from "expo-image";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";

const MENU_SECTIONS = [
  {
    title: "Account",
    items: [
      { icon: "person-outline", label: "Edit Profile", color: "#2979FF" },
      { icon: "shield-checkmark-outline", label: "Privacy & Security", color: "#10B981" },
      { icon: "notifications-outline", label: "Notifications", value: "On", color: "#7B2FF7" },
    ],
  },
  {
    title: "Preferences",
    items: [
      { icon: "moon-outline", label: "Dark Mode", value: "On", color: "#6366F1" },
      { icon: "language-outline", label: "Language", value: "English", color: "#00B4D8" },
      { icon: "cloud-outline", label: "Data & Storage", value: "1.2 GB", color: "#14B8A6" },
    ],
  },
  {
    title: "Support",
    items: [
      { icon: "help-circle-outline", label: "Help Center", color: "#F59E0B" },
      { icon: "chatbubble-outline", label: "Contact Us", color: "#2979FF" },
      { icon: "star-outline", label: "Rate the App", color: "#00E5FF" },
    ],
  },
];

const ProfileTab = () => {
  const { signOut } = useAuth();
  const { user } = useUser();

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={["#060B18", "#0A1628", "#0D1B3E"]}
        style={StyleSheet.absoluteFillObject}
      />
      <SafeAreaView style={styles.safeArea} edges={["top"]}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* Header Banner */}
          <View style={styles.headerBanner}>
            <LinearGradient
              colors={["#1565C0", "#2979FF", "#7B2FF7"]}
              style={StyleSheet.absoluteFillObject}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            />
            {/* Decorative circles */}
            <View style={styles.decorCircle1} />
            <View style={styles.decorCircle2} />
          </View>

          {/* PROFILE CARD */}
          <View style={styles.profileCard}>
            <View style={styles.avatarSection}>
              {/* Avatar with glow ring */}
              <View style={styles.avatarGlowRing}>
                <LinearGradient
                  colors={["#2979FF", "#7B2FF7"]}
                  style={styles.avatarGradientRing}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                >
                  <View style={styles.avatarInnerBorder}>
                    <Image
                      source={user?.imageUrl}
                      style={styles.avatarImage}
                      contentFit="cover"
                    />
                  </View>
                </LinearGradient>
              </View>

              {/* Camera button */}
              <Pressable style={styles.cameraBtn}>
                <LinearGradient
                  colors={["#1565C0", "#2979FF"]}
                  style={StyleSheet.absoluteFillObject}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                />
                <Ionicons name="camera" size={14} color="#FFFFFF" />
              </Pressable>
            </View>

            <Text style={styles.userName}>
              {user?.firstName} {user?.lastName}
            </Text>
            <Text style={styles.userEmail}>
              {user?.emailAddresses[0]?.emailAddress}
            </Text>

            {/* Online badge */}
            <View style={styles.onlineBadge}>
              <View style={styles.onlineDot} />
              <Text style={styles.onlineText}>Online</Text>
            </View>

            {/* Stats row */}
            <View style={styles.statsRow}>
              <View style={styles.statItem}>
                <Text style={styles.statValue}>142</Text>
                <Text style={styles.statLabel}>Messages</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.statItem}>
                <Text style={styles.statValue}>18</Text>
                <Text style={styles.statLabel}>Chats</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.statItem}>
                <Text style={styles.statValue}>5</Text>
                <Text style={styles.statLabel}>Groups</Text>
              </View>
            </View>
          </View>

          {/* MENU SECTIONS */}
          {MENU_SECTIONS.map((section) => (
            <View key={section.title} style={styles.section}>
              <Text style={styles.sectionTitle}>{section.title}</Text>
              <View style={styles.sectionCard}>
                {section.items.map((item, index) => (
                  <Pressable key={item.label}>
                    {({ pressed }) => (
                      <View
                        style={[
                          styles.menuItem,
                          index < section.items.length - 1 && styles.menuItemBorder,
                          pressed && styles.menuItemPressed,
                        ]}
                      >
                        <View
                          style={[
                            styles.menuIconBox,
                            { backgroundColor: `${item.color}1A` },
                          ]}
                        >
                          <Ionicons name={item.icon as any} size={20} color={item.color} />
                        </View>
                        <Text style={styles.menuLabel}>{item.label}</Text>
                        {item.value && (
                          <Text style={styles.menuValue}>{item.value}</Text>
                        )}
                        <Ionicons name="chevron-forward" size={16} color="#3A5080" />
                      </View>
                    )}
                  </Pressable>
                ))}
              </View>
            </View>
          ))}

          {/* Logout Button */}
          <Pressable onPress={() => signOut()}>
            {({ pressed }) => (
              <View style={[styles.logoutBtn, pressed && { opacity: 0.75 }]}>
                <View style={styles.logoutBtnInner}>
                  <Ionicons name="log-out-outline" size={20} color="#EF4444" />
                  <Text style={styles.logoutText}>Log Out</Text>
                </View>
              </View>
            )}
          </Pressable>

          <Text style={styles.versionText}>AdoTalk v1.0.0</Text>
        </ScrollView>
      </SafeAreaView>
    </View>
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
  scrollContent: {
    paddingBottom: 48,
  },
  headerBanner: {
    height: 120,
    overflow: "hidden",
    position: "relative",
  },
  decorCircle1: {
    position: "absolute",
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: "rgba(255,255,255,0.08)",
    top: -60,
    right: -40,
  },
  decorCircle2: {
    position: "absolute",
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: "rgba(255,255,255,0.06)",
    bottom: -30,
    left: 40,
  },
  profileCard: {
    marginHorizontal: 20,
    marginTop: -50,
    backgroundColor: "#0F1A2E",
    borderRadius: 24,
    paddingTop: 0,
    paddingBottom: 20,
    paddingHorizontal: 20,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(41, 121, 255, 0.15)",
    shadowColor: "#2979FF",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 10,
  },
  avatarSection: {
    position: "relative",
    marginTop: -30,
    marginBottom: 12,
  },
  avatarGlowRing: {
    shadowColor: "#2979FF",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.7,
    shadowRadius: 20,
    elevation: 15,
  },
  avatarGradientRing: {
    width: 100,
    height: 100,
    borderRadius: 50,
    padding: 3,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarInnerBorder: {
    width: 94,
    height: 94,
    borderRadius: 47,
    overflow: "hidden",
    backgroundColor: "#0F1A2E",
    borderWidth: 2,
    borderColor: "#0F1A2E",
  },
  avatarImage: {
    width: 94,
    height: 94,
    borderRadius: 47,
  },
  cameraBtn: {
    position: "absolute",
    bottom: 2,
    right: 2,
    width: 30,
    height: 30,
    borderRadius: 15,
    overflow: "hidden",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: "#060B18",
  },
  userName: {
    fontSize: 22,
    fontWeight: "800",
    color: "#FFFFFF",
    letterSpacing: 0.3,
  },
  userEmail: {
    color: "#4A6080",
    fontSize: 13,
    marginTop: 4,
    fontWeight: "500",
  },
  onlineBadge: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 10,
    backgroundColor: "rgba(16, 185, 129, 0.12)",
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "rgba(16, 185, 129, 0.25)",
    gap: 6,
  },
  onlineDot: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
    backgroundColor: "#10B981",
  },
  onlineText: {
    color: "#10B981",
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 0.5,
  },
  statsRow: {
    flexDirection: "row",
    marginTop: 20,
    width: "100%",
    backgroundColor: "rgba(41, 121, 255, 0.06)",
    borderRadius: 16,
    paddingVertical: 14,
    borderWidth: 1,
    borderColor: "rgba(41, 121, 255, 0.1)",
  },
  statItem: {
    flex: 1,
    alignItems: "center",
  },
  statValue: {
    fontSize: 20,
    fontWeight: "800",
    color: "#FFFFFF",
  },
  statLabel: {
    fontSize: 11,
    color: "#4A6080",
    marginTop: 2,
    fontWeight: "500",
  },
  statDivider: {
    width: 1,
    backgroundColor: "rgba(41, 121, 255, 0.15)",
    marginVertical: 4,
  },
  section: {
    marginTop: 24,
    marginHorizontal: 20,
  },
  sectionTitle: {
    color: "#3A5080",
    fontSize: 11,
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 1.2,
    marginBottom: 8,
    marginLeft: 4,
  },
  sectionCard: {
    backgroundColor: "#0F1A2E",
    borderRadius: 18,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "rgba(41, 121, 255, 0.1)",
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 14,
    gap: 12,
  },
  menuItemBorder: {
    borderBottomWidth: 1,
    borderBottomColor: "rgba(41, 121, 255, 0.08)",
  },
  menuItemPressed: {
    backgroundColor: "rgba(41, 121, 255, 0.06)",
  },
  menuIconBox: {
    width: 38,
    height: 38,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  menuLabel: {
    flex: 1,
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "600",
  },
  menuValue: {
    color: "#4A6080",
    fontSize: 13,
    fontWeight: "500",
    marginRight: 4,
  },
  logoutBtn: {
    marginHorizontal: 20,
    marginTop: 28,
    backgroundColor: "rgba(239, 68, 68, 0.08)",
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "rgba(239, 68, 68, 0.2)",
    overflow: "hidden",
  },
  logoutBtnInner: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 16,
    gap: 8,
  },
  logoutText: {
    color: "#EF4444",
    fontWeight: "700",
    fontSize: 15,
  },
  versionText: {
    textAlign: "center",
    color: "#1E2E48",
    fontSize: 12,
    marginTop: 20,
    fontWeight: "500",
  },
});

export default ProfileTab;
