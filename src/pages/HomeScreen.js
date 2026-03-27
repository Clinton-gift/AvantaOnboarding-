import React from "react";
import {
  SafeAreaView,
  StatusBar,
  StyleSheet,
  ScrollView,
  useWindowDimensions,
} from "react-native";
import ReviewApprovedLoanProtection from "../components/ReviewApprovedLoanProtection";

export default function HomeScreen() {
  const { width } = useWindowDimensions();
  const isMobile = width < 900;

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#F8F6FB" />
      <ScrollView
        contentContainerStyle={[
          styles.scrollContent,
          isMobile && styles.scrollContentMobile,
        ]}
        showsVerticalScrollIndicator={false}
      >
        <ReviewApprovedLoanProtection />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F8F6FB",
  },

  scrollContent: {
    flexGrow: 1,
    paddingVertical: 24,
    paddingHorizontal: 22,
  },

  scrollContentMobile: {
    paddingVertical: 16,
    paddingHorizontal: 12,
  },
});