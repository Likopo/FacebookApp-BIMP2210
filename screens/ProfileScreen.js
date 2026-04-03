// screens/ProfileScreen.js
import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Avatar from '../components/Avatar';

const ProfileScreen = () => {
  return (
    <ScrollView style={styles.screen}>
      {/* Cover Photo */}
      <View style={styles.coverPhoto} />

      {/* Avatar */}
      <View style={styles.avatarSection}>
        <View style={styles.avatarBorder}>
          <Avatar name="You" size={90} />
        </View>
        <Text style={styles.name}>Your Name</Text>
        <Text style={styles.bio}>Software Engineering Student 💻</Text>

        <View style={styles.buttonRow}>
          <TouchableOpacity style={styles.editBtn}>
            <Ionicons name="pencil" size={16} color="#1C1E21" />
            <Text style={styles.editBtnText}>Edit Profile</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.moreBtn}>
            <Ionicons name="ellipsis-horizontal" size={20} color="#1C1E21" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Stats */}
      <View style={styles.stats}>
        {[
          { label: 'Friends', value: '248' },
          { label: 'Posts', value: '34' },
          { label: 'Photos', value: '71' },
        ].map((stat) => (
          <View key={stat.label} style={styles.statItem}>
            <Text style={styles.statValue}>{stat.value}</Text>
            <Text style={styles.statLabel}>{stat.label}</Text>
          </View>
        ))}
      </View>

      {/* Info Section */}
      <View style={styles.infoSection}>
        <Text style={styles.sectionTitle}>About</Text>
        {[
          { icon: 'school', text: 'Limkokwing University' },
          { icon: 'location', text: 'Maseru, Lesotho' },
          { icon: 'calendar', text: 'Joined 2023' },
        ].map((item) => (
          <View key={item.text} style={styles.infoRow}>
            <Ionicons name={item.icon} size={18} color="#65676B" />
            <Text style={styles.infoText}>{item.text}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#F0F2F5',
  },
  coverPhoto: {
    height: 160,
    backgroundColor: '#1877F2',
    opacity: 0.7,
  },
  avatarSection: {
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingBottom: 20,
    marginBottom: 8,
  },
  avatarBorder: {
    marginTop: -45,
    borderWidth: 4,
    borderColor: '#fff',
    borderRadius: 50,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  name: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1C1E21',
    marginTop: 12,
  },
  bio: {
    fontSize: 14,
    color: '#65676B',
    marginTop: 4,
  },
  buttonRow: {
    flexDirection: 'row',
    marginTop: 14,
    gap: 8,
  },
  editBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E4E6EB',
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 8,
    gap: 6,
  },
  editBtnText: {
    fontWeight: '600',
    fontSize: 14,
    color: '#1C1E21',
  },
  moreBtn: {
    backgroundColor: '#E4E6EB',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 8,
  },
  stats: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    marginBottom: 8,
    paddingVertical: 16,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1877F2',
  },
  statLabel: {
    fontSize: 12,
    color: '#65676B',
    marginTop: 2,
  },
  infoSection: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 8,
    marginHorizontal: 0,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1C1E21',
    marginBottom: 14,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    gap: 10,
  },
  infoText: {
    fontSize: 15,
    color: '#1C1E21',
  },
});

export default ProfileScreen;
