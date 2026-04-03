// screens/HomeScreen.js
import React from 'react';
import {
  View,
  Text,
  FlatList,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import PostCard from '../components/PostCard';
import StoryItem from '../components/StoryItem';
import Avatar from '../components/Avatar';

const STORIES = [
  { id: '0', name: 'You', isAdd: true },
  { id: '1', name: 'Mpho T' },
  { id: '2', name: 'Lerato M' },
  { id: '3', name: 'Dooda L' },
  { id: '4', name: 'Mosuwe T' },
  { id: '5', name: 'Letata P' },
];

const POSTS = [
  {
    id: '1',
    username: 'Mpho Thite',
    content: 'But I know someday i will make it !😍 Even if it takes some time.',
    imageUrl: 'https://picsum.photos/seed/post1/400/250',
    likes: 24,
    comments: 5,
  },
  {
    id: '2',
    username: 'Lerato Mokoena',
    content: 'From The Block we celebrate gramps blessing aint gotta be fat. Feeling Blessed 😎',
    imageUrl: null,
    likes: 42,
    comments: 12,
  },
  {
    id: '3',
    username: 'Dooda Likopo',
    content: 'Tf Dream Car 🤫',
    imageUrl: 'https://i.ibb.co/wZJmtn7r/Mc1.jpg',
    likes: 89,
    comments: 20,
  },
  {
    id: '4',
    username: 'Mosuwe Thakholi',
    content: 'I Hate Vibecoding  💻',
    imageUrl: null,
    likes: 15,
    comments: 3,
  },
];

const HomeScreen = () => {
  const renderHeader = () => (
    <View>
      {/* App Bar */}
      <View style={styles.appBar}>
        <Text style={styles.logo}>facebook</Text>
        <View style={styles.appBarIcons}>
          <TouchableOpacity style={styles.iconBtn}>
            <Ionicons name="search" size={22} color="#1C1E21" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconBtn}>
            <Ionicons name="chatbubble-ellipses" size={22} color="#1C1E21" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Create Post Box */}
      <View style={styles.createPost}>
        <Avatar name="You" size={38} />
        <TouchableOpacity style={styles.inputBox}>
          <Text style={styles.inputPlaceholder}>What's on your mind?</Text>
        </TouchableOpacity>
      </View>

      {/* Media Buttons */}
      <View style={styles.mediaRow}>
        <TouchableOpacity style={styles.mediaBtn}>
          <Ionicons name="videocam" size={18} color="#F02849" />
          <Text style={styles.mediaBtnText}>Live</Text>
        </TouchableOpacity>
        <View style={styles.mediaDivider} />
        <TouchableOpacity style={styles.mediaBtn}>
          <Ionicons name="image" size={18} color="#45BD62" />
          <Text style={styles.mediaBtnText}>Photo</Text>
        </TouchableOpacity>
        <View style={styles.mediaDivider} />
        <TouchableOpacity style={styles.mediaBtn}>
          <Ionicons name="happy" size={18} color="#F7B928" />
          <Text style={styles.mediaBtnText}>Feeling</Text>
        </TouchableOpacity>
      </View>

      {/* Stories */}
      <View style={styles.storiesSection}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.storiesScroll}>
          {STORIES.map((story) => (
            <StoryItem key={story.id} name={story.name} isAdd={story.isAdd} />
          ))}
        </ScrollView>
      </View>
    </View>
  );

  return (
    <FlatList
      data={POSTS}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <PostCard
          username={item.username}
          content={item.content}
          imageUrl={item.imageUrl}
          likes={item.likes}
          comments={item.comments}
        />
      )}
      ListHeaderComponent={renderHeader}
      style={styles.screen}
    />
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#F0F2F5',
  },
  appBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#E4E6EB',
  },
  logo: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1877F2',
    letterSpacing: -0.5,
  },
  appBarIcons: {
    flexDirection: 'row',
    gap: 8,
  },
  iconBtn: {
    backgroundColor: '#E4E6EB',
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
  },
  createPost: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 12,
    marginBottom: 8,
    marginTop: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 2,
    elevation: 1,
  },
  inputBox: {
    flex: 1,
    marginLeft: 10,
    borderWidth: 1,
    borderColor: '#E4E6EB',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 9,
  },
  inputPlaceholder: {
    color: '#65676B',
    fontSize: 15,
  },
  mediaRow: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    paddingVertical: 8,
    paddingHorizontal: 4,
    marginBottom: 8,
    borderTopWidth: 1,
    borderTopColor: '#E4E6EB',
  },
  mediaBtn: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 4,
  },
  mediaBtnText: {
    marginLeft: 5,
    fontSize: 13,
    fontWeight: '600',
    color: '#65676B',
  },
  mediaDivider: {
    width: 1,
    backgroundColor: '#E4E6EB',
  },
  storiesSection: {
    backgroundColor: '#fff',
    paddingVertical: 12,
    marginBottom: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 2,
    elevation: 1,
  },
  storiesScroll: {
    paddingLeft: 12,
  },
});

export default HomeScreen;
