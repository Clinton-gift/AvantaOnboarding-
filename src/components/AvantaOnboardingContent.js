import React from "react";
import { useNavigation } from "@react-navigation/native";
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
  TextInput,
  useWindowDimensions,
} from "react-native";

import logo from "../../assets/avanta_logo_final.png";
import illustration from "../../assets/avanta_illustration.png";
import chatLogoImage from "../../assets/avanta_logo_icon_transparent.png";
import headphoneIcon from "../../assets/headphone.png";
import chatIcon from "../../assets/chaticon.png";
import userIcon from "../../assets/usericon.png";
import dropdownIcon from "../../assets/dropdown.png";
import docclipIcon from "../../assets/docclip.jpg";

const subSteps = [
  "Representatives",
  "Association Profile",
  "Partner & Loan Context",
  "Product Interest",
  "Review & Submit",
];

const steps = [
  "Welcome",
  "Association Identity",
  "Representatives",
  "Association Profile",
  "Partner & Loan Context",
  "Product Interest",
];

const leftPoints = [
  "Provide insurance and protection products to your members.",
  "Access tailored solutions for your community’s needs.",
  "Partner with Avanta to ensure financial security and peace of mind.",
];

const rightPoints = [
  "Provide insurance and protection products to your members.",
  "Access tailored solutions for your community’s needs.",
  "Partner with Avanta to ensure financial security and peace of mind.",
];

function TopBar({ isMobile }) {
  return (
    <View style={styles.topbar}>
      <Image source={logo} style={styles.logo} resizeMode="contain" />

      <View style={styles.topbarRight}>
        {!isMobile && (
          <Text style={styles.greeting}>
            Good afternoon, <Text style={styles.greetingBold}>Marie</Text>
          </Text>
        )}

        <Image source={userIcon} style={styles.avatarImage} resizeMode="cover" />

        <TouchableOpacity style={styles.iconBtn}>
          <Image
            source={dropdownIcon}
            style={styles.iconBtnImage}
            resizeMode="contain"
          />
        </TouchableOpacity>
      </View>
    </View>
  );
}

function SupportCard() {
  return (
    <View style={styles.supportCard}>
      <View style={styles.supportHeader}>
        <View style={styles.supportIconWrap}>
          <Image
            source={headphoneIcon}
            style={styles.supportIconImage}
            resizeMode="contain"
          />
        </View>

        <View style={styles.supportTextWrap}>
          <Text style={styles.supportTitle}>Need help?</Text>
          <Text style={styles.supportSubtitle}>Chat with the Avanta team</Text>
        </View>
      </View>

      <TouchableOpacity style={styles.supportBtn}>
        <View style={styles.supportBtnContent}>
          <Image
            source={chatIcon}
            style={styles.supportBtnIcon}
            resizeMode="contain"
          />
          <Text style={styles.supportBtnText}>Chat with Avanta</Text>
        </View>
      </TouchableOpacity>
    </View>
  );
}

function SidebarProgress({ isMobile }) {
  if (isMobile) return null;

  return (
    <View style={styles.sidebar}>
      <View style={styles.sidebarContent}>
        <View style={styles.progressArea}>
          <View style={styles.progressRail} />

          <View style={styles.welcomeRow}>
            <View style={styles.welcomeMarker}>
              <View style={styles.welcomeMarkerInner} />
            </View>
            <Text style={styles.welcomeText}>Welcome</Text>
          </View>

          <View style={styles.activeStepWrap}>
            <View style={styles.activeStepCard}>
              <View style={styles.activeStepMarker}>
                <Text style={styles.activeStepMarkerText}>1</Text>
              </View>

              <Text
                style={styles.activeStepText}
                numberOfLines={1}
                ellipsizeMode="tail"
              >
                Association Identity
              </Text>
            </View>
          </View>

          <View style={styles.futureStepsWrap}>
            {subSteps.map((item) => (
              <View key={item} style={styles.futureStepRow}>
                <View style={styles.futureStepDot} />
                <Text style={styles.futureStepText}>{item}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.sidebarFooter}>
          <SupportCard />
        </View>
      </View>
    </View>
  );
}

function HeroBanner({ isMobile }) {
  return (
    <View style={[styles.hero, isMobile && styles.heroMobile]}>
      <View style={styles.heroTextWrap}>
        <Text style={styles.heroTitle}>Welcome to Avanta!</Text>
        <Text style={styles.heroSubtitle}>Onboard Your Association</Text>
        <Text style={styles.heroText}>
          Register your association with Avanta to access microinsurance and
          protection products for your members.
        </Text>
      </View>

      <View style={styles.heroImageWrap}>
        <Image
          source={illustration}
          style={styles.heroImage}
          resizeMode="contain"
        />
      </View>
    </View>
  );
}

function Stepper() {
  return (
    <View style={styles.stepper}>
      {steps.map((step, index) => {
        const isActive = index === 0;
        const isLast = index === steps.length - 1;

        return (
          <View key={step} style={styles.stepperNodeBlock}>
            {!isLast && (
              <View
                style={[
                  styles.stepperConnector,
                  isActive && styles.stepperConnectorActive,
                ]}
              />
            )}

            <View
              style={[
                styles.stepperCircle,
                isActive && styles.stepperCircleActive,
              ]}
            >
              <Text
                style={[
                  styles.stepperCircleText,
                  isActive && styles.stepperCircleTextActive,
                ]}
              >
                {index + 1}
              </Text>
            </View>

            <Text
              style={[
                styles.stepperLabel,
                isActive && styles.stepperLabelActive,
              ]}
              numberOfLines={2}
            >
              {step}
            </Text>
          </View>
        );
      })}
    </View>
  );
}

function BulletList({ items }) {
  return (
    <View>
      {items.map((item) => (
        <View key={item} style={styles.bulletRow}>
          <Text style={styles.bulletCheck}>✓</Text>
          <Text style={styles.bulletText}>{item}</Text>
        </View>
      ))}
    </View>
  );
}

function WelcomeCard({ isMobile, navigation }) {
  return (
    <View style={styles.welcomeCard}>
      <Text style={styles.welcomeHeading}>Welcome</Text>

      <Stepper />

      <View style={[styles.welcomeGrid, isMobile && styles.welcomeGridMobile]}>
        <View style={styles.welcomeLeft}>
          <Text style={styles.welcomeTitle}>Onboard Your Association</Text>

          <BulletList items={leftPoints} />

          <View style={styles.notesWrap}>
            <Text style={styles.noteText}>
              Onboarding takes approximately 10–15 minutes.
            </Text>
            <Text style={styles.noteText}>
              • You can save your progress and continue anytime.
            </Text>
            <Text style={styles.noteText}>
              • Supporting documents may be requested for verification.
            </Text>
          </View>
        </View>

        <View style={styles.welcomeRight}>
          <Text style={styles.welcomeRightTitle}>
            By registering your association, you can:
          </Text>

          <BulletList items={rightPoints} />
        </View>
      </View>

      <View style={styles.actionRow}>
        <TouchableOpacity
          style={styles.primaryBtn}
          onPress={() => navigation.navigate("AssociationIdentityScreen")}
        >
          <Text style={styles.primaryBtnText}>Start Onboarding</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

function ChatWidget({ isMobile }) {
  return (
    <View style={[styles.chatWidget, isMobile && styles.chatWidgetMobile]}>
      <View style={styles.chatHeader}>
        <View style={styles.chatBrand}>
          <View style={styles.chatLogo}>
            <Image
              source={chatLogoImage}
              style={styles.chatLogoImage}
              resizeMode="contain"
            />
          </View>

          <View style={styles.chatTitleWrap}>
            <Text style={styles.chatTitle}>Chat with Avanta Team</Text>
            <Text style={styles.chatSubtitle}>
              We typically reply in a few minutes
            </Text>
          </View>
        </View>

        <TouchableOpacity>
          <Text style={styles.chatClose}>×</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.chatBody}>
        <View style={styles.chatAttachmentWrap}>
          <Image
            source={docclipIcon}
            style={styles.chatAttachmentIcon}
            resizeMode="contain"
          />
          <Text style={styles.chatCount}>1</Text>
        </View>

        <View style={styles.chatInputWrap}>
          <TextInput
            placeholder="Type your message..."
            placeholderTextColor="#7c807c"
            style={styles.chatInput}
          />
          <TouchableOpacity style={styles.chatSendBtn}>
            <Text style={styles.chatSend}>➤</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

export default function AvantaOnboardingContent() {
  const navigation = useNavigation();
  const { width } = useWindowDimensions();
  const isMobile = width < 900;

  return (
    <View style={styles.page}>
      <TopBar isMobile={isMobile} />

      <View style={[styles.layout, isMobile && styles.layoutMobile]}>
        <SidebarProgress isMobile={isMobile} />

        <ScrollView
          style={styles.main}
          contentContainerStyle={styles.mainContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.mainTopbar}>
            <TouchableOpacity style={styles.secondaryBtn}>
              <Text style={styles.secondaryBtnText}>
                Continue Saved Onboarding
              </Text>
            </TouchableOpacity>
          </View>

          <HeroBanner isMobile={isMobile} />
          <WelcomeCard isMobile={isMobile} navigation={navigation} />

          {isMobile && (
            <View style={styles.mobileSupportWrap}>
              <SupportCard />
            </View>
          )}
        </ScrollView>
      </View>

      <ChatWidget isMobile={isMobile} />
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: "#f7f3ef",
  },

  topbar: {
    height: 88,
    backgroundColor: "rgba(255,255,255,0.92)",
    borderBottomWidth: 1,
    borderBottomColor: "#ece5de",
    paddingHorizontal: 24,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  logo: {
    width: 220,
    height: 54,
  },

  topbarRight: {
    flexDirection: "row",
    alignItems: "center",
  },

  greeting: {
    marginRight: 14,
    fontSize: 16,
    color: "#4c534d",
  },

  greetingBold: {
    fontWeight: "700",
  },

  avatarImage: {
    width: 52,
    height: 52,
    borderRadius: 26,
    marginRight: 10,
    backgroundColor: "#8d877d",
  },

  iconBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#d9d5cf",
    backgroundColor: "#f8f6f2",
    alignItems: "center",
    justifyContent: "center",
  },

  iconBtnImage: {
    width: 14,
    height: 14,
    tintColor: "#7c7f7a",
  },

  layout: {
    flex: 1,
    flexDirection: "row",
  },

  layoutMobile: {
    flexDirection: "column",
  },

  sidebar: {
    width: 330,
    borderRightWidth: 1,
    borderRightColor: "#ece5de",
    backgroundColor: "rgba(255,255,255,0.55)",
  },

 sidebarContent: {
  flex: 1,
  paddingTop: 28,
  paddingHorizontal: 20,
  paddingBottom: 76,
},

  progressArea: {
    position: "relative",
  },

  progressRail: {
    position: "absolute",
    left: 35,
    top: 12,
    bottom: 20,
    width: 2,
    backgroundColor: "#e1ddd8",
  },

  welcomeRow: {
    minHeight: 42,
    justifyContent: "center",
    paddingLeft: 60,
    marginBottom: 16,
  },

  welcomeMarker: {
    position: "absolute",
    left: 24,
    top: "50%",
    width: 22,
    height: 22,
    borderRadius: 11,
    marginTop: -11,
    backgroundColor: "#4e8e52",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 2,
  },

  welcomeMarkerInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#87b78b",
  },

  welcomeText: {
    fontSize: 18,
    color: "#4f554f",
  },

  activeStepWrap: {
    marginBottom: 12,
  },

  activeStepCard: {
    height: 58,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#ddd7d1",
    backgroundColor: "#f7f5f2",
    justifyContent: "center",
    paddingLeft: 78,
    paddingRight: 18,
  },

  activeStepMarker: {
    position: "absolute",
    left: 20,
    top: "50%",
    width: 40,
    height: 40,
    borderRadius: 20,
    marginTop: -20,
    backgroundColor: "#4e8e52",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 2,
  },

  activeStepMarkerText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 18,
  },

  activeStepText: {
    fontSize: 16,
    color: "#1f251f",
    fontWeight: "700",
    flexShrink: 1,
  },

  futureStepsWrap: {
    marginTop: 4,
  },

  futureStepRow: {
    minHeight: 74,
    justifyContent: "center",
    paddingLeft: 60,
  },

  futureStepDot: {
    position: "absolute",
    left: 29,
    top: "50%",
    width: 12,
    height: 12,
    borderRadius: 6,
    marginTop: -6,
    backgroundColor: "#d7d4d0",
    zIndex: 2,
  },

  futureStepText: {
    fontSize: 17,
    color: "#656b66",
  },

  sidebarFooter: {
  marginTop: "auto",
  marginBottom: 100,
},

  supportCard: {
    backgroundColor: "rgba(255,255,255,0.9)",
    borderWidth: 1,
    borderColor: "#ece4dc",
    borderRadius: 18,
    padding: 18,
  },

  supportHeader: {
    marginBottom: 14,
  },

  supportIconWrap: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "#dceadf",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 14,
  },

  supportIconImage: {
    width: 28,
    height: 28,
  },

  supportTextWrap: {
    marginBottom: 14,
  },

  supportTitle: {
    fontSize: 18,
    color: "#2f5f39",
    fontWeight: "700",
    marginBottom: 4,
  },

  supportSubtitle: {
    fontSize: 16,
    color: "#4e544f",
    lineHeight: 24,
  },

  supportBtn: {
    height: 50,
    borderWidth: 1.5,
    borderColor: "#4d9156",
    borderRadius: 12,
    backgroundColor: "#f8faf8",
    alignItems: "center",
    justifyContent: "center",
  },

  supportBtnContent: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },

  supportBtnIcon: {
    width: 22,
    height: 22,
    marginRight: 10,
  },

  supportBtnText: {
    color: "#2f7e3d",
    fontWeight: "700",
    fontSize: 16,
  },

  main: {
    flex: 1,
  },

  mainContent: {
    padding: 20,
    paddingBottom: 120,
  },

  mainTopbar: {
    alignItems: "flex-end",
    marginBottom: 14,
  },

  secondaryBtn: {
    borderWidth: 1,
    borderColor: "#e4ddd6",
    backgroundColor: "#f7f2ed",
    borderRadius: 12,
    paddingHorizontal: 20,
    height: 42,
    alignItems: "center",
    justifyContent: "center",
  },

  secondaryBtnText: {
    color: "#575d58",
    fontWeight: "500",
  },

  hero: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 18,
  },

  heroMobile: {
    flexDirection: "column",
    alignItems: "flex-start",
  },

  heroTextWrap: {
    flex: 1,
    paddingRight: 16,
  },

  heroTitle: {
    fontSize: 30,
    fontWeight: "600",
    color: "#232a26",
    marginBottom: 20,
  },

  heroSubtitle: {
    fontSize: 24,
    fontWeight: "600",
    color: "#2f3631",
    marginBottom: 12,
  },

  heroText: {
    fontSize: 18,
    lineHeight: 28,
    color: "#646b65",
    maxWidth: 520,
  },

  heroImageWrap: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    minHeight: 220,
  },

  heroImage: {
    width: "100%",
    height: 260,
    maxWidth: 520,
  },

  welcomeCard: {
    backgroundColor: "rgba(255,255,255,0.85)",
    borderWidth: 1,
    borderColor: "#ebe4dc",
    borderRadius: 22,
    padding: 24,
  },

  welcomeHeading: {
    fontSize: 26,
    color: "#4f854e",
    fontWeight: "700",
    marginBottom: 18,
  },

stepper: {
  flexDirection: "row",
  alignItems: "flex-start",
  justifyContent: "space-between",
  width: "100%",
  marginBottom: 20,
  paddingHorizontal: 4,
},

stepperNodeBlock: {
  flex: 1,
  alignItems: "center",
  position: "relative",
},

stepperConnector: {
  position: "absolute",
  top: 14,
  left: "50%",
  width: "100%",
  height: 2,
  backgroundColor: "#ddd8d2",
  zIndex: 0,
},

stepperConnectorActive: {
  backgroundColor: "#6ca060",
},

stepperCircle: {
  width: 28,
  height: 28,
  borderRadius: 14,
  backgroundColor: "#fbfaf8",
  borderWidth: 1,
  borderColor: "#d8d4cf",
  alignItems: "center",
  justifyContent: "center",
  marginBottom: 10,
  zIndex: 2,
},

stepperCircleActive: {
  backgroundColor: "#4e8e52",
  borderColor: "#4e8e52",
},

stepperCircleText: {
  fontSize: 13,
  fontWeight: "700",
  color: "#8b8f8a",
},

stepperCircleTextActive: {
  color: "#fff",
},

stepperLabel: {
  width: "92%",
  textAlign: "center",
  fontSize: 11,
  lineHeight: 15,
  color: "#737973",
},

stepperLabelActive: {
  color: "#4e8e52",
  fontWeight: "700",
},
  welcomeGrid: {
    flexDirection: "row",
  },

  welcomeGridMobile: {
    flexDirection: "column",
  },

  welcomeLeft: {
    flex: 1.1,
    paddingRight: 14,
  },

  welcomeRight: {
    flex: 0.9,
    backgroundColor: "#f7f1ea",
    borderRadius: 18,
    padding: 20,
    marginLeft: 10,
  },

  welcomeTitle: {
    fontSize: 25,
    fontWeight: "600",
    color: "#232a26",
    marginBottom: 18,
  },

  welcomeRightTitle: {
    fontSize: 18,
    color: "#4b504b",
    fontWeight: "500",
    marginBottom: 16,
  },

  bulletRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 16,
    paddingRight: 8,
  },

  bulletCheck: {
    color: "#6ca060",
    fontWeight: "700",
    marginRight: 10,
    marginTop: 1,
  },

  bulletText: {
    flex: 1,
    fontSize: 17,
    lineHeight: 24,
    color: "#4f564f",
  },

  notesWrap: {
    marginTop: 18,
  },

  noteText: {
    fontSize: 16,
    lineHeight: 24,
    color: "#727873",
  },

  actionRow: {
    alignItems: "center",
    marginTop: 18,
  },

  primaryBtn: {
    minWidth: 196,
    height: 46,
    borderRadius: 8,
    backgroundColor: "#4f8f4f",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 20,
  },

  primaryBtnText: {
    color: "#fff",
    fontWeight: "700",
  },

  chatWidget: {
    position: "absolute",
    right: 24,
    bottom: 18,
    width: 365,
    borderRadius: 16,
    overflow: "hidden",
    backgroundColor: "#fff",
    elevation: 6,
    shadowColor: "#000",
    shadowOpacity: 0.14,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 8 },
  },

  chatWidgetMobile: {
    left: 12,
    right: 12,
    width: "auto",
    bottom: 12,
  },

  chatHeader: {
    backgroundColor: "#2f7a33",
    paddingHorizontal: 14,
    paddingVertical: 12,
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
  },

  chatBrand: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    marginRight: 8,
  },

  chatLogo: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "#fff5e8",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },

  chatLogoImage: {
    width: 28,
    height: 28,
  },

  chatTitleWrap: {
    flex: 1,
  },

  chatTitle: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "600",
  },

  chatSubtitle: {
    color: "#fff",
    opacity: 0.9,
    fontSize: 12,
    marginTop: 3,
  },

  chatClose: {
    color: "#fff",
    fontSize: 22,
    lineHeight: 22,
  },

  chatBody: {
    flexDirection: "row",
    alignItems: "center",
    padding: 14,
    backgroundColor: "#fff",
  },

  chatAttachmentWrap: {
    flexDirection: "row",
    alignItems: "center",
    marginRight: 10,
  },

  chatAttachmentIcon: {
    width: 15,
    height: 15,
    marginRight: 4,
  },

  chatCount: {
    color: "#7c807c",
    fontSize: 14,
  },

  chatInputWrap: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#e6e1db",
    borderRadius: 12,
    backgroundColor: "#fbfaf8",
    overflow: "hidden",
  },

  chatInput: {
    flex: 1,
    paddingHorizontal: 14,
    paddingVertical: 12,
    color: "#2d332f",
  },

  chatSendBtn: {
    width: 52,
    alignItems: "center",
    justifyContent: "center",
  },

  chatSend: {
    color: "#5d8f5f",
    fontSize: 18,
  },

  mobileSupportWrap: {
    marginTop: 20,
  },
});