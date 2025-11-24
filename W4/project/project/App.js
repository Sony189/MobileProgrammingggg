import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
} from "react-native";

export default function LandingPage() {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <Text style={styles.title}>Authenticity Checker</Text>

      <Text style={styles.subtitle}>
        Quickly verify if a product is real or fake.
      </Text>

      <TouchableOpacity style={styles.primaryBtn}>
        <Text style={styles.primaryText}>Start Verification</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.secondaryBtn}
        onPress={() => alert("Scan feature not available in Snack")}
      >
        <Text style={styles.secondaryText}>Scan Code</Text>
      </TouchableOpacity>

      <View style={styles.footer}>
        <Text style={styles.footerText}>About</Text>
        <Text style={styles.footerText}>Support</Text>
        <Text style={styles.footerText}>Privacy</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
    paddingHorizontal: 20,
  },

  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#4a148c",
    marginBottom: 10,
    textAlign: "center",
  },

  subtitle: {
    fontSize: 16,
    color: "#555",
    textAlign: "center",
    marginBottom: 40,
  },

  primaryBtn: {
    backgroundColor: "#4a148c",
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: 10,
    width: "80%",
    alignItems: "center",
    marginBottom: 15,
  },

  primaryText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },

  secondaryBtn: {
    backgroundColor: "#fff",
    borderWidth: 2,
    borderColor: "#4a148c",
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: 10,
    width: "80%",
    alignItems: "center",
    marginBottom: 30,
  },

  secondaryText: {
    color: "#4a148c",
    fontSize: 18,
    fontWeight: "bold",
  },

  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "80%",
  },

  footerText: {
    color: "#4a148c",
    fontSize: 14,
    fontWeight: "600",
  },
});
