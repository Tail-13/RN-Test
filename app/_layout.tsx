import Button from '@/components/button';
import Card from '@/components/container';
import Input from '@/components/input';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Card
        style={{gap: 10}}
      >
        <Button />
        <Button.Outline />
        <Button.Danger />
      </Card>
      <Card>
        <Input />
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    gap: 10,
    backgroundColor: '#b5dad2',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

