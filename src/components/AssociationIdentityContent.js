import React, { useState } from "react";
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
import chatLogoIcon from "../../assets/avanta_logo_icon_transparent.png";
import headphoneIcon from "../../assets/headphone.png";
import chatIcon from "../../assets/chaticon.png";
import fileIcon from "../../assets/fileicon.png";
import docclipIcon from "../../assets/docclip.jpg";
import userIcon from "../../assets/usericon.png";
import dropdownIcon from "../../assets/dropdown.png";


const nextSteps = [
  "Representatives",
  "Association Profile",
  "Partner & Loan Context",
  "Product Interest",
  "Review & Submit",
];

function TopBar({ compact }) {
  return (
    <View style={styles.topbar}>
      <Image source={logo} style={styles.topbarLogo} resizeMode="contain" />

      <View style={styles.topbarRight}>
        {!compact && (
          <Text style={styles.greeting}>
            Good afternoon, <Text style={styles.greetingBold}>Marie</Text>
          </Text>
        )}

        <Image source={userIcon} style={styles.profileAvatarImage} resizeMode="cover" />

            <TouchableOpacity style={styles.profileMenuBtn}>
            <Image
                source={dropdownIcon}
                style={styles.profileMenuIcon}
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

      <TouchableOpacity style={styles.supportButton}>
        <View style={styles.supportButtonContent}>
            <Image
            source={chatIcon}
            style={styles.supportButtonIcon}
            resizeMode="contain"
            />
            <Text style={styles.supportButtonText}>Chat with Avanta</Text>
        </View>
        </TouchableOpacity>
    </View>
  );
}

function SidebarProgress({ hidden }) {
  if (hidden) return null;

  return (
    <View style={styles.sidebar}>
      <View style={styles.sidebarInner}>
        <View style={styles.progressArea}>
          <View style={styles.progressRail} />

          <View style={styles.welcomeRow}>
            <View style={styles.welcomeMarker}>
              <Text style={styles.welcomeMarkerText}>✓</Text>
            </View>
            <Text style={styles.welcomeText}>Welcome</Text>
          </View>

          <View style={styles.activeStepWrap}>
            <View style={styles.activeStepCard}>
              <View style={styles.activeStepMarker}>
                <Text style={styles.activeStepMarkerText}>2</Text>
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
            {nextSteps.map((item) => (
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

function HeaderActions({ stacked }) {
  return (
    <View style={[styles.headerActions, stacked && styles.headerActionsStacked]}>
     <TouchableOpacity style={styles.draftButton}>
        <Image
            source={fileIcon}
            style={styles.draftButtonIcon}
            resizeMode="contain"
        />
        <Text style={styles.draftButtonText}>Save Draft</Text>
        </TouchableOpacity>

      <TouchableOpacity style={styles.nextButton}>
        <Text style={styles.nextButtonText}>Next</Text>
        <Text style={styles.nextArrow}>→</Text>
      </TouchableOpacity>
    </View>
  );
}

function FieldLabel({ label, required }) {
  return (
    <Text style={styles.fieldLabel}>
      {label} {required ? <Text style={styles.requiredStar}>*</Text> : null}
    </Text>
  );
}

function InputField({ value, onChangeText, placeholder }) {
  return (
    <TextInput
      value={value}
      onChangeText={onChangeText}
      placeholder={placeholder}
      placeholderTextColor="#8a8f89"
      style={styles.input}
    />
  );
}

function SelectField({ value }) {
        return (
            <TouchableOpacity style={styles.selectField}>
            <Text style={styles.selectText}>{value}</Text>
            <Image
                source={dropdownIcon}
                style={styles.selectArrowIcon}
                resizeMode="contain"
            />
            </TouchableOpacity>
        );
        }

function DateField({ value, onChangeText }) {
  return (
    <View style={styles.dateField}>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder="DD/MM/YYYY"
        placeholderTextColor="#8a8f89"
        style={styles.dateInput}
      />
      <Text style={styles.dateIcon}>📅</Text>
    </View>
  );
}

function RegistrationToggle({ registered, setRegistered, compact }) {
  return (
    <View style={[styles.toggleRow, compact && styles.toggleRowMobile]}>
      <TouchableOpacity
        style={[
          styles.toggleOption,
          styles.toggleOptionLeft,
          registered && styles.toggleOptionActive,
          compact && styles.toggleOptionMobile,
        ]}
        onPress={() => setRegistered(true)}
      >
        <View style={[styles.toggleCircle, registered && styles.toggleCircleActive]}>
          <Text style={[styles.toggleCircleText, registered && styles.toggleCircleTextActive]}>
            ✓
          </Text>
        </View>
        <Text style={[styles.toggleText, registered && styles.toggleTextActive]}>
          Yes – Registered association
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[
          styles.toggleOption,
          !registered && styles.toggleOptionActive,
          compact && styles.toggleOptionMobile,
        ]}
        onPress={() => setRegistered(false)}
      >
        <View style={[styles.toggleCircle, !registered && styles.toggleCircleActive]} />
        <Text style={[styles.toggleText, !registered && styles.toggleTextActive]}>
          No – Informal / non-registered group
        </Text>
      </TouchableOpacity>
    </View>
  );
}

function MessageBubble({ sender, time, text, isUser }) {
  return (
    <View style={styles.messageBlock}>
      <View style={[styles.messageMetaRow, isUser && styles.messageMetaRowUser]}>
        {!isUser && (
          <View style={styles.messageAvatar}>
            <Image source={chatLogoIcon} style={styles.messageAvatarImage} resizeMode="contain" />
          </View>
        )}

        <Text style={styles.messageMetaText}>
          {sender} <Text style={styles.messageMetaTime}>• {time}</Text>
        </Text>
      </View>

      <View style={[styles.messageBubble, isUser && styles.messageBubbleUser]}>
        <Text style={styles.messageBubbleText}>{text}</Text>
      </View>
    </View>
  );
}

function ChatPanel({ mobile }) {
  return (
    <View style={[styles.chatPanel, mobile && styles.chatPanelMobile]}>
      <View style={styles.chatPanelHeader}>
        <View style={styles.chatPanelHeaderLeft}>
         <View style={styles.chatPanelMainIcon}>
            <Image
                source={headphoneIcon}
                style={styles.chatPanelMainIconImage}
                resizeMode="contain"
            />
            </View>

          <View>
            <Text style={styles.chatPanelTitle}>Chat with Avanta</Text>
            <Text style={styles.chatPanelSubtitle}>We're here to help</Text>
          </View>
        </View>

        <TouchableOpacity>
          <Text style={styles.chatPanelMinimize}>—</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.onlinePill}>
        <View style={styles.onlineDot} />
        <Text style={styles.onlinePillText}>Avanta Team is online</Text>
      </View>

      <View style={styles.todayDivider}>
        <View style={styles.dividerLine} />
        <Text style={styles.todayText}>Today</Text>
        <View style={styles.dividerLine} />
      </View>

      <ScrollView
        style={styles.chatMessagesArea}
        contentContainerStyle={styles.chatMessagesContent}
        showsVerticalScrollIndicator={false}
      >
        <MessageBubble
          sender="Avanta Support"
          time="2:35 PM"
          text={"Hello Marie! 👋\nWelcome to Avanta onboarding.\nHow can we assist you today?"}
        />

        <MessageBubble
          sender="Marie"
          time="2:36 PM"
          text={"I need help finding my NIU number. Where can I get it?"}
          isUser
        />

        <MessageBubble
          sender="Avanta Support"
          time="2:37 PM"
          text={
            "The NIU (Numéro d'Identification Unique) is issued by the tax authorities. You can usually find it on your tax registration certificate.\n\nWould you like guidance on the required documents?"
          }
        />
      </ScrollView>

      <View style={styles.chatInputBar}>
       <TouchableOpacity style={styles.paperclipBtn}>
        <Image
            source={docclipIcon}
            style={styles.paperclipIcon}
            resizeMode="contain"
        />
        </TouchableOpacity>

        <TextInput
          placeholder="Type your message..."
          placeholderTextColor="#90958f"
          style={styles.chatInput}
        />

        <TouchableOpacity style={styles.sendBtn}>
          <Text style={styles.sendBtnText}>➤</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.responseTime}>Average response time: ~2 minutes</Text>
    </View>
  );
}

export default function AssociationIdentityContent() {
  const { width } = useWindowDimensions();
  const isTabletOrMobile = width < 1200;
  const isMobile = width < 860;

  const [registered, setRegistered] = useState(true);
  const [form, setForm] = useState({
    associationName: "Union des Femmes Solidaires de Bafoussam",
    associationType: "Women’s association",
    registrationNumber: "RE/OU/BTM/2022/184",
    niu: "M092216543210X",
    registrationDate: "14/03/2022",
    region: "Ouest",
    division: "Mifi",
    town: "Quartier Tamdja, Bafoussam III",
    country: "Cameroon",
  });

  const setField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <View style={styles.screen}>
      <TopBar compact={isMobile} />

      <View style={[styles.body, isMobile && styles.bodyMobile]}>
        <SidebarProgress hidden={isMobile} />

        <ScrollView
          style={styles.mainScroll}
          contentContainerStyle={styles.mainScrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={[styles.contentRow, isTabletOrMobile && styles.contentRowMobile]}>
            <View style={styles.mainColumn}>
              <HeaderActions stacked={isMobile} />

              <Text style={styles.pageTitle}>Step 2: Association Identity</Text>
              <Text style={styles.pageSubtitle}>
                Provide the legal details of your association for verification. All
                fields marked <Text style={styles.requiredStar}>*</Text> are required.
              </Text>

              <View style={styles.sectionSpacing}>
                <Text style={styles.questionTitle}>
                  Is your association officially registered?
                </Text>

                <RegistrationToggle
                  registered={registered}
                  setRegistered={setRegistered}
                  compact={isMobile}
                />
              </View>

              <View style={styles.formSection}>
                <View style={[styles.twoColRow, isMobile && styles.twoColRowMobile]}>
                  <View style={styles.col}>
                    <FieldLabel label="Association Name" required />
                    <InputField
                      value={form.associationName}
                      onChangeText={(value) => setField("associationName", value)}
                    />
                  </View>

                  <View style={styles.col}>
                    <FieldLabel label="Association Type" required />
                    <SelectField value={form.associationType} />
                  </View>
                </View>

                <View style={[styles.twoColRow, isMobile && styles.twoColRowMobile]}>
                  <View style={styles.col}>
                    <FieldLabel label="Registration Number" required />
                    <InputField
                      value={form.registrationNumber}
                      onChangeText={(value) => setField("registrationNumber", value)}
                    />
                  </View>

                  <View style={styles.col}>
                    <FieldLabel label="NIU (Numéro d'Identification Unique)" required />
                    <SelectField value={form.niu} />
                  </View>
                </View>

                <View style={[styles.threeColRow, isMobile && styles.threeColRowMobile]}>
                  <View style={styles.colLarge}>
                    <FieldLabel label="Date of Registration" required />
                    <DateField
                      value={form.registrationDate}
                      onChangeText={(value) => setField("registrationDate", value)}
                    />
                  </View>

                  <View style={styles.colSmall}>
                    <FieldLabel label="Region" required />
                    <SelectField value={form.region} />
                  </View>

                  <View style={styles.colSmall}>
                    <FieldLabel label="Division" required />
                    <SelectField value={form.division} />
                  </View>
                </View>

                <View style={styles.fullRow}>
                  <FieldLabel label="Town / City" required />
                  <SelectField value={form.town} />
                </View>

                <View style={styles.fullRow}>
                  <FieldLabel label="Country" required />
                  <SelectField value={form.country} />
                </View>

                <View style={styles.noticeBox}>
                  <View style={styles.noticeIconWrap}>
                    <Text style={styles.noticeIcon}>i</Text>
                  </View>

                  <Text style={styles.noticeText}>
                    The NIU helps verify your association and may be required for
                    certain products and partnerships. Issued by tax authorities for
                    registered entities in Cameroon.
                  </Text>
                </View>
              </View>
            </View>

            <ChatPanel mobile={isTabletOrMobile} />
          </View>
        </ScrollView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#f6f4f1",
  },

  topbar: {
    height: 88,
    paddingHorizontal: 28,
    borderBottomWidth: 1,
    borderBottomColor: "#e8e3dd",
    backgroundColor: "#fbfaf8",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  topbarLogo: {
    width: 220,
    height: 54,
  },
  topbarRight: {
    flexDirection: "row",
    alignItems: "center",
  },
  greeting: {
    fontSize: 16,
    color: "#404541",
    marginRight: 14,
  },
  greetingBold: {
    fontWeight: "700",
  },
profileAvatar: {
  width: 50,
  height: 50,
  borderRadius: 25,
  backgroundColor: "#ddd7d1",
  alignItems: "center",
  justifyContent: "center",
  marginRight: 12,
},

profileAvatarImage: {
  width: 50,
  height: 50,
  borderRadius: 25,
  marginRight: 10,
  backgroundColor: "#8d877d",
},

  profileAvatarText: {
    color: "#535353",
    fontWeight: "700",
  },
profileMenuBtn: {
  width: 32,
  height: 32,
  borderRadius: 16,
  borderWidth: 1,
  borderColor: "#d9d5cf",
  alignItems: "center",
  justifyContent: "center",
  backgroundColor: "#f5f3ef",
},

profileMenuIcon: {
  width: 12,
  height: 12,
  tintColor: "#7d7f7c",
},
  profileMenuText: {
    color: "#8b8f89",
    fontSize: 16,
  },

  selectArrowIcon: {
  width: 12,
  height: 12,
  tintColor: "#5e625e",
},

paperclipIcon: {
  width: 18,
  height: 18,
},

  body: {
    flex: 1,
    flexDirection: "row",
  },
  bodyMobile: {
    flexDirection: "column",
  },

 sidebar: {
  width: 330,
  borderRightWidth: 1,
  borderRightColor: "#e8e3dd",
  backgroundColor: "#f7f5f2",
},

sidebarInner: {
  flex: 1,
  paddingTop: 30,
  paddingHorizontal: 22,
  paddingBottom: 24,
},

progressArea: {
  position: "relative",
  paddingBottom: 8,
},

progressRail: {
  position: "absolute",
  left: 53,
  top: 11,
  bottom: 14,
  width: 2,
  backgroundColor: "#dedad5",
},

welcomeRow: {
  position: "relative",
  minHeight: 42,
  justifyContent: "center",
  paddingLeft: 76,
  marginBottom: 18,
},

welcomeMarker: {
  position: "absolute",
  left: 42,
  top: "50%",
  width: 22,
  height: 22,
  borderRadius: 11,
  marginTop: -11,
  backgroundColor: "#3f8a4f",
  alignItems: "center",
  justifyContent: "center",
  zIndex: 2,
},

welcomeMarkerText: {
  color: "#fff",
  fontSize: 12,
  fontWeight: "700",
},

welcomeText: {
  fontSize: 18,
  color: "#4e534f",
},

activeStepWrap: {
  position: "relative",
  marginBottom: 18,
},

activeStepCard: {
  height: 56,
  borderRadius: 14,
  backgroundColor: "#f7f5f2",
  borderWidth: 1,
  borderColor: "#ddd7d1",
  justifyContent: "center",
  paddingLeft: 78,
  paddingRight: 18,
},

activeStepMarker: {
  position: "absolute",
  left: 20,
  top: "50%",
  width: 36,
  height: 36,
  borderRadius: 18,
  marginTop: -18,
  backgroundColor: "#4f9458",
  alignItems: "center",
  justifyContent: "center",
  zIndex: 2,
},

activeStepMarkerText: {
  color: "#fff",
  fontWeight: "700",
  fontSize: 16,
},

activeStepText: {
  fontSize: 16,
  color: "#1f251f",
  fontWeight: "700",
  flexShrink: 1,
},

futureStepsWrap: {
  marginTop: 2,
},

futureStepRow: {
  position: "relative",
  minHeight: 74,
  justifyContent: "center",
  paddingLeft: 76,
},

futureStepDot: {
  position: "absolute",
  left: 47,
  top: "50%",
  width: 12,
  height: 12,
  borderRadius: 6,
  marginTop: -6,
  backgroundColor: "#d0ccc8",
  zIndex: 2,
},

futureStepText: {
  fontSize: 17,
  color: "#4b4f4b",
},

sidebarFooter: {
  marginTop: "auto",
},

  supportCard: {
    borderWidth: 1,
    borderColor: "#ddd8d2",
    borderRadius: 18,
    backgroundColor: "#f8f6f3",
    padding: 18,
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
    marginBottom: 16,
  },
  supportTitle: {
    color: "#2e5d36",
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 4,
  },
  supportSubtitle: {
    color: "#4f554f",
    fontSize: 16,
    lineHeight: 24,
  },
  supportButton: {
    height: 50,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: "#4d9156",
    backgroundColor: "#f7faf7",
    alignItems: "center",
    justifyContent: "center",
  },
  supportButtonText: {
    color: "#2f7e3d",
    fontWeight: "700",
    fontSize: 16,
  },

  mainScroll: {
    flex: 1,
  },
  mainScrollContent: {
    padding: 20,
  },
  contentRow: {
    flexDirection: "row",
    alignItems: "flex-start",
  },
  contentRowMobile: {
    flexDirection: "column",
  },

  mainColumn: {
    flex: 1,
    paddingRight: 22,
  },

  headerActions: {
    flexDirection: "row",
    justifyContent: "flex-end",
    marginBottom: 24,
  },
  headerActionsStacked: {
    justifyContent: "flex-start",
    flexWrap: "wrap",
  },
  draftButton: {
    minWidth: 180,
    height: 50,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#d8d3cd",
    backgroundColor: "#fcfbf9",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 20,
    marginRight: 16,
    marginBottom: 12,
  },
  draftIcon: {
    marginRight: 10,
    color: "#2f6a3f",
    fontSize: 16,
  },
  draftButtonText: {
    color: "#2d332f",
    fontSize: 17,
    fontWeight: "600",
  },
  nextButton: {
    minWidth: 140,
    height: 50,
    borderRadius: 12,
    backgroundColor: "#3e8a4b",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 22,
    marginBottom: 12,
  },
  nextButtonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
    marginRight: 10,
  },
  nextArrow: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
  },

  pageTitle: {
    fontSize: 24,
    color: "#265f39",
    fontWeight: "800",
    marginBottom: 10,
  },
  pageSubtitle: {
    fontSize: 16,
    color: "#555b56",
    lineHeight: 24,
    marginBottom: 28,
  },
  requiredStar: {
    color: "#d25b4a",
    fontWeight: "700",
  },

  sectionSpacing: {
    marginBottom: 18,
  },
  questionTitle: {
    fontSize: 18,
    color: "#245a36",
    fontWeight: "800",
    marginBottom: 14,
  },

  toggleRow: {
    flexDirection: "row",
  },
  toggleRowMobile: {
    flexDirection: "column",
  },
  toggleOption: {
    flex: 1,
    minHeight: 54,
    borderWidth: 1.2,
    borderColor: "#d9d4cf",
    backgroundColor: "#f7f5f2",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
  },
  toggleOptionLeft: {
    marginRight: 12,
  },
  toggleOptionMobile: {
    marginRight: 0,
    marginBottom: 10,
  },
  toggleOptionActive: {
    borderColor: "#72a77c",
    backgroundColor: "#eef5ee",
  },
  toggleCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 1.2,
    borderColor: "#c7c7c7",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
    backgroundColor: "#fff",
  },
  toggleCircleActive: {
    backgroundColor: "#4b9156",
    borderColor: "#4b9156",
  },
  toggleCircleText: {
    color: "transparent",
    fontWeight: "700",
  },
  toggleCircleTextActive: {
    color: "#fff",
  },
  toggleText: {
    flex: 1,
    color: "#4f5550",
    fontSize: 16,
    fontWeight: "500",
  },
  toggleTextActive: {
    color: "#2e4e36",
    fontWeight: "700",
  },

  formSection: {
    marginTop: 12,
  },
  twoColRow: {
    flexDirection: "row",
    marginBottom: 18,
  },
  twoColRowMobile: {
    flexDirection: "column",
  },
  threeColRow: {
    flexDirection: "row",
    marginBottom: 18,
  },
  threeColRowMobile: {
    flexDirection: "column",
  },
  col: {
    flex: 1,
    marginRight: 18,
  },
  colLarge: {
    flex: 1.3,
    marginRight: 18,
  },
  colSmall: {
    flex: 0.6,
    marginRight: 18,
  },
  fullRow: {
    marginBottom: 18,
  },

  fieldLabel: {
    fontSize: 15,
    color: "#303530",
    fontWeight: "700",
    marginBottom: 8,
  },
  input: {
    height: 52,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#d9d4cf",
    backgroundColor: "#fbfaf8",
    paddingHorizontal: 14,
    color: "#313531",
    fontSize: 16,
  },
  selectField: {
    height: 52,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#d9d4cf",
    backgroundColor: "#fbfaf8",
    paddingHorizontal: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  selectText: {
    color: "#313531",
    fontSize: 16,
    flex: 1,
    paddingRight: 10,
  },
  selectArrow: {
    color: "#4b504c",
    fontSize: 18,
  },
  dateField: {
    height: 52,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#d9d4cf",
    backgroundColor: "#fbfaf8",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
  },
  dateInput: {
    flex: 1,
    color: "#313531",
    fontSize: 16,
  },
  dateIcon: {
    fontSize: 18,
  },

  noticeBox: {
    minHeight: 64,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#efcfac",
    backgroundColor: "#fff6ea",
    paddingHorizontal: 14,
    paddingVertical: 12,
    flexDirection: "row",
    alignItems: "flex-start",
    marginTop: 2,
  },
  noticeIconWrap: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "#f0a533",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
    marginTop: 2,
  },
  noticeIcon: {
    color: "#fff",
    fontWeight: "800",
  },
  noticeText: {
    flex: 1,
    color: "#5f564e",
    fontSize: 15,
    lineHeight: 23,
  },

  chatPanel: {
    width: 360,
    borderWidth: 1.5,
    borderColor: "#5f9c6c",
    borderRadius: 18,
    backgroundColor: "#fbfaf8",
    overflow: "hidden",
  },
  chatPanelMobile: {
    width: "100%",
    marginTop: 20,
  },
  chatPanelHeader: {
    minHeight: 78,
    borderBottomWidth: 1,
    borderBottomColor: "#e5e0da",
    paddingHorizontal: 16,
    paddingVertical: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  chatPanelHeaderLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    marginRight: 10,
  },
  chatPanelMainIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#3f8a4f",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  chatPanelMainIconImage: {
    width: 24,
    height: 24,
    tintColor: "#fff",
  },
  chatPanelTitle: {
    color: "#243026",
    fontSize: 17,
    fontWeight: "700",
    marginBottom: 2,
  },
  chatPanelSubtitle: {
    color: "#5b615c",
    fontSize: 14,
  },
  chatPanelMinimize: {
    color: "#4d7d56",
    fontSize: 28,
    lineHeight: 28,
  },

  onlinePill: {
    alignSelf: "center",
    marginTop: 16,
    marginBottom: 14,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#eef2eb",
    paddingHorizontal: 14,
    flexDirection: "row",
    alignItems: "center",
  },
  onlineDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#4cbc63",
    marginRight: 10,
  },
  onlinePillText: {
    color: "#4c554f",
    fontSize: 14,
    fontWeight: "600",
  },

  todayDivider: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 18,
    marginBottom: 10,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: "#e7e2dc",
  },
  todayText: {
    color: "#6d726d",
    fontSize: 14,
    marginHorizontal: 10,
  },

  chatMessagesArea: {
    maxHeight: 470,
  },
  chatMessagesContent: {
    paddingHorizontal: 18,
    paddingBottom: 14,
  },

  messageBlock: {
    marginBottom: 18,
  },
  messageMetaRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  messageMetaRowUser: {
    justifyContent: "flex-end",
  },
  messageAvatar: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: "#fff1de",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },
  messageAvatarImage: {
    width: 30,
    height: 30,
  },
  messageMetaText: {
    color: "#434844",
    fontSize: 14,
    fontWeight: "700",
  },
  messageMetaTime: {
    fontWeight: "400",
    color: "#7b807b",
  },
  messageBubble: {
    backgroundColor: "#eef4ed",
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginLeft: 44,
  },
  messageBubbleUser: {
    backgroundColor: "#e7f3e7",
    marginLeft: 54,
    marginRight: 0,
  },
  messageBubbleText: {
    color: "#3f453f",
    fontSize: 15,
    lineHeight: 24,
  },

  chatInputBar: {
    marginTop: 4,
    marginHorizontal: 14,
    marginBottom: 10,
    height: 50,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#d9d5cf",
    backgroundColor: "#fcfbf9",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 8,
  },
  paperclipBtn: {
    width: 34,
    alignItems: "center",
    justifyContent: "center",
  },
  paperclipText: {
    color: "#5f655f",
    fontSize: 18,
  },
  chatInput: {
    flex: 1,
    color: "#303530",
    fontSize: 15,
    paddingHorizontal: 6,
  },
  sendBtn: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: "#3f8a4f",
    alignItems: "center",
    justifyContent: "center",
  },
  sendBtnText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },
  responseTime: {
    textAlign: "center",
    color: "#7a7f79",
    fontSize: 13,
    marginBottom: 12,
  },

  supportButtonContent: {
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "center",
},

supportButtonIcon: {
  width: 22,
  height: 22,
  marginRight: 10,
},

draftButtonIcon: {
  width: 22,
  height: 22,
  marginRight: 10,
},

chatPanelMainIconImage: {
  width: 24,
  height: 24,
  tintColor: "#fff",
},
});