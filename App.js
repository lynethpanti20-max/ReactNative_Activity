import React, { useState } from 'react';
import { 
  View,
  Text,
  TextInput,
  Button,
  FlatList,
  Pressable,
  StyleSheet,
  Alert
} from 'react-native';

export default function App() {

  const [noteText, setNoteText] = useState('');
  const [noteList, setNoteList] = useState([]);
  const [editNoteId, setEditNoteId] = useState(null);

  // input handler
  const handleInput = (text) => {
    setNoteText(text);
  };

  // add note
  const addNote = () => {
    if (noteText.trim() === '') return;

    const newNote = {
      id: Math.random().toString(),
      text: noteText
    };

    setNoteList((currentNotes) => [...currentNotes, newNote]);
    setNoteText('');
  };

  // select note to edit
  const selectNote = (id, text) => {
    setEditNoteId(id);
    setNoteText(text);
  };

  // update note
  const updateNote = () => {
    const updatedList = noteList.map((note) =>
      note.id === editNoteId ? { ...note, text: noteText } : note
    );

    setNoteList(updatedList);
    setEditNoteId(null);
    setNoteText('');
  };

  // cancel editing
  const cancelEdit = () => {
    setEditNoteId(null);
    setNoteText('');
  };

  // delete note with confirmation (works on Android/iOS)
  const deleteNote = (id) => {
    setTimeout(() => { // ensures Alert shows properly
      Alert.alert(
        "Delete Note",
        "Are you sure you want to delete this note?",
        [
          { text: "Cancel", style: "cancel" },
          { 
            text: "Yes", 
            onPress: () => {
              setNoteList((currentNotes) =>
                currentNotes.filter((note) => note.id !== id)
              );
            },
            style: "destructive"
          }
        ],
        { cancelable: true }
      );
    }, 100); // 100ms delay
  };

  return (
    <View style={styles.container}>

      <Text style={styles.title}>My Notes</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter note"
        value={noteText}
        onChangeText={handleInput}
      />

      {editNoteId ? (
        <View style={styles.buttonRow}>
          <Button title="Update Note" onPress={updateNote} />
          <Button title="Cancel" onPress={cancelEdit} />
        </View>
      ) : (
        <Button title="Add Note" onPress={addNote} />
      )}

      <FlatList
        data={noteList}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Pressable
            onPress={() => selectNote(item.id, item.text)}
            onLongPress={() => deleteNote(item.id)}
          >
            <View style={styles.noteItem}>
              <Text>{item.text}</Text>
            </View>
          </Pressable>
        )}
      />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 40
  },

  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20
  },

  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    marginBottom: 10
  },

  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10
  },

  noteItem: {
    backgroundColor: '#e3e3e3',
    padding: 15,
    marginVertical: 5,
    borderRadius: 5
  }
});