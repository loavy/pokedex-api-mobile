import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import {
  ActivityIndicator,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

export default function App() {
  const [nome, setNome] = useState("");
  const [pokemon, setPokemon] = useState(null);
  const [loading, setLoading] = useState(false);
  const [erro, setErro] = useState("");

  const buscarPokemon = async () => {
    try {
      setLoading(true);
      setErro("");
      setPokemon(null);

      const resposta = await fetch(
        `https://pokeapi.co/api/v2/pokemon/${nome.toLowerCase()}`,
      );

      if (!resposta.ok) {
        throw new Error("Pokémon não encontrado");
      }

      const dados = await resposta.json();
      setPokemon(dados);
    } catch (e) {
      setErro(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.scrollContainer}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Pokédex</Text>
          <Text style={styles.subtitle}>Busque seu Pokémon favorito</Text>
        </View>

        <View style={styles.searchSection}>
          <TextInput
            style={styles.input}
            placeholder="Nome do Pokémon (ex: ditto)"
            placeholderTextColor="#999"
            value={nome}
            onChangeText={setNome}
            onSubmitEditing={buscarPokemon}
          />

          <Pressable
            style={({ pressed }) => [
              styles.button,
              pressed && styles.buttonPressed,
            ]}
            onPress={buscarPokemon}
            disabled={loading}
          >
            <Text style={styles.buttonText}>
              {loading ? "Buscando..." : "Pesquisar"}
            </Text>
          </Pressable>
        </View>

        {loading && (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#DC143C" />
            <Text style={styles.loadingText}>Carregando...</Text>
          </View>
        )}

        {erro && (
          <View style={styles.errorContainer}>
            <Text style={styles.errorText}>Erro: {erro}</Text>
          </View>
        )}

        {pokemon && (
          <View style={styles.pokemonContainer}>
            <View style={styles.imageContainer}>
              {pokemon.sprites.other["official-artwork"].front_default && (
                <Image
                  source={{
                    uri: pokemon.sprites.other["official-artwork"]
                      .front_default,
                  }}
                  style={styles.pokemonImage}
                />
              )}
              <Text style={styles.pokemonName}>
                {pokemon.name.toUpperCase()}
              </Text>
            </View>

            <View style={styles.infoContainer}>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>ID:</Text>
                <Text style={styles.infoValue}>#{pokemon.id}</Text>
              </View>

              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Altura:</Text>
                <Text style={styles.infoValue}>
                  {(pokemon.height / 10).toFixed(1)} m
                </Text>
              </View>

              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Peso:</Text>
                <Text style={styles.infoValue}>
                  {(pokemon.weight / 10).toFixed(1)} kg
                </Text>
              </View>
            </View>

            <View style={styles.typesContainer}>
              <Text style={styles.typesTitle}>Tipos:</Text>
              <View style={styles.typesRow}>
                {pokemon.types.map((item) => (
                  <View key={item.slot} style={styles.typeBadge}>
                    <Text style={styles.typeText}>
                      {item.type.name.toUpperCase()}
                    </Text>
                  </View>
                ))}
              </View>
            </View>

            <View style={styles.abilitiesContainer}>
              <Text style={styles.abilitiesTitle}>Habilidades:</Text>
              {pokemon.abilities.map((item) => (
                <View key={item.ability.name} style={styles.abilityItem}>
                  <Text style={styles.abilityText}>• {item.ability.name}</Text>
                </View>
              ))}
            </View>
          </View>
        )}

        {!pokemon && !loading && !erro && (
          <View style={styles.emptyState}>
            <Text style={styles.emptyStateText}>🔍</Text>
            <Text style={styles.emptyStateMessage}>
              Digite o nome de um Pokémon para começar
            </Text>
          </View>
        )}

        <StatusBar style="auto" />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContainer: {
    flex: 1,
    backgroundColor: "#F5F5F5",
  },
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 40,
  },
  header: {
    marginBottom: 30,
    alignItems: "center",
  },
  title: {
    fontSize: 48,
    fontWeight: "bold",
    color: "#DC143C",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: "#666",
    fontStyle: "italic",
  },
  searchSection: {
    marginBottom: 24,
  },
  input: {
    backgroundColor: "#fff",
    borderWidth: 2,
    borderColor: "#DC143C",
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: "#000",
    marginBottom: 12,
    fontWeight: "500",
  },
  button: {
    backgroundColor: "#DC143C",
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3,
    elevation: 5,
  },
  buttonPressed: {
    backgroundColor: "#A00D2B",
    opacity: 0.8,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  loadingContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 40,
  },
  loadingText: {
    marginTop: 12,
    fontSize: 14,
    color: "#666",
    fontWeight: "500",
  },
  errorContainer: {
    backgroundColor: "#FFE5E5",
    borderLeftWidth: 4,
    borderLeftColor: "#DC143C",
    borderRadius: 8,
    padding: 16,
    marginBottom: 20,
  },
  errorText: {
    color: "#8B0000",
    fontSize: 14,
    fontWeight: "500",
  },
  pokemonContainer: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  imageContainer: {
    alignItems: "center",
    marginBottom: 20,
    paddingVertical: 20,
    backgroundColor: "#F5F5F5",
    borderRadius: 12,
  },
  pokemonImage: {
    width: 280,
    height: 280,
    resizeMode: "contain",
    marginBottom: 12,
  },
  pokemonName: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#DC143C",
  },
  infoContainer: {
    marginBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#E0E0E0",
    paddingBottom: 16,
  },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  infoLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: "#666",
  },
  infoValue: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#000",
  },
  typesContainer: {
    marginBottom: 20,
  },
  typesTitle: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#000",
    marginBottom: 10,
  },
  typesRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  typeBadge: {
    backgroundColor: "#DC143C",
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  typeText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "bold",
  },
  abilitiesContainer: {
    backgroundColor: "#F9F9F9",
    borderRadius: 8,
    padding: 12,
  },
  abilitiesTitle: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#000",
    marginBottom: 8,
  },
  abilityItem: {
    paddingVertical: 4,
  },
  abilityText: {
    fontSize: 13,
    color: "#333",
  },
  emptyState: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 60,
  },
  emptyStateText: {
    fontSize: 64,
    marginBottom: 12,
  },
  emptyStateMessage: {
    fontSize: 16,
    color: "#999",
    fontWeight: "500",
  },
});
