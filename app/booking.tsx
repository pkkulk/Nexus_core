import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useState } from 'react';

import { useRouter } from 'expo-router';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import BookingSuccessModal from '../components/BookingSuccessModal';

export default function NexusBooking() {
  const [selectedSlot, setSelectedSlot] = useState(0);
const [showSuccess, setShowSuccess] = useState(false);
const router = useRouter();

  const slots = [
    { time: '10:00 AM', status: 'AI Optimized • Parts Ready' },
    { time: '02:30 PM', status: 'High Capacity' },
    { time: '05:00 PM', status: 'Rapid Service' },
  ];

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 40 }}>
      {/* 🔷 AGENTIC HEADER */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Service Orchestration</Text>
        <Text style={styles.headerSub}>AI Agent: Reserved Parts #H-202 at Hub</Text>
      </View>

      {/* 🔋 RECOMMENDED SERVICE CARD */}
      <View style={styles.bentoCard}>
        <View style={styles.row}>
          <View style={styles.iconCircle}>
            <MaterialCommunityIcons name="battery-check" size={24} color="#059669" />
          </View>
          <View style={{ flex: 1, marginLeft: 12 }}>
            <Text style={styles.cardTitle}>Thermal Calibration</Text>
            <Text style={styles.cardSub}>Predictive Uptime Priority</Text>
          </View>
        </View>
      </View>

      {/* 📍 SMART LOCATION CARD */}
      <View style={styles.bentoCard}>
        <Text style={styles.sectionLabel}>Optimized Service Center</Text>
        <Text style={styles.locationName}>Downtown EV Hub • Hero Partner</Text>
        <View style={styles.row}>
            <Ionicons name="location-outline" size={14} color="#64748b" />
            <Text style={styles.distanceText}>2.1 km away • 12 mins via AI Traffic Route</Text>
        </View>
      </View>

      {/* ⏰ TIME SLOTS GRID */}
      <View style={styles.slotContainer}>
        <Text style={styles.sectionLabel}>Select Arrival Window</Text>
        {slots.map((slot, index) => (
          <TouchableOpacity 
            key={index} 
            activeOpacity={0.7}
            onPress={() => setSelectedSlot(index)}
            style={[styles.slotCard, selectedSlot === index && styles.slotActive]}
          >
            <View style={styles.row}>
                <Ionicons 
                    name={selectedSlot === index ? "radio-button-on" : "radio-button-off"} 
                    size={18} color={selectedSlot === index ? "#2563eb" : "#94a3b8"} 
                />
                <View style={{marginLeft: 10}}>
                    <Text style={[styles.slotTime, selectedSlot === index && {color: '#1e40af'}]}>
                        Tomorrow, {slot.time}
                    </Text>
                    <Text style={styles.slotStatus}>{slot.status}</Text>
                </View>
            </View>
          </TouchableOpacity>
        ))}
      </View>

      {/* 🔘 CONFIRMATION ACTION */}
      <TouchableOpacity style={styles.cta}  onPress={() => setShowSuccess(true)}>
        <LinearGradient 
          colors={['#16a34a', '#15803d']} 
          style={styles.buttonGradient}
        >
          <Text style={styles.ctaText}>Confirm Priority Booking</Text>
          <Ionicons name="shield-checkmark" size={18} color="#fff" />
        </LinearGradient>
      </TouchableOpacity>

      <Text style={styles.footer}>DECREASING BREAKDOWN RISK BY 40% VIA PRE-EMPTIVE FIX</Text>
   <BookingSuccessModal
  visible={showSuccess}
  onClose={() => {
    setShowSuccess(false);
    router.push('/');
  }}
/>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8fafc', padding: 20 },
  header: { marginTop: 40, marginBottom: 25 },
  headerTitle: { fontSize: 24, fontWeight: '900', color: '#0f172a' },
  headerSub: { fontSize: 12, color: '#2563eb', fontWeight: '700', textTransform: 'uppercase', marginTop: 4 },
  bentoCard: { backgroundColor: '#fff', padding: 20, borderRadius: 24, marginBottom: 15, elevation: 2, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 10 },
  iconCircle: { backgroundColor: '#ecfdf5', padding: 10, borderRadius: 14 },
  cardTitle: { fontSize: 17, fontWeight: '800', color: '#1e293b' },
  cardSub: { fontSize: 13, color: '#64748b', marginTop: 2 },
  sectionLabel: { fontSize: 11, fontWeight: '800', color: '#94a3b8', textTransform: 'uppercase', marginBottom: 12, letterSpacing: 1 },
  locationName: { fontSize: 16, fontWeight: '700', color: '#1e293b' },
  distanceText: { fontSize: 12, color: '#64748b', marginTop: 4 },
  slotContainer: { marginBottom: 20 },
  slotCard: { backgroundColor: '#fff', padding: 16, borderRadius: 18, marginBottom: 10, borderWidth: 1, borderColor: '#f1f5f9' },
  slotActive: { borderColor: '#bfdbfe', backgroundColor: '#eff6ff' },
  slotTime: { fontSize: 15, fontWeight: '700', color: '#334155' },
  slotStatus: { fontSize: 11, color: '#64748b', marginTop: 2 },
  cta: { marginTop: 10 },
  buttonGradient: { flexDirection: 'row', padding: 20, borderRadius: 20, justifyContent: 'center', alignItems: 'center', gap: 10 },
  ctaText: { color: '#fff', fontSize: 18, fontWeight: '800' },
  footer: { textAlign: 'center', fontSize: 10, fontWeight: '800', color: '#cbd5e1', marginTop: 25, letterSpacing: 0.5 },
  row: { flexDirection: 'row', alignItems: 'center' },
});