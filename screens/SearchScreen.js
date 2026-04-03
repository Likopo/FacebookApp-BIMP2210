// screens/SearchScreen.js
import React, { useState } from 'react';
import { View, Text, TextInput, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Avatar from '../components/Avatar';

const SUGGESTIONS = [
  { id: '1', name: 'Mokoena Lerato' },
  { id: '2', name: 'Mpho Thite' },
  { id: '3', name: 'Dooda Likopo' },
  { id: '4', name: 'Mosuwe Thakholi' },
  { id: '5', name: 'Letata Phiri' },
  { id: '6', name: 'Koro Molefe' },
];

const SearchScreen = () => {
  const [query, setQuery] = useState('');

  const filtered = SUGGESTIONS.filter((s) =>
    s.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <View style={styles.screen}>
      <View style={styles.searchBar}>
        <Ionicons name="search" size={18} color="#65676B" />
        <TextInput
          style={styles.input}
          placeholder="Search Facebook"
          value={query}
          onChangeText={setQuery}
          placeholderTextColor="#65676B"
        />
        {query.length > 0 && (
          <TouchableOpacity onPress={() => setQuery('')}>
            <Ionicons name="close-circle" size={18} color="#65676B" />
          </TouchableOpacity>
        )}
      </View>

      <Text style={styles.sectionTitle}>People</Text>
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.resultRow}>
            <Avatar name={item.name} size={46} />
            <Text style={styles.resultName}>{item.name}</Text>
          </TouchableOpacity>
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>No results found.</Text>
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#F0F2F5',
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    margin: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  input: {
    flex: 1,
    marginLeft: 8,
    fontSize: 15,
    color: '#1C1E21',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1C1E21',
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  resultRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 10,
    marginBottom: 1,
  },
  resultName: {
    marginLeft: 12,
    fontSize: 15,
    fontWeight: '600',
    color: '#1C1E21',
  },
  empty: {
    textAlign: 'center',
    color: '#65676B',
    marginTop: 40,
    fontSize: 15,
  },
});

export default SearchScreen;
