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

  const zapisz = () => {
    const clean = nowyCel.trim();

    if (clean === "") {
      return;
    }

    const nowy: Cel = {
      id: Date.now().toString(),
      title: clean,
      date: new Date().toISOString().slice(0, 10),
    };

    setCele([...cele, nowy]);
    setNowyCel("");
  };

  return (
    <View style={styles.mainView}>
      <Text style={styles.headingText}>Zapisz swoje osiągnięcia</Text>
      <TextInput
        style={styles.inputContainer}
        value={nowyCel}
        onChangeText={setNowyCel}
        placeholder="Wpisz swój osiągnięty cel"
      />
      <Pressable style={styles.saveButton} onPress={zapisz}>
        <Text>Zapisz</Text>
      </Pressable>
      {cele.length !== 0 && (
        <View style={styles.flatlistContainer}>
          <FlatList
            data={cele}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => <Text> - {item.title}</Text>}
          />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  mainView: {
    flex: 1,
  },
  headingText: {
    textAlign: "center",
    fontSize: 28,
    fontWeight: "bold",
  },
  inputContainer: {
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
  flatlistContainer: {
    borderWidth: 1,
    borderRadius: 15,
    marginTop: 30,
    marginLeft: 10,
    marginRight: 10,
    marginBottom: 10,
  },
});
