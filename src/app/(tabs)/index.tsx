import { useState } from "react";
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

type Cel = {
  id: string;
  title: string;
  date: string;
};

export default function Index() {
  const [nowyCel, setNowyCel] = useState("");
  const [cele, setCele] = useState<Cel[]>([]);

  return (
    <View>
      <Text style={styles.headingText}>Zapisz swoje osiągnięcia</Text>
      <TextInput
        style={styles.inputContaner}
        value={nowyCel}
        onChangeText={setNowyCel}
        placeholder="Wpisz swój osiągnięty cel"
      />
      <Pressable style={styles.saveButton}>
        <Text>Zapisz</Text>
      </Pressable>
      <FlatList
        data={cele}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <Text>{item.title}</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  headingText: {
    textAlign: "center",
    fontSize: 28,
    fontWeight: "bold",
  },
  inputContaner: {
    borderRadius: 12,
    borderWidth: 1,
  },
  saveButton: {
    padding: 10,
    backgroundColor: "#5689b3",
    borderRadius: 12,
    borderTopEndRadius: 4,
    borderTopLeftRadius: 4,
    borderWidth: 1,
    alignSelf: "center",
    paddingHorizontal: 24,
    paddingVertical: 10,
  },
});
