import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  KeyboardAvoidingView,
  Platform,
} from "react-native";

export default function App() {
  const [poids, setPoids] = useState("");
  const [taille, setTaille] = useState("");
  const [imc, setImc] = useState(null);

  // --- Return local image based on IMC ---
  function getImage(imc) {
    if (!imc) return null;

    if (imc < 18.5) return require("./assets/maigre.png");
    else if (imc < 25) return require("./assets/normal.png");
    else if (imc < 30) return require("./assets/surpoids.png");
    else if (imc < 35) return require("./assets/obese.png");
    else return require("./assets/t_obese.png");
  }

  // --- Calcul IMC ---
  function calculIMC() {
    if (!poids || !taille) return;

    const tailleM = taille / 100;
    const resultat = poids / (tailleM * tailleM);
    setImc(resultat.toFixed(2));
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      style={styles.container}
    >
      <Text style={styles.title}>IMC For II-Master BDCC 1</Text>

      <Text style={styles.subtitle}>Quel est votre IMC ?</Text>

      {/* --- Poids --- */}
      <View style={styles.row}>
        <Text style={styles.label}>Poids</Text>
        <TextInput
          style={styles.input}
          keyboardType="numeric"
          value={poids}
          onChangeText={(v) => setPoids(v)}
        />
        <Text style={styles.unit}>Kg</Text>
      </View>

      {/* --- Taille --- */}
      <View style={styles.row}>
        <Text style={styles.label}>Taille</Text>
        <TextInput
          style={styles.input}
          keyboardType="numeric"
          value={taille}
          onChangeText={(v) => setTaille(v)}
        />
        <Text style={styles.unit}>Cm</Text>
      </View>

      {/* --- Button --- */}
      <TouchableOpacity style={styles.btn} onPress={calculIMC}>
        <Text style={styles.btnText}>Calculer IMC</Text>
      </TouchableOpacity>

      {/* --- IMC Result --- */}
      {imc && (
        <>
          <Text style={styles.result}>Votre IMC est: {imc}</Text>

          <Image
            source={getImage(imc)}
            style={{ width: 100, height: 150, marginTop: 15 }}
            resizeMode="contain"
          />
        </>
      )}
    </KeyboardAvoidingView>
  );
}

// --- Styles ---
const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 40,
    alignItems: "center",
    backgroundColor: "#F8ECFF",
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 5,
    color: "#3E1D89",
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 30,
    color: "#444",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },
  label: {
    width: 70,
    fontSize: 18,
  },
  input: {
    width: 120,
    borderBottomWidth: 1,
    borderColor: "#888",
    textAlign: "center",
    fontSize: 18,
    marginHorizontal: 10,
  },
  unit: {
    width: 40,
    fontSize: 18,
  },
  btn: {
    backgroundColor: "#673AB7",
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderRadius: 25,
    marginTop: 10,
  },
  btnText: {
    color: "white",
    fontSize: 17,
    fontWeight: "bold",
  },
  result: {
    marginTop: 20,
    fontSize: 20,
    fontWeight: "bold",
  },
});
