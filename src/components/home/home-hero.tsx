import { View, Text, StyleSheet } from "react-native";
import { LinearGradient } from "expo-linear-gradient";

const GRADIENT_COLORS = ["#3d6a9e", "#243d5c", "#0b1424"] as const;

type HomeHeroProps = {
  paddingTop: number;
  paddingHorizontal: number;
  nextPrayerName: string;
};

function TimeBlock({ value, label }: { value: string; label: string }) {
  return (
    <View style={styles.timeBlock}>
      <Text style={styles.timeValue}>{value}</Text>
      <Text style={styles.timeLabel}>{label}</Text>
    </View>
  );
}

export default function HomeHero({
  paddingTop,
  paddingHorizontal,
  nextPrayerName,
}: HomeHeroProps) {
  return (
    <LinearGradient
      colors={GRADIENT_COLORS}
      start={{ x: 0, y: 0 }}
      end={{ x: 0.4, y: 1 }}
      style={styles.gradient}
    >
      <View style={[styles.glowOrb, styles.glowOrbPrimary]} />
      <View style={[styles.glowOrb, styles.glowOrbSecondary]} />

      <View
        style={{
          paddingTop,
          paddingHorizontal,
          paddingBottom: 40,
        }}
      >
        <View style={styles.todaySection}>
          <Text style={styles.gregorianDate}>Monday, June 29</Text>

          <View style={styles.hijriRow}>
            <View style={styles.hijriDot} />
            <Text style={styles.hijriDate}>14 Muharram 1448 AH</Text>
          </View>
        </View>

        <View style={styles.countdownCard}>
          <LinearGradient
            colors={["rgba(255,255,255,0.14)", "rgba(255,255,255,0.05)"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.countdownGradient}
          >
            <View style={styles.countdownRow}>
              <View style={styles.countdownLeft}>
                <Text style={styles.countdownLabel}>
                  Time left until{" "}
                  <Text style={styles.nextPrayerName}>{nextPrayerName}</Text>
                </Text>

                <View style={styles.timerRow}>
                  <TimeBlock value="02" label="HRS" />
                  <Text style={styles.timerColon}>:</Text>
                  <TimeBlock value="14" label="MIN" />
                  <Text style={styles.timerColon}>:</Text>
                  <TimeBlock value="08" label="SEC" />
                </View>
              </View>
            </View>
          </LinearGradient>
        </View>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: {
    borderBottomLeftRadius: 36,
    borderBottomRightRadius: 36,
    overflow: "hidden",
  },
  glowOrb: {
    position: "absolute",
    borderRadius: 999,
  },
  glowOrbPrimary: {
    width: 200,
    height: 200,
    top: -50,
    right: -40,
    backgroundColor: "rgba(212, 175, 55, 0.1)",
  },
  glowOrbSecondary: {
    width: 140,
    height: 140,
    bottom: 20,
    left: -50,
    backgroundColor: "rgba(255, 255, 255, 0.05)",
  },
  todaySection: {
    alignItems: "center",
    marginBottom: 24,
  },
  gregorianDate: {
    color: "#ffffff",
    fontSize: 22,
    fontWeight: "700",
    lineHeight: 28,
    textAlign: "center",
  },
  hijriRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 10,
    gap: 8,
  },
  hijriDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#d4af37",
  },
  hijriDate: {
    color: "#e7c873",
    fontSize: 14,
    fontWeight: "600",
  },
  countdownCard: {
    borderRadius: 16,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.12)",
  },
  countdownGradient: {
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  countdownRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
  },
  countdownLeft: {
    flex: 1,
    alignItems: "center",
  },
  countdownRight: {
    width: 0,
    height: 0,
  },
  countdownLabel: {
    color: "rgba(255,255,255,0.6)",
    fontSize: 10,
    fontWeight: "600",
    letterSpacing: 1.4,
    textTransform: "uppercase",
    marginBottom: 8,
  },
  nextPrayerName: {
    color: "#e7c873",
    fontWeight: "900",
    letterSpacing: 0.2,
  },
  countdownSubtitle: {
    marginTop: 8,
    color: "rgba(255,255,255,0.75)",
    fontSize: 14,
    fontWeight: "600",
    textAlign: "center",
  },
  timerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 0,
  },
  timeBlock: {
    width: 56,
    height: 56,
    paddingVertical: 0,
    paddingHorizontal: 0,
    borderRadius: 12,
    backgroundColor: "rgba(0,0,0,0.25)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.1)",
    alignItems: "center",
    justifyContent: "center",
  },
  timeValue: {
    color: "#ffffff",
    fontSize: 18,
    fontWeight: "800",
    fontVariant: ["tabular-nums"],
    letterSpacing: 0.5,
  },
  timeLabel: {
    color: "rgba(255,255,255,0.45)",
    fontSize: 8,
    fontWeight: "700",
    letterSpacing: 1.2,
    marginTop: 2,
  },
  timerColon: {
    color: "rgba(255,255,255,0.3)",
    fontSize: 14,
    fontWeight: "700",
    marginHorizontal: 3,
    marginBottom: 8,
  },
});
