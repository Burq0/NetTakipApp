import React, { useState } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  TextInput, 
  TouchableOpacity, 
  FlatList, 
  SafeAreaView,
  KeyboardAvoidingView,
  Platform
} from 'react-native';

export default function App() {
  const [dersAdi, setDersAdi] = useState('');
  const [dogru, setDogru] = useState('');
  const [yanlis, setYanlis] = useState('');
  const [denemeler, setDenemeler] = useState([]);

  // Net Hesaplama ve Ekleme Fonksiyonu
  const netEkle = () => {
    const d = parseFloat(dogru) || 0;
    const y = parseFloat(yanlis) || 0;

    if (!dersAdi.trim()) {
      alert('Lütfen bir ders veya deneme adı girin.');
      return;
    }

    // 4 yanlış 1 doğruyu götürür formülü
    const hesaplananNet = (d - (y / 4)).toFixed(2);

    const yeniKayit = {
      id: Date.now().toString(),
      ders: dersAdi,
      dogru: d,
      yanlis: y,
      net: hesaplananNet,
      tarih: new Date().toLocaleDateString('tr-TR')
    };

    setDenemeler([yeniKayit, ...denemeler]);
    
    // Formu temizle
    setDersAdi('');
    setDogru('');
    setYanlis('');
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.innerContainer}
      >
        <Text style={styles.baslik}>🎯 Sınav & Net Takip</Text>

        {/* Veri Giriş Alanı */}
        <View style={styles.kart}>
          <TextInput
            style={styles.input}
            placeholder="Ders veya Deneme Adı (Örn: TYT Matematik)"
            value={dersAdi}
            onChangeText={setDersAdi}
          />
          
          <View style={styles.satir}>
            <TextInput
              style={[styles.input, styles.yarimInput]}
              placeholder="Doğru Sayısı"
              keyboardType="numeric"
              value={dogru}
              onChangeText={setDogru}
            />
            <TextInput
              style={[styles.input, styles.yarimInput]}
              placeholder="Yanlış Sayısı"
              keyboardType="numeric"
              value={yanlis}
              onChangeText={setYanlis}
            />
          </View>

          <TouchableOpacity style={styles.buton} onPress={netEkle}>
            <Text style={styles.butonMetni}>Net Hesapla ve Kaydet</Text>
          </TouchableOpacity>
        </View>

        {/* Geçmiş Denemeler Listesi */}
        <Text style={styles.altBaslik}>Son Kayıtlar ({denemeler.length})</Text>
        <FlatList
          data={denemeler}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.listeElemani}>
              <View>
                <Text style={styles.dersMetni}>{item.ders}</Text>
                <Text style={styles.detayMetni}>
                  {item.dogru} Doğru • {item.yanlis} Yanlış ({item.tarih})
                </Text>
              </View>
              <View style={styles.netRozeti}>
                <Text style={styles.netMetni}>{item.net} Net</Text>
              </View>
            </View>
          )}
          ListEmptyComponent={
            <Text style={styles.bosMetin}>Henüz deneme kaydı eklemediniz.</Text>
          }
        />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F6F9',
  },
  innerContainer: {
    flex: 1,
    padding: 20,
  },
  baslik: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#1E293B',
    marginBottom: 20,
    marginTop: 10,
  },
  kart: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
    marginBottom: 24,
  },
  input: {
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginBottom: 12,
  },
  satir: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  yarimInput: {
    width: '48%',
  },
  buton: {
    backgroundColor: '#2563EB',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  butonMetni: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  altBaslik: {
    fontSize: 18,
    fontWeight: '600',
    color: '#334155',
    marginBottom: 12,
  },
  listeElemani: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
    borderLeftWidth: 4,
    borderLeftColor: '#2563EB',
  },
  dersMetni: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1E293B',
  },
  detayMetni: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 4,
  },
  netRozeti: {
    backgroundColor: '#EFF6FF',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
  },
  netMetni: {
    color: '#2563EB',
    fontWeight: 'bold',
    fontSize: 15,
  },
  bosMetin: {
    textAlign: 'center',
    color: '#94A3B8',
    marginTop: 30,
    fontSize: 15,
  },
});