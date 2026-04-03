// components/StoryItem.js
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Avatar from './Avatar';

const StoryItem = ({ name, isAdd }) => {
  return (
    <TouchableOpacity style={styles.container}>
      {isAdd ? (
        <View style={styles.addCircle}>
          <Ionicons name="add" size={28} color="#1877F2" />
        </View>
      ) : (
        <View style={styles.avatarWrapper}>
          <Avatar name={name} size={56} />
          <View style={styles.onlineDot} />
        </View>
      )}
      <Text style={styles.name} numberOfLines={1}>
        {isAdd ? 'Add Story' : name}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginRight: 12,
    width: 64,
  },
  addCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#E7F0FF',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#1877F2',
  },
  avatarWrapper: {
    position: 'relative',
  },
  onlineDot: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#42B72A',
    borderWidth: 2,
    borderColor: '#fff',
  },
  name: {
    marginTop: 4,
    fontSize: 11,
    color: '#333',
    textAlign: 'center',
  },
});

export default StoryItem;
