import React, { useState } from "react";
import {
  Alert,
  ActivityIndicator,
  Button,
  FlatList,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  KeyboardAvoidingView,
  TouchableWithoutFeedback,
  Keyboard,
  Platform,
} from "react-native";
import { router } from "expo-router";
import { useItems, useThemeStore } from "../context";

export default function Home() {
  const { items, addItem, removeItem, toggleFavorite } = useItems();
  const { theme } = useThemeStore();

  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = async () => {
    try {
      setSubmitting(true);
      if (!title.trim()) return Alert.alert("Validação", "Título é obrigatório.");
      await new Promise((r) => setTimeout(r, 250));
      addItem(title, desc);
      setTitle("");
      setDesc("");
    } catch (e: any) {
      Alert.alert("Erro", e?.message ?? "Falha ao adicionar");
    } finally {
      setSubmitting(false);
    }
  };

  const confirmDelete = (id: string) =>
    Alert.alert("Excluir", "Remover item?", [
      { text: "Cancelar", style: "cancel" },
      { text: "Remover", style: "destructive", onPress: () => removeItem(id) },
    ]);

  const Header = (
    <View style={[s.card, theme === "dark" && { backgroundColor: "#1f1f1f", borderColor: "#333" }]}>
      <Text style={s.title}>Novo item</Text>
      <TextInput
        style={s.input}
        placeholder="Título (obrigatório)"
        value={title}
        onChangeText={setTitle}
        accessibilityLabel="Campo de título"
        returnKeyType="next"
      />
      <TextInput
        style={[s.input, { height: 80 }]}
        placeholder="Descrição (opcional)"
        value={desc}
        onChangeText={setDesc}
        multiline
        accessibilityLabel="Campo de descrição"
      />
      {submitting ? <ActivityIndicator /> : <Button title="Adicionar" onPress={onSubmit} />}
      <Button title="Sobre / Config." onPress={() => router.push("/settings")} />
      <Text style={{ fontWeight: "600", marginVertical: 8 }}>Itens ({items.length})</Text>
    </View>
  );

  return (
    <SafeAreaView style={s.container}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
          <View style={{ flex: 1 }}>
            {items.length === 0 ? (
              <>
                {Header}
                <Text style={{ paddingHorizontal: 12 }}>Nenhum item ainda.</Text>
              </>
            ) : (
              <FlatList
                data={items}
                keyExtractor={(it) => it.id}
                ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
                contentContainerStyle={{ paddingBottom: 24 }}
                ListHeaderComponent={Header}
                keyboardDismissMode="on-drag"         
                keyboardShouldPersistTaps="handled"     
                renderItem={({ item }) => (
                  <TouchableOpacity
                    style={[
                      s.row,
                      theme === "dark" && { backgroundColor: "#1f1f1f", borderColor: "#333" },
                    ]}
                    onPress={() =>
                      router.push({ pathname: "/details", params: { id: String(item.id) } })
                    }
                    accessibilityRole="button"
                    accessibilityLabel={`Abrir detalhes de ${item.title}`}
                  >
                    <View style={{ flex: 1 }}>
                      <Text style={s.rowTitle}>{item.title}</Text>
                      {!!item.description && (
                        <Text style={{ opacity: 0.8 }}>{item.description}</Text>
                      )}
                    </View>
                    <View style={{ flexDirection: "row", gap: 8 }}>
                      <TouchableOpacity
                        style={[
                          s.btn,
                          item.favorite && { backgroundColor: "#ffeaa7", borderColor: "#f7d794" },
                        ]}
                        onPress={() => toggleFavorite(item.id)}
                        accessibilityRole="button"
                        accessibilityLabel={
                          item.favorite ? "Remover dos favoritos" : "Marcar como favorito"
                        }
                      >
                        <Text>{item.favorite ? "★" : "☆"}</Text>
                      </TouchableOpacity>
                      <TouchableOpacity
                        style={[s.btn, { backgroundColor: "#ffe6e6", borderColor: "#ffcccc" }]}
                        onLongPress={() => confirmDelete(item.id)}
                        accessibilityRole="button"
                        accessibilityLabel="Remover item"
                        accessibilityHint="Pressione e segure para confirmar exclusão"
                      >
                        <Text>🗑️</Text>
                      </TouchableOpacity>
                    </View>
                  </TouchableOpacity>
                )}
              />
            )}
          </View>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, padding: 16, gap: 12 },
  card: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 12,
    padding: 12,
    backgroundColor: "#fff",
    gap: 10,
  },
  title: { fontSize: 18, fontWeight: "600" },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: "#fff",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#eee",
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 12,
    gap: 10,
  },
  rowTitle: { fontSize: 16, fontWeight: "600" },
  btn: { borderWidth: 1, borderColor: "#ddd", paddingHorizontal: 10, paddingVertical: 6, borderRadius: 8 },
});
