// components/Avatar.js
import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

const Avatar = ({ name, size = 40, imageUrl }) => {
  const initials = name
    ? name.split(' ').map((n) => n[0]).join('').toUpperCase()
    : '?';

  const colors = ['#1877F2', '#E41E3F', '#00C853', '#FF6D00', '#AA00FF'];
  const colorIndex = name ? name.charCodeAt(0) % colors.length : 0;

  return (
    <View style={[styles.container, { width: size, height: size, borderRadius: size / 2 }]}>
      {imageUrl ? (
        <Image
          source={{ uri: imageUrl }}
          style={[styles.image, { width: size, height: size, borderRadius: size / 2 }]}
        />
      ) : (
        <View
          style={[
            styles.fallback,
            { width: size, height: size, borderRadius: size / 2, backgroundColor: colors[colorIndex] },
          ]}
        >
          <Text style={[styles.initials, { fontSize: size * 0.38 }]}>{initials}</Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
  },
  image: {
    resizeMode: 'cover',
  },
  fallback: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  initials: {
    color: '#fff',
    fontWeight: 'bold',
  },
});

export default Avatar;
