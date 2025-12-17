import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Message } from '../types';

export default function MessageBubble({ message }: { message: Message }) {
  const isUser = message.sender === 'user';

  return (
    <View
      style={[
        styles.bubble,
        isUser ? styles.userBubble : styles.botBubble,
      ]}
    >
      <Text style={styles.text}>{message.text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  bubble: {
    padding: 10,
    marginVertical: 5,
    maxWidth: '70%',
    borderRadius: 10,
  },
  userBubble: {
    backgroundColor: '#DCF8C6',
    alignSelf: 'flex-end',
  },
  botBubble: {
    backgroundColor: '#E5E5EA',
    alignSelf: 'flex-start',
  },
  text: {
    fontSize: 16,
  },
});
