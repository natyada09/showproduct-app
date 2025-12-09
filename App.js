import React from 'react';
import { StyleSheet, Text, View, ScrollView } from 'react-native';

export default function App() {
  return (
    <ScrollView style={styles.container}>

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerText}>uula</Text>
        <Text style={styles.subHeaderText}>20</Text>
      </View>

      {/* Product Cards */}
      {products.map((item, index) => (
        <View key={index} style={styles.productCard}>
          <View style={styles.imageBox}>
            <Text style={styles.imagePlaceholder}>🚌</Text>
          </View>
          <Text style={styles.productName}>{item.name}</Text>
          <Text style={styles.productPrice}>{item.price}</Text>
          <Text style={styles.productDescription}>{item.desc}</Text>
        </View>
      ))}

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>© 2024 uula shop</Text>
      </View>

    </ScrollView>
  );
}

const products = [
  { name: "iPhone 15 Pro", price: "฿39,900", desc: "" },
  { name: "MacBook Air M2", price: "฿42,900", desc: "" },
  { name: "AirPods Pro", price: "฿8,990", desc: "ann" },
  { name: "Apple Watch Series 9", price: "฿13,900", desc: "" },
  { name: "Canon EOS R5", price: "฿129,900", desc: "nafas Full Frame" },
  { name: "PlayStation 5", price: "฿17,990", desc: "" },
  { name: 'Samsung QLED TV 65"', price: "฿45,990", desc: "4K HDR" },
  { name: "Logitech MX Master 3S", price: "฿3,490", desc: "n" },
  { name: "Keychron K8 Pro", price: "฿4,290", desc: "fumma" },
  { name: "Anker PowerBank 20000mAh", price: "฿1,890", desc: "" },
  { name: "Peak Design Backpack", price: "฿8,990", desc: "" },
  { name: 'Dell UltraSharp Monitor 27"', price: "฿15,990", desc: "4K IPS" },
  { name: "Blue Yeti Microphone", price: "฿4,590", desc: "USB mic" },
  { name: "JBL Flip 6", price: "฿3,990", desc: "" },
  { name: "Philips Hue Bulb", price: "฿1,290", desc: "RGB" },
  { name: "Nike Air Zoom Pegasus", price: "฿4,500", desc: "" },
  { name: "Kindle Paperwhite", price: "฿4,990", desc: "nun" },
  { name: "Nespresso Machine", price: "฿6,990", desc: "" },
  { name: "Samsonite Luggage 28\"", price: "฿8,500", desc: "" },
  { name: "Dyson Air Purifier", price: "฿19,900", desc: "untaanan" },
];

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },

  header: {
    backgroundColor: '#4CAF50',
    padding: 20,
    alignItems: 'center',
    marginBottom: 10,
  },

  headerText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ffffff',
  },

  subHeaderText: {
    fontSize: 16,
    color: '#ffffff',
    marginTop: 5,
  },

  productCard: {
    backgroundColor: '#ffffff',
    margin: 10,
    padding: 15,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },

  imageBox: {
    width: '100%',
    height: 150,
    backgroundColor: '#e0e0e0',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },

  imagePlaceholder: {
    fontSize: 60,
  },

  productName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 5,
  },

  productPrice: {
    fontSize: 18,
    fontWeight: '600',
    color: '#4CAF50',
    marginBottom: 5,
  },

  productDescription: {
    fontSize: 14,
    color: '#666666',
  },

  footer: {
    backgroundColor: '#333333',
    padding: 20,
    alignItems: 'center',
    marginTop: 20,
  },

  footerText: {
    fontSize: 14,
    color: '#ffffff',
  },
});
