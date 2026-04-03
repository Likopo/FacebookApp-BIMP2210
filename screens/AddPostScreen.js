// screens/AddPostScreen.js
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Avatar from '../components/Avatar';

const AddPostScreen = () => {
  const [text, setText] = useState('');

  const handlePost = () => {
    if (text.trim().length === 0) {
      Alert.alert('Empty Post', 'Please write something before posting.');
      return;
    }
    Alert.alert('Posted!', 'Your post has been shared.');
    setText('');
  };

  return (
    <View style={styles.screen}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Create Post</Text>
        <TouchableOpacity style={styles.postBtn} onPress={handlePost}>
          <Text style={styles.postBtnText}>Post</Text>
        </TouchableOpacity>
      </View>

      {/* User info */}
      <View style={styles.userRow}>
        <Avatar name="You" size={44} />
        <View style={styles.userInfo}>
          <Text style={styles.userName}>You</Text>
          <TouchableOpacity style={styles.audiencePill}>
            <Ionicons name="people" size={12} color="#fff" />
            <Text style={styles.audienceText}>Friends</Text>
            <Ionicons name="chevron-down" size={12} color="#fff" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Text Input */}
      <TextInput
        style={styles.input}
        placeholder="What's on your mind?"
        placeholderTextColor="#BCC0C4"
        multiline
        value={text}
        onChangeText={setText}
        autoFocus
      />

      {/* Media Options */}
      <View style={styles.options}>
        <Text style={styles.optionsLabel}>Add to your post</Text>
        <View style={styles.optionsRow}>
          <TouchableOpacity style={styles.optionBtn}>
            <Ionicons name="image" size={26} color="#45BD62" />
            <Text style={styles.optionText}>Photo</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.optionBtn}>
            <Ionicons name="videocam" size={26} color="#F02849" />
            <Text style={styles.optionText}>Video</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.optionBtn}>
            <Ionicons name="happy" size={26} color="#F7B928" />
            <Text style={styles.optionText}>Feeling</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.optionBtn}>
            <Ionicons name="location" size={26} color="#F02849" />
            <Text style={styles.optionText}>Location</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E4E6EB',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1C1E21',
  },
  postBtn: {
    backgroundColor: '#1877F2',
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
  },
  postBtnText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 15,
  },
  userRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  userInfo: {
    marginLeft: 10,
  },
  userName: {
    fontWeight: 'bold',
    fontSize: 15,
    color: '#1C1E21',
  },
  audiencePill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1877F2',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 3,
    marginTop: 4,
    gap: 3,
  },
  audienceText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
    marginHorizontal: 2,
  },
  input: {
    fontSize: 18,
    color: '#1C1E21',
    paddingHorizontal: 16,
    paddingTop: 4,
    minHeight: 120,
    textAlignVertical: 'top',
  },
  options: {
    borderTopWidth: 1,
    borderTopColor: '#E4E6EB',
    padding: 16,
    marginTop: 'auto',
  },
  optionsLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#65676B',
    marginBottom: 12,
  },
  optionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  optionBtn: {
    alignItems: 'center',
    gap: 4,
  },
  optionText: {
    fontSize: 12,
    color: '#65676B',
    fontWeight: '500',
  },
});

export default AddPostScreen;
