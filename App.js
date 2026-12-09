import React, { useState } from "react";
import {
  SafeAreaView, View, Text, TouchableOpacity, ScrollView,
  StyleSheet, StatusBar
} from "react-native";

const GREEN = "#145C4B";
const GOLD = "#C7A76C";
const CREAM = "#F7F5EF";
const INK = "#20332D";

const duas = [
  { title: "Al despertar", arabic: "الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ", meaning: "Alabado sea Allah, que nos ha devuelto la vida después de habérnosla quitado, y a Él será el retorno." },
  { title: "Antes de dormir", arabic: "بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا", meaning: "En Tu nombre, oh Allah, muero y vivo." },
  { title: "Al salir de casa", arabic: "بِسْمِ اللَّهِ، تَوَكَّلْتُ عَلَى اللَّهِ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ", meaning: "En el nombre de Allah. Me encomiendo a Allah. No hay poder ni fuerza excepto en Allah." }
];

function Pill({ children }) {
  return <View style={styles.pill}><Text style={styles.pillText}>{children}</Text></View>;
}

export default function App() {
  const [tab, setTab] = useState("Inicio");
  const [count, setCount] = useState(0);
  const [selectedDua, setSelectedDua] = useState(null);

  const tabs = ["Inicio", "Duas", "Tasbih", "Perfil"];

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={CREAM} />
      <View style={styles.header}>
        <View>
          <Text style={styles.brand}>NUR <Text style={styles.brandArabic}>نور</Text></Text>
          <Text style={styles.tagline}>Luz para tu día a día</Text>
        </View>
        <Pill>السلام عليكم</Pill>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {tab === "Inicio" && <>
          <View style={styles.hero}>
            <Text style={styles.eyebrow}>TU ESPACIO DE PAZ</Text>
            <Text style={styles.heroTitle}>Un momento para recordar a Allah.</Text>
            <Text style={styles.heroText}>Pequeños pasos, constancia y tranquilidad en tu día.</Text>
            <Text style={styles.heroArabic}>وَاذْكُرُوا اللَّهَ كَثِيرًا</Text>
            <Text style={styles.heroTranslation}>«Y recordad mucho a Allah»</Text>
            <Text style={styles.reference}>Corán 62:10 · Traducción orientativa</Text>
          </View>

          <Text style={styles.sectionTitle}>Tu día espiritual</Text>
          <View style={styles.card}>
            <View style={styles.rowBetween}>
              <Text style={styles.cardTitle}>Próxima oración</Text>
              <Pill>Horarios locales</Pill>
            </View>
            <Text style={styles.bigValue}>Configura tu ubicación</Text>
            <Text style={styles.muted}>Los horarios se incorporarán con cálculo fiable y método seleccionable.</Text>
          </View>

          <Text style={styles.sectionTitle}>Accesos rápidos</Text>
          <View style={styles.quickGrid}>
            <TouchableOpacity style={styles.quickCard} onPress={() => setTab("Duas")}><Text style={styles.quickIcon}>۞</Text><Text style={styles.quickTitle}>Duas</Text><Text style={styles.muted}>Súplicas diarias</Text></TouchableOpacity>
            <TouchableOpacity style={styles.quickCard} onPress={() => setTab("Tasbih")}><Text style={styles.quickIcon}>◉</Text><Text style={styles.quickTitle}>Tasbih</Text><Text style={styles.muted}>Cuenta tu dhikr</Text></TouchableOpacity>
          </View>
          <View style={styles.note}><Text style={styles.noteTitle}>Una intención para hoy</Text><Text style={styles.noteText}>Haz algo bueno, aunque sea pequeño, y hazlo con sinceridad.</Text></View>
        </>}

        {tab === "Duas" && <>
          <Text style={styles.pageTitle}>Duas y adhkar</Text>
          <Text style={styles.pageIntro}>Súplicas para acompañarte en los momentos cotidianos.</Text>
          {selectedDua ? <View style={styles.card}>
            <TouchableOpacity onPress={() => setSelectedDua(null)}><Text style={styles.back}>← Todas las duas</Text></TouchableOpacity>
            <Text style={styles.cardTitle}>{selectedDua.title}</Text>
            <Text style={styles.arabic}>{selectedDua.arabic}</Text>
            <Text style={styles.meaning}>{selectedDua.meaning}</Text>
            <Text style={styles.reference}>Texto y traducción pendientes de revisión editorial y de fuentes.</Text>
          </View> : duas.map((dua, i) => <TouchableOpacity key={i} style={styles.listCard} onPress={() => setSelectedDua(dua)}>
            <Text style={styles.listTitle}>{dua.title}</Text><Text style={styles.muted}>Leer súplica en árabe y español</Text><Text style={styles.chevron}>›</Text>
          </TouchableOpacity>)}
        </>}

        {tab === "Tasbih" && <>
          <Text style={styles.pageTitle}>Tasbih digital</Text>
          <Text style={styles.pageIntro}>Un espacio sencillo para llevar la cuenta de tu dhikr.</Text>
          <View style={styles.tasbihCard}>
            <Text style={styles.tasbihLabel}>TU RECUENTO</Text>
            <Text style={styles.counter}>{count}</Text>
            <TouchableOpacity style={styles.countButton} onPress={() => setCount(v => v + 1)}><Text style={styles.countButtonText}>＋</Text></TouchableOpacity>
            <TouchableOpacity onPress={() => setCount(0)}><Text style={styles.reset}>Reiniciar contador</Text></TouchableOpacity>
          </View>
        </>}

        {tab === "Perfil" && <>
          <Text style={styles.pageTitle}>Ajustes</Text>
          <Text style={styles.pageIntro}>Personaliza tu experiencia en NUR.</Text>
          {["Idioma: Español", "Árabe: Activado", "Notificaciones: Próximamente", "Privacidad y datos", "Sobre NUR"].map((item, i) => <View key={i} style={styles.listCard}><Text style={styles.listTitle}>{item}</Text></View>)}
          <Text style={styles.reference}>Versión prototipo 0.1 · NUR</Text>
        </>}
      </ScrollView>

      <View style={styles.nav}>
        {tabs.map(name => <TouchableOpacity key={name} onPress={() => { setTab(name); setSelectedDua(null); }} style={styles.navItem}>
          <Text style={[styles.navIcon, tab === name && styles.navActive]}>{name === "Inicio" ? "⌂" : name === "Duas" ? "۞" : name === "Tasbih" ? "◉" : "○"}</Text>
          <Text style={[styles.navText, tab === name && styles.navActive]}>{name}</Text>
        </TouchableOpacity>)}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: CREAM },
  header: { paddingHorizontal: 22, paddingTop: 12, paddingBottom: 16, flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  brand: { color: GREEN, fontSize: 25, fontWeight: "800", letterSpacing: 2 },
  brandArabic: { color: GOLD, fontSize: 22, letterSpacing: 0 },
  tagline: { color: "#75827B", fontSize: 11, marginTop: 2, letterSpacing: 0.5 },
  pill: { backgroundColor: "#E8EEE8", paddingHorizontal: 12, paddingVertical: 8, borderRadius: 30 },
  pillText: { color: GREEN, fontSize: 12, fontWeight: "600" },
  content: { paddingHorizontal: 20, paddingBottom: 28 },
  hero: { backgroundColor: GREEN, borderRadius: 24, padding: 23, marginBottom: 24 },
  eyebrow: { color: "#DCC99F", fontSize: 10, letterSpacing: 2, fontWeight: "700" },
  heroTitle: { color: "#FFFDF7", fontSize: 27, lineHeight: 34, fontWeight: "700", marginTop: 15 },
  heroText: { color: "#DCE8E0", fontSize: 14, lineHeight: 21, marginTop: 10 },
  heroArabic: { color: "#E9D5A9", fontSize: 25, textAlign: "right", marginTop: 24 },
  heroTranslation: { color: "#FFFDF7", fontSize: 12, marginTop: 8 },
  reference: { color: "#9AA69F", fontSize: 10, lineHeight: 15, marginTop: 12 },
  sectionTitle: { color: INK, fontSize: 18, fontWeight: "700", marginBottom: 12, marginTop: 3 },
  card: { backgroundColor: "#FFFFFF", padding: 19, borderRadius: 18, marginBottom: 22, borderWidth: 1, borderColor: "#ECEAE2" },
  rowBetween: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  cardTitle: { color: INK, fontWeight: "700", fontSize: 16 },
  bigValue: { color: GREEN, fontSize: 20, fontWeight: "700", marginTop: 16 },
  muted: { color: "#78847D", fontSize: 12, lineHeight: 18, marginTop: 5 },
  quickGrid: { flexDirection: "row", gap: 12, marginBottom: 18 },
  quickCard: { flex: 1, backgroundColor: "#FFFFFF", borderRadius: 18, padding: 17, borderWidth: 1, borderColor: "#ECEAE2" },
  quickIcon: { color: GOLD, fontSize: 27 },
  quickTitle: { color: INK, fontSize: 15, fontWeight: "700", marginTop: 9 },
  note: { backgroundColor: "#EFEBDD", padding: 17, borderRadius: 18 },
  noteTitle: { color: GREEN, fontWeight: "700", fontSize: 14 },
  noteText: { color: "#5D6A62", fontSize: 13, lineHeight: 19, marginTop: 6 },
  pageTitle: { color: GREEN, fontSize: 27, fontWeight: "800", marginTop: 10 },
  pageIntro: { color: "#78847D", fontSize: 13, lineHeight: 19, marginTop: 7, marginBottom: 20 },
  listCard: { backgroundColor: "#FFFFFF", padding: 18, borderRadius: 16, marginBottom: 11, borderWidth: 1, borderColor: "#ECEAE2" },
  listTitle: { color: INK, fontWeight: "700", fontSize: 15 },
  chevron: { position: "absolute", right: 18, top: 13, color: GOLD, fontSize: 26 },
  back: { color: GREEN, fontSize: 13, marginBottom: 20, fontWeight: "600" },
  arabic: { color: GREEN, fontSize: 25, lineHeight: 43, textAlign: "right", marginVertical: 22 },
  meaning: { color: INK, fontSize: 15, lineHeight: 24 },
  tasbihCard: { backgroundColor: GREEN, borderRadius: 25, alignItems: "center", padding: 28, marginTop: 15 },
  tasbihLabel: { color: "#DCC99F", letterSpacing: 2, fontSize: 11, fontWeight: "700" },
  counter: { color: "#FFFDF7", fontSize: 68, fontWeight: "300", marginVertical: 18 },
  countButton: { width: 100, height: 100, borderRadius: 50, backgroundColor: "#E8D8B5", alignItems: "center", justifyContent: "center" },
  countButtonText: { color: GREEN, fontSize: 48, fontWeight: "300", marginTop: -4 },
  reset: { color: "#E6EEE8", fontSize: 13, marginTop: 22, textDecorationLine: "underline" },
  nav: { flexDirection: "row", backgroundColor: "#FFFFFF", borderTopWidth: 1, borderTopColor: "#ECEAE2", paddingTop: 9, paddingBottom: 9, justifyContent: "space-around" },
  navItem: { alignItems: "center", minWidth: 65 },
  navIcon: { color: "#9AA69F", fontSize: 21 },
  navText: { color: "#9AA69F", fontSize: 10, marginTop: 3 },
  navActive: { color: GREEN, fontWeight: "800" }
});
