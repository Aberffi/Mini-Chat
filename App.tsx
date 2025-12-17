import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';

type Message = {
  id: string;
  text: string;
  sender: 'me' | 'bot';
  time: string;
};

export default function App() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Bonjour 👋 Je suis l’assistant du cabinet médical. Comment puis-je vous aider ?',
      sender: 'bot',
      time: new Date().toLocaleTimeString(),
    },
  ]);

  const [text, setText] = useState('');
  const [typing, setTyping] = useState(false);
  const listRef = useRef<FlatList>(null);

  useEffect(() => {
    listRef.current?.scrollToEnd({ animated: true });
  }, [messages]);

  /* 🧠 LOGIQUE MÉTIER – INTENTIONS UTILISATEUR */
  const getBotReply = (msg: string) => {
    const m = msg.toLowerCase();

    if (m.includes('bonjour') || m.includes('salut'))
      return 'Bonjour 😊 Souhaitez-vous un rendez-vous ou des informations ?';

    if (m.includes('médecin') || m.includes('docteur'))
      return 'Nous avons des médecins généralistes et spécialistes 🩺';

    if (m.includes('rdv') || m.includes('rendez'))
      return 'Très bien 📅 Veuillez indiquer le médecin et la date souhaitée.';

    if (m.includes('horaire') || m.includes('heure'))
      return '⏰ Le cabinet est ouvert de 8h à 18h, du lundi au vendredi.';

    if (m.includes('contact') || m.includes('téléphone'))
      return '📞 Contact : 05 22 33 44 55';

    if (m.includes('merci'))
      return 'Avec plaisir 🙏 Prenez soin de vous !';

    return '❓ Je n’ai pas bien compris. Pouvez-vous reformuler ?';
  };

  const sendMessage = useCallback(() => {
    if (!text.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text,
      sender: 'me',
      time: new Date().toLocaleTimeString(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setText('');
    setTyping(true);

    setTimeout(() => {
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: getBotReply(userMessage.text),
        sender: 'bot',
        time: new Date().toLocaleTimeString(),
      };

      setMessages((prev) => [...prev, botMessage]);
      setTyping(false);
    }, 900);
  }, [text]);

  return (
    <SafeAreaView style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.headerText}>Assistant Médical</Text>
        <Text style={styles.status}>
          {typing ? 'En train d’écrire...' : 'En ligne'}
        </Text>
      </View>

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        {/* CHAT */}
        <FlatList
          ref={listRef}
          data={messages}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ padding: 10 }}
          renderItem={({ item }) => (
            <View
              style={[
                styles.bubble,
                item.sender === 'me' ? styles.right : styles.left,
              ]}
            >
              <Text
                style={[
                  styles.text,
                  item.sender === 'bot' && { color: '#000' },
                ]}
              >
                {item.text}
              </Text>
              <Text style={styles.time}>{item.time}</Text>
            </View>
          )}
        />

        {/* INPUT */}
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="Écrivez votre message..."
            value={text}
            onChangeText={setText}
            onSubmitEditing={sendMessage}
          />
          <TouchableOpacity style={styles.sendBtn} onPress={sendMessage}>
            <Text style={styles.sendText}>➤</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

/* 🎨 STYLES */
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#ECECEC' },

  header: {
    padding: 15,
    backgroundColor: '#111F42',
  },
  headerText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  status: { color: '#c1bbb9', fontSize: 12 },

  bubble: {
    padding: 12,
    borderRadius: 14,
    marginVertical: 6,
    maxWidth: '80%',
  },
  right: {
    backgroundColor: '#2a4e8d',
    alignSelf: 'flex-end',
  },
  left: {
    backgroundColor: '#fff',
    alignSelf: 'flex-start',
  },
  text: { color: '#fff', fontSize: 16 },
  time: {
    fontSize: 10,
    color: '#999',
    marginTop: 4,
    textAlign: 'right',
  },

  inputContainer: {
    flexDirection: 'row',
    padding: 10,
    backgroundColor: '#fff',
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 25,
    paddingHorizontal: 15,
  },
  sendBtn: {
    marginLeft: 8,
    backgroundColor: '#2a4e8d',
    borderRadius: 25,
    width: 45,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendText: { color: '#fff', fontSize: 18 },
});
