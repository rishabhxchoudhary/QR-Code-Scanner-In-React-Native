// app/scanner.tsx
import {
  BarcodeScanningResult,
  CameraView,
  useCameraPermissions,
} from "expo-camera";
import React, { useState } from "react";
import { Button, Linking, StyleSheet, Text, View } from "react-native";

export default function QRScanner() {
  const [permission, requestPermission] = useCameraPermissions();
  const [scannedData, setScannedData] = useState<string | null>(null); // Stores the scanned QR data


  if (!permission) {
    // Camera permissions are still loading.
    return <View />;
  }

  if (!permission.granted) {
    // Camera permissions are not granted yet.
    return (
      <View style={styles.container}>
        <Text style={{ textAlign: "center" }}>
          We need your permission to show the camera
        </Text>
        <Button onPress={requestPermission} title="Grant Permission" />
      </View>
    );
  }

  const handleBarCodeScanned = ({ type, data }: BarcodeScanningResult) => {
    setScannedData(data); // Store the scanned data
    console.log(`Scanned: Type - ${type}, Data - ${data}`);
  };

  const handleScanAgain = () => {
    setScannedData(null); // Reset scannedData to null to show the camera view again
  };

  const openScannedLink = () => {
    if (scannedData && (scannedData.startsWith('http://') || scannedData.startsWith('https://'))) {
      Linking.openURL(scannedData).catch(err => console.error('Failed to open URL', err));
    }
  };

  return (
    <View style={styles.container}>
     {scannedData ? (
        // Display scanned result
        <View style={styles.resultContainer}>
          <Text style={styles.resultText}>Scanned QR Code Data:</Text>
          <Text style={styles.resultData}>{scannedData}</Text>
          {(scannedData.startsWith('http://') || scannedData.startsWith('https://')) && (
            <Button title="Open Link" onPress={openScannedLink} />
          )}
          <Button title="Scan Again" onPress={handleScanAgain} />
        </View>
      ) : (
        // Camera view
        <CameraView
          onBarcodeScanned={handleBarCodeScanned}
          barcodeScannerSettings={{
            barcodeTypes: ['qr'],
          }}
          style={StyleSheet.absoluteFillObject}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#000',
  },
  resultContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  resultText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 10,
  },
  resultData: {
    fontSize: 18,
    color: '#eee',
    textAlign: 'center',
    marginBottom: 30,
  },
});