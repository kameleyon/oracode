export const defaultCode = `import React, { useRef, useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  TextInput,
  Pressable,
  Image,
  Dimensions,
  Animated,
  ScrollView,
} from "react-native";

const { width } = Dimensions.get("window");
const GUTTER = 14;
const TILE = (width - GUTTER * 3) / 2;

export default function App() {
  return (
    <View style={styles.bg}>
      <SafeAreaView style={{ flex: 1 }}>
        <ScrollView
          contentContainerStyle={{ paddingBottom: 90 }}
          showsVerticalScrollIndicator={false}
        >
          <Header />
          <ChatCard />

          <View style={styles.grid}>
            <TarotTile />
            <Tile title="Cardology of the Day" subtitle="Queen of Hearts" body="Love">
              <IconBadge name="cards" />
            </Tile>

            <Tile title="Astrology Today" subtitle="Sun" body={"conjunct\\nMoon"}>
              <IconBadge name="sun" />
            </Tile>

            <Tile title="I Ching Hexagram of the Day" subtitle="Renewal," body="resources">
              <IconBadge name="yin-yang" />
            </Tile>

            <ArticlesTile />
          </View>

          <BottomSplit />

        </ScrollView>

        <BottomTabs />
      </SafeAreaView>
    </View>
  );
}

/* ---------- Header ---------- */
const Header = () => {
  return (
    <View style={styles.header}>
      <View
        style={{ width: 28, height: 28, marginRight: 10, backgroundColor: "#CFFCF5", borderRadius: 14 }}
      />
      <Text style={styles.brand}>
        oracode
        <Text style={{ color: "#47E9D4" }}>.app</Text>
      </Text>
    </View>
  );
};

/* ---------- Chat Card ---------- */
const ChatCard = () => {
  return (
    <View style={[styles.card, { padding: 16, marginTop: 8 }]}>
      <Text style={styles.cardTitle}>Chat with Oracle AI</Text>
      <View style={styles.searchRow}>
        <TextInput
          placeholder="Ask anything..."
          placeholderTextColor="#9ED3CD"
          style={styles.input}
        />
        <Text style={{ color: "#88EDE0", fontSize: 20 }}>›</Text>
      </View>

      <Pressable style={({ pressed }) => [styles.cta, pressed && { opacity: 0.9 }]}>
        <Text style={styles.ctaText}>Start a question</Text>
      </Pressable>
    </View>
  );
};

/* ---------- Generic Tile ---------- */
const Tile = ({ title, subtitle, body, children }) => {
  return (
    <View style={styles.tile}>
      <Text style={styles.tileTitle}>{title}</Text>
      <View style={{ flexDirection: "row", alignItems: "center", marginTop: 8 }}>
        {children}
        <View style={{ marginLeft: 10, flexShrink: 1 }}>
          {subtitle ? <Text style={styles.tileSubtitle}>{subtitle}</Text> : null}
          {body ? <Text style={styles.tileBody}>{body}</Text> : null}
        </View>
      </View>
    </View>
  );
};

/* ---------- Tarot flip tile ---------- */
const TarotTile = () => {
  const anim = useRef(new Animated.Value(0)).current;
  const [flipped, setFlipped] = useState(false);

  const flip = () => {
    Animated.timing(anim, {
      toValue: flipped ? 0 : 1,
      duration: 450,
      useNativeDriver: true,
    }).start(() => setFlipped(!flipped));
  };

  const rotateY = anim.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "180deg"],
  });

  const rotateYBack = anim.interpolate({
    inputRange: [0, 1],
    outputRange: ["180deg", "360deg"],
  });

  return (
    <View style={styles.tile}>
      <Text style={styles.tileTitle}>Tarot of the Day</Text>

      <Pressable onPress={flip} style={{ marginTop: 12, alignItems: "center" }}>
        {/* Front */}
        <Animated.View
          style={[
            styles.tarotCard,
            {
              transform: [{ rotateY }],
            },
          ]}
        >
          <View style={{
            width: "100%",
            height: "100%",
            borderRadius: 12,
            backgroundColor: "#133F4B",
            justifyContent: "center",
            alignItems: "center"
          }}>
            <Text style={{ color: "#7AF2E6", fontSize: 32 }}>🎴</Text>
          </View>
        </Animated.View>

        {/* Back */}
        <Animated.View
          pointerEvents="none"
          style={[
            styles.tarotCard,
            styles.tarotBack,
            {
              position: "absolute",
              transform: [{ rotateY: rotateYBack }],
            },
          ]}
        >
          <Text style={styles.tarotBackTitle}>The High Priestess</Text>
          <Text style={styles.tarotBackBody}>Intuition, mystery</Text>
          <View style={styles.pill}>
            <Text style={styles.pillText}>Tap to flip</Text>
          </View>
        </Animated.View>
      </Pressable>
    </View>
  );
};

/* ---------- Articles tile ---------- */
const ArticlesTile = () => {
  return (
    <View style={[styles.tile, { height: TILE, justifyContent: "center" }]}>
      <Text style={styles.tileTitle}>Articles</Text>
      <View style={{ height: 1, backgroundColor: "rgba(255,255,255,0.15)", marginVertical: 12 }} />
      <Text style={styles.articleItem}>Useful reading</Text>
      <Text style={styles.articleItem}>Beginner's guide to I Ching</Text>
      <Text style={styles.articleItem}>Tarot spreads that don't suck</Text>
    </View>
  );
};

/* ---------- Bottom split: Profile / Usage / History + Articles ---------- */
const BottomSplit = () => {
  return (
    <View style={styles.bottomRow}>
      <View style={[styles.card, { flex: 1, paddingVertical: 14 }]}>
        <Row icon="👤" text="Profile" />
        <Row icon="⏱" text="Usage" />
        <Row icon="🔄" text="History" last />
      </View>

      <View style={{ width: GUTTER }} />

      <View style={[styles.card, { flex: 1, padding: 14 }]}>
        <Text style={styles.tileTitle}>Articles</Text>
        <View style={{ height: 1, backgroundColor: "rgba(255,255,255,0.15)", marginVertical: 10 }} />
        <Text style={styles.articleItem}>See full reading</Text>
      </View>
    </View>
  );
};

const Row = ({ icon, text, last }) => (
  <View
    style={[
      styles.row,
      !last && { borderBottomColor: "rgba(255,255,255,0.08)", borderBottomWidth: StyleSheet.hairlineWidth },
    ]}
  >
    <Text style={{ fontSize: 20 }}>{icon}</Text>
    <Text style={styles.rowText}>{text}</Text>
    <Text style={{ color: "#8BDDD4", fontSize: 18 }}>›</Text>
  </View>
);

/* ---------- Bottom tabs ---------- */
const BottomTabs = () => (
  <View style={styles.tabs}>
    <Tab icon="🏠" label="Home" active />
    <Tab icon="🎴" label="Readings" />
    <Tab icon="📚" label="Library" />
    <Tab icon="💰" label="Price" />
    <Tab icon="👤" label="Profile" />
  </View>
);

const Tab = ({ icon, label, active }) => (
  <View style={[styles.tab, active && { opacity: 1 }]}>
    <Text style={{ fontSize: 22 }}>{icon}</Text>
    <Text style={styles.tabText}>{label}</Text>
  </View>
);

/* ---------- Small helpers ---------- */
const IconBadge = ({ name }) => {
  const size = 44;
  const icons = {
    cards: "🎴",
    sun: "☀️",
    "yin-yang": "☯️"
  };

  return (
    <View style={[styles.badge, { width: size, height: size }]}>
      <Text style={{ fontSize: 22 }}>{icons[name]}</Text>
    </View>
  );
};

/* ---------- Styles ---------- */
const styles = StyleSheet.create({
  bg: {
    flex: 1,
    background: "linear-gradient(135deg, #0b3a5d 0%, #0a7e7a 100%)"
  },
  header: {
    paddingHorizontal: GUTTER,
    paddingTop: 6,
    flexDirection: "row",
    alignItems: "center",
  },
  brand: {
    color: "#E7FFFB",
    fontSize: 26,
    fontWeight: "600",
    letterSpacing: 0.2,
  },

  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    paddingHorizontal: GUTTER,
    paddingTop: 8,
  },

  card: {
    backgroundColor: "rgba(7,27,38,0.55)",
    borderRadius: 18,
    marginHorizontal: GUTTER,
    marginTop: 14,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.06)",
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowOffset: { width: 0, height: 8 },
    shadowRadius: 18,
  },

  searchRow: {
    marginTop: 12,
    paddingHorizontal: 12,
    height: 48,
    borderRadius: 14,
    backgroundColor: "rgba(22,61,74,0.6)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.06)",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  input: {
    color: "#E7FFFB",
    flex: 1,
    marginRight: 8,
    fontSize: 16,
  },
  cta: {
    height: 50,
    marginTop: 12,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(25,112,114,0.55)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.06)",
  },
  ctaText: { color: "#D8FFFB", fontSize: 18, fontWeight: "600" },
  cardTitle: { color: "#D9FFFB", fontSize: 20, fontWeight: "700" },

  tile: {
    width: TILE,
    height: TILE * 1.1,
    backgroundColor: "rgba(7,27,38,0.55)",
    marginTop: GUTTER,
    borderRadius: 18,
    padding: 14,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.06)",
  },
  tileTitle: { color: "#E6FFFB", fontSize: 20, fontWeight: "700" },
  tileSubtitle: { color: "#D6FFF9", fontSize: 22, fontWeight: "700" },
  tileBody: { color: "#ACF4EA", fontSize: 16, marginTop: 2 },

  tarotCard: {
    width: TILE - 28,
    height: TILE * 1.1 - 76,
    borderRadius: 12,
    backgroundColor: "rgba(19,63,75,0.8)",
  },
  tarotBack: {
    justifyContent: "center",
    alignItems: "center",
  },
  tarotBackTitle: { color: "#E9FFFC", fontSize: 18, fontWeight: "700" },
  tarotBackBody: { color: "#B8F7EE", marginTop: 6 },
  pill: {
    marginTop: 12,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: "rgba(71,233,212,0.2)",
  },
  pillText: { color: "#A0FFF4", fontSize: 12 },

  articleItem: { color: "#CFF7F1", marginBottom: 6, fontSize: 15 },

  bottomRow: {
    flexDirection: "row",
    paddingHorizontal: GUTTER,
    marginTop: 14,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  rowText: {
    color: "#E5FFFB",
    fontSize: 16,
    flex: 1,
    marginLeft: 10,
  },

  badge: {
    borderRadius: 12,
    backgroundColor: "#7AF2E6",
    justifyContent: "center",
    alignItems: "center",
  },

  tabs: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    height: 74,
    backgroundColor: "rgba(7,27,38,0.75)",
    borderTopWidth: 1,
    borderTopColor: "rgba(255,255,255,0.08)",
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    paddingHorizontal: 10,
  },
  tab: { alignItems: "center", opacity: 0.95 },
  tabText: { color: "#CFFFF7", fontSize: 12, marginTop: 2 },
});
`
