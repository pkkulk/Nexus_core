import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useState } from 'react';
import { ActivityIndicator, Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function BookingSuccessModal({ visible, onClose }) {
  const [isSyncing, setIsSyncing] = useState(true);

  // Simulate AI Agent syncing data to the OEM loop
  setTimeout(() => setIsSyncing(false), 2000);

  return (
    <Modal visible={visible} transparent animationType="fade">
      <BlurView intensity={90} tint="dark" style={styles.overlay}>
        <View style={styles.modalCard}>
          
          {isSyncing ? (
            <View style={styles.syncingBox}>
              <ActivityIndicator size="large" color="#38bdf8" />
              <Text style={styles.syncText}>Syncing with Manufacturing Loop...</Text>
            </View>
          ) : (
            <View style={styles.successContent}>
              <LinearGradient colors={['#22c55e', '#16a34a']} style={styles.checkCircle}>
                <Ionicons name="checkmark" size={40} color="#fff" />
              </LinearGradient>

              <Text style={styles.successTitle}>Booking Orchestrated</Text>
              
              {/* THE "QUALIFYING" DATA */}
              <View style={styles.dataBadge}>
                <MaterialCommunityIcons name="factory" size={16} color="#475569" />
                <Text style={styles.badgeText}>RCA Data Synced to Hero Quality Team</Text>
              </View>

              <Text style={styles.summary}>
                Your <Text style={styles.bold}>Battery Thermal Kit</Text> has been pre-allocated. 
                The Service Center has received your vehicle's live diagnostic logs.
              </Text>

              <TouchableOpacity style={styles.doneBtn} onPress={onClose}>
                <Text style={styles.doneText}>Return to Dashboard</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </BlurView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  modalCard: { width: '85%', backgroundColor: '#fff', borderRadius: 32, padding: 30, alignItems: 'center', elevation: 20 },
  syncingBox: { alignItems: 'center', padding: 20 },
  syncText: { marginTop: 15, fontSize: 14, color: '#64748b', fontWeight: '600' },
  successContent: { alignItems: 'center', width: '100%' },
  checkCircle: { width: 80, height: 80, borderRadius: 40, justifyContent: 'center', alignItems: 'center', marginBottom: 20 },
  successTitle: { fontSize: 22, fontWeight: '900', color: '#1e293b', marginBottom: 10 },
  dataBadge: { flexDirection: 'row', backgroundColor: '#f1f5f9', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 10, alignItems: 'center', gap: 6, marginBottom: 20 },
  badgeText: { fontSize: 11, fontWeight: '700', color: '#475569', textTransform: 'uppercase' },
  summary: { fontSize: 14, color: '#64748b', textAlign: 'center', lineHeight: 22, marginBottom: 25 },
  bold: { color: '#0f172a', fontWeight: '700' },
  doneBtn: { width: '100%', backgroundColor: '#1e293b', paddingVertical: 16, borderRadius: 18, alignItems: 'center' },
  doneText: { color: '#fff', fontSize: 16, fontWeight: '700' }
});