import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function AIExecutiveAlert() {
  const router = useRouter();

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* 🔴 CRITICAL HEADER */}
      <View style={styles.header}>
        <View style={styles.pulseContainer}>
<MaterialCommunityIcons name="robot-industrial" size={40} color="#ef4444" />
        </View>
        <Text style={styles.alertType}>AGENTIC PREDICTION</Text>
        <Text style={styles.mainTitle}>Battery Thermal Anomaly</Text>
      </View>

      {/* 📊 BENTO INSIGHT CARD */}
      <BlurView intensity={90} tint="light" style={styles.glassCard}>
        <View style={styles.row}>
            <View style={styles.dataPoint}>
                <Text style={styles.label}>RISK LEVEL</Text>
                <Text style={[styles.value, {color: '#dc2626'}]}>CRITICAL</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.dataPoint}>
                <Text style={styles.label}>DOWNTIME RISK</Text>
                <Text style={styles.value}>48 HOURS</Text>
            </View>
        </View>
      </BlurView>

      {/* 🤖 THE "WHY" (EXPLAINABLE AI) */}
      <View style={styles.insightBox}>
        <Text style={styles.insightTitle}>Agent Reasoning Engine</Text>
        <Text style={styles.description}>
          "Our AI agents identified a <Text style={styles.bold}>12% rise</Text> in internal resistance during rapid charging. Cross-referencing 5,000 similar Hero Vida units, this pattern indicates a <Text style={styles.bold}>92% probability</Text> of cell degradation within 120km."
        </Text>
      </View>

      {/* 🛠️ PROACTIVE ACTION TAKEN */}
      <View style={styles.actionCard}>
        <Ionicons name="shield-checkmark" size={20} color="#059669" />
        <Text style={styles.actionText}>
          Parts Reserved: <Text style={styles.bold}>Thermal Management Kit #H202</Text> at Hero Downtown Hub.
        </Text>
      </View>

      {/* 🔘 QUALIFYING CTA */}
      <TouchableOpacity 
        style={styles.cta} 
        onPress={() => router.push('/booking')}
        activeOpacity={0.9}
      >
        <LinearGradient 
          colors={['#ef4444', '#b91c1c']} 
          style={styles.buttonGradient}
        >
          <Text style={styles.ctaText}>Execute Proactive Servicing</Text>
          <Ionicons name="flash" size={18} color="#fff" />
        </LinearGradient>
      </TouchableOpacity>

      <Text style={styles.footer}>SYNCED TO OEM MANUFACTURING QUALITY LOOP</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fdfcfc' },
  content: { padding: 25, alignItems: 'center', paddingTop: 80 },
  header: { alignItems: 'center', marginBottom: 30 },
  pulseContainer: { backgroundColor: '#fee2e2', padding: 20, borderRadius: 100, marginBottom: 15 },
  alertType: { fontSize: 12, fontWeight: '800', color: '#ef4444', letterSpacing: 2 },
  mainTitle: { fontSize: 26, fontWeight: '900', color: '#1e293b', marginTop: 5 },
  glassCard: { width: '100%', padding: 20, borderRadius: 24, overflow: 'hidden', backgroundColor: 'rgba(255,255,255,0.7)', borderWidth: 1, borderColor: '#f1f5f9', elevation: 2 },
  row: { flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center' },
  dataPoint: { alignItems: 'center' },
  label: { fontSize: 10, fontWeight: '700', color: '#94a3b8', marginBottom: 5 },
  value: { fontSize: 18, fontWeight: '800', color: '#1e293b' },
  divider: { width: 1, height: 30, backgroundColor: '#e2e8f0' },
  insightBox: { width: '100%', marginTop: 25, backgroundColor: '#fff', padding: 20, borderRadius: 24, borderLeftWidth: 5, borderLeftColor: '#ef4444' },
  insightTitle: { fontSize: 14, fontWeight: '800', color: '#1e293b', marginBottom: 10, textTransform: 'uppercase' },
  description: { fontSize: 14, color: '#475569', lineHeight: 22 },
  bold: { fontWeight: '700', color: '#0f172a' },
  actionCard: { flexDirection: 'row', width: '100%', marginTop: 20, backgroundColor: '#f0fdf4', padding: 15, borderRadius: 16, alignItems: 'center', gap: 10 },
  actionText: { fontSize: 12, color: '#065f46', flex: 1 },
  cta: { width: '100%', marginTop: 40 },
  buttonGradient: { flexDirection: 'row', padding: 20, borderRadius: 20, justifyContent: 'center', alignItems: 'center', gap: 10 },
  ctaText: { color: '#fff', fontSize: 17, fontWeight: '800' },
  footer: { marginTop: 30, fontSize: 10, fontWeight: '800', color: '#cbd5e1', letterSpacing: 1 },
});