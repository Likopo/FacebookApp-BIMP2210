// screens/NotificationsScreen.js
import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Avatar from '../components/Avatar';

const NOTIFICATIONS = [
  { id: '1', name: 'Mokoena Lerato', action: 'liked your post.', time: '2m ago', icon: 'thumbs-up', color: '#1877F2' },
  { id: '2', name: 'Mpho Thite', action: 'commented on your photo.', time: '15m ago', icon: 'chatbubble', color: '#45BD62' },
  { id: '3', name: 'Dooda Likopo', action: 'shared your post.', time: '1h ago', icon: 'arrow-redo', color: '#F7B928' },
  { id: '4', name: 'Mosuwe Thakholi', action: 'sent you a friend request.', time: '3h ago', icon: 'person-add', color: '#1877F2' },
  { id: '5', name: 'Letata Phiri', action: 'reacted ❤️ to your story.', time: '5h ago', icon: 'heart', color: '#F02849' },
];

const NotificationsScreen = () => {
  return (
    <View style={styles.screen}>
      <Text style={styles.heading}>Notifications</Text>
      <FlatList
        data={NOTIFICATIONS}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <View style={styles.avatarWrap}>
              <Avatar name={item.name} size={50} />
              <View style={[styles.iconBadge, { backgroundColor: item.color }]}>
                <Ionicons name={item.icon} size={12} color="#fff" />
              </View>
            </View>
            <View style={styles.textWrap}>
              <Text style={styles.notifText}>
                <Text style={styles.boldName}>{item.name}</Text>
                {' '}{item.action}
              </Text>
              <Text style={styles.time}>{item.time}</Text>
            </View>
          </View>
        )}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#F0F2F5',
  },
  heading: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1C1E21',
    padding: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#E4E6EB',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  avatarWrap: {
    position: 'relative',
    marginRight: 12,
  },
  iconBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 22,
    height: 22,
    borderRadius: 11,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#fff',
  },
  textWrap: {
    flex: 1,
  },
  notifText: {
    fontSize: 14,
    color: '#1C1E21',
    lineHeight: 20,
  },
  boldName: {
    fontWeight: 'bold',
  },
  time: {
    fontSize: 12,
    color: '#1877F2',
    marginTop: 3,
    fontWeight: '600',
  },
  separator: {
    height: 1,
    backgroundColor: '#E4E6EB',
  },
});

export default NotificationsScreen;
