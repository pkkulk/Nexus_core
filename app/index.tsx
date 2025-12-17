import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient'; // Ensure expo-linear-gradient is installed
import { useRouter } from 'expo-router';
import React from 'react';

import { Dimensions, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const { width } = Dimensions.get('window');

export default function SmartDashboard() {
  const vehicleData = {
    id: 'MH12-AB-1234',
    model: 'Hero Vida V1 Pro', // Aligned with potential sponsor
    healthStatus: 'PREDICTIVE ALERT',
    healthScore: 68,
    predictedIssue: 'Battery Thermal Anomaly',
    predictionTime: 'Optimal Fix: Within 48 Hours',
    insight: 'AI Agents detected a 12% rise in internal resistance during rapid charging cycles.',
  };
const router = useRouter();

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* 🔷 AGENTIC HEADER */}
      <LinearGradient colors={['#0f172a', '#1e293b']} style={styles.header}>
        <View style={styles.headerTop}>
          <MaterialCommunityIcons name="molecule" size={28} color="#38bdf8" />
          <Text style={styles.brandText}>NEXUS <Text style={styles.aiText}>AI</Text></Text>
        </View>
        <Text style={styles.headerSub}>Autonomous Aftersales Intelligence</Text>
      </LinearGradient>

      {/* 🚗 VEHICLE IDENTITY CHIP */}
      <View style={styles.idChip}>
        <View style={styles.row}>
          <View style={styles.iconCircle}>
            <Ionicons name="car-sport" size={20} color="#fff" />
          </View>
          <View style={{ marginLeft: 12 }}>
            <Text style={styles.vehicleId}>{vehicleData.id}</Text>
            <Text style={styles.vehicleModel}>{vehicleData.model}</Text>
          </View>
          <View style={styles.activeBadge}>
            <Text style={styles.activeText}>Live IoT Feed</Text>
          </View>
        </View>
      </View>

      {/* ❤️ INTELLIGENT HEALTH GAUGE */}
      <View style={styles.mainCard}>
        <Text style={styles.sectionTitle}>System Integrity Score</Text>
        <View style={styles.gaugeContainer}>
          <View style={styles.scoreCircle}>
             <Text style={styles.scoreText}>{vehicleData.healthScore}</Text>
             <Text style={styles.scoreUnit}>/100</Text>
          </View>
          <View style={styles.statusInfo}>
             <Text style={styles.statusLabel}>{vehicleData.healthStatus}</Text>
             <Text style={styles.lastScan}>Continuous Monitoring Active</Text>
          </View>
        </View>
      </View>

      {/* ⚠️ THE "AGENTIC" INSIGHT CARD */}
      <LinearGradient colors={['#fff', '#fefce8']} style={[styles.card, styles.alertCard]}>
        <View style={styles.alertHeader}>
          <MaterialCommunityIcons name="robot-mower-outline" size={24} color="#ca8a04" />
          <Text style={styles.alertTitle}>Agentic Decision Engine</Text>
        </View>

        <View style={styles.issueBox}>
          <Text style={styles.issueText}>{vehicleData.predictedIssue}</Text>
          <Text style={styles.predictionText}>{vehicleData.predictionTime}</Text>
        </View>

        <Text style={styles.explanationText}>
          {vehicleData.insight}
        </Text>
        
        <View style={styles.divider} />
        
        <Text style={styles.actionPrompt}>
          Agent Suggestion: Auto-allocate spare parts at Downtown Service Hub.
        </Text>
      </LinearGradient>

      {/* 🔘 PRIMARY CTA */}
   <TouchableOpacity
  activeOpacity={0.8}
  style={styles.cta}
  onPress={() => router.push('/alert')}
>

        <LinearGradient 
          start={{x: 0, y: 0}} end={{x: 1, y: 0}}
          colors={['#0284c7', '#0369a1']} 
          style={styles.ctaGradient}
        >
          <Text style={styles.ctaText}>Execute Proactive Booking</Text>
          <Ionicons name="arrow-forward" size={18} color="#fff" />
        </LinearGradient>
      </TouchableOpacity>

      <Text style={styles.footer}>
        Powered by Closed-Loop Manufacturing Insights
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8fafc' },
  header: { paddingTop: 60, paddingBottom: 30, paddingHorizontal: 25, borderBottomLeftRadius: 30, borderBottomRightRadius: 30 },
  headerTop: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  brandText: { color: '#fff', fontSize: 22, fontWeight: '800', letterSpacing: 1 },
  aiText: { color: '#38bdf8' },
  headerSub: { color: '#94a3b8', fontSize: 12, marginTop: 4, textTransform: 'uppercase', letterSpacing: 1 },
  idChip: { backgroundColor: '#fff', marginHorizontal: 20, marginTop: -25, padding: 15, borderRadius: 20, elevation: 10, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 10 },
  iconCircle: { backgroundColor: '#334155', padding: 8, borderRadius: 12 },
  vehicleId: { fontSize: 16, fontWeight: '700', color: '#1e293b' },
  vehicleModel: { fontSize: 13, color: '#64748b' },
  activeBadge: { marginLeft: 'auto', backgroundColor: '#f0fdf4', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8 },
  activeText: { color: '#16a34a', fontSize: 10, fontWeight: '700' },
  mainCard: { backgroundColor: '#fff', margin: 20, padding: 20, borderRadius: 24, elevation: 2 },
  sectionTitle: { fontSize: 14, fontWeight: '600', color: '#475569', marginBottom: 15, textTransform: 'uppercase' },
  gaugeContainer: { flexDirection: 'row', alignItems: 'center' },
  scoreCircle: { height: 70, width: 70, borderRadius: 35, borderWidth: 6, borderColor: '#f1f5f9', borderTopColor: '#eab308', alignItems: 'center', justifyContent: 'center' },
  scoreText: { fontSize: 22, fontWeight: '800', color: '#1e293b' },
  scoreUnit: { fontSize: 10, color: '#64748b' },
  statusInfo: { marginLeft: 20 },
  statusLabel: { fontSize: 18, fontWeight: '800', color: '#ca8a04' },
  lastScan: { fontSize: 11, color: '#94a3b8', marginTop: 2 },
  card: { marginHorizontal: 20, marginBottom: 20, padding: 20, borderRadius: 24, elevation: 2 },
  alertCard: { borderWidth: 1, borderColor: '#fef08a' },
  alertHeader: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 12 },
  alertTitle: { fontSize: 14, fontWeight: '700', color: '#854d0e' },
  issueBox: { marginBottom: 12 },
  issueText: { fontSize: 17, fontWeight: '700', color: '#1e293b' },
  predictionText: { fontSize: 14, color: '#b91c1c', fontWeight: '600' },
  explanationText: { fontSize: 13, color: '#475569', lineHeight: 18 },
  divider: { height: 1, backgroundColor: '#e2e8f0', marginVertical: 15 },
  actionPrompt: { fontSize: 12, fontStyle: 'italic', color: '#1e293b', fontWeight: '600' },
  cta: { marginHorizontal: 20, marginBottom: 10 },
  ctaGradient: { flexDirection: 'row', paddingVertical: 18, borderRadius: 18, alignItems: 'center', justifyContent: 'center', gap: 10 },
  ctaText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  footer: { textAlign: 'center', fontSize: 11, color: '#94a3b8', marginBottom: 30, textTransform: 'uppercase', letterSpacing: 0.5 },
  row: { flexDirection: 'row', alignItems: 'center' },
});