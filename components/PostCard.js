// components/PostCard.js
import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Avatar from './Avatar';

const PostCard = ({ username, content, imageUrl, likes, comments }) => {
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(likes || 0);

  const handleLike = () => {
    setLiked(!liked);
    setLikeCount(liked ? likeCount - 1 : likeCount + 1);
  };

  return (
    <View style={styles.card}>
      {/* Header */}
      <View style={styles.header}>
        <Avatar name={username} size={42} />
        <View style={styles.headerText}>
          <Text style={styles.username}>{username}</Text>
          <Text style={styles.time}>Just now · 🌐</Text>
        </View>
        <Ionicons name="ellipsis-horizontal" size={20} color="#65676B" />
      </View>

      {/* Content */}
      <Text style={styles.content}>{content}</Text>

      {/* Post Image (optional) */}
      {imageUrl ? (
        <Image source={{ uri: imageUrl }} style={styles.postImage} />
      ) : null}

      {/* Stats */}
      <View style={styles.stats}>
        <Text style={styles.statsText}>👍 {likeCount}</Text>
        <Text style={styles.statsText}>{comments} comments</Text>
      </View>

      {/* Divider */}
      <View style={styles.divider} />

      {/* Action Buttons */}
      <View style={styles.actions}>
        <TouchableOpacity style={styles.actionBtn} onPress={handleLike}>
          <Ionicons
            name={liked ? 'thumbs-up' : 'thumbs-up-outline'}
            size={20}
            color={liked ? '#1877F2' : '#65676B'}
          />
          <Text style={[styles.actionText, liked && styles.activeText]}>Like</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionBtn}>
          <Ionicons name="chatbubble-outline" size={20} color="#65676B" />
          <Text style={styles.actionText}>Comment</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionBtn}>
          <Ionicons name="arrow-redo-outline" size={20} color="#65676B" />
          <Text style={styles.actionText}>Share</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    marginBottom: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
  },
  headerText: {
    flex: 1,
    marginLeft: 10,
  },
  username: {
    fontWeight: 'bold',
    fontSize: 15,
    color: '#1C1E21',
  },
  time: {
    fontSize: 12,
    color: '#65676B',
    marginTop: 1,
  },
  content: {
    fontSize: 15,
    color: '#1C1E21',
    paddingHorizontal: 12,
    paddingBottom: 10,
    lineHeight: 21,
  },
  postImage: {
    width: '100%',
    height: 250,
    resizeMode: 'contain',
  },
  stats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  statsText: {
    fontSize: 13,
    color: '#65676B',
  },
  divider: {
    height: 1,
    backgroundColor: '#E4E6EB',
    marginHorizontal: 12,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 4,
  },
  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
  },
  actionText: {
    marginLeft: 6,
    fontSize: 14,
    fontWeight: '600',
    color: '#65676B',
  },
  activeText: {
    color: '#1877F2',
  },
});

export default PostCard;
