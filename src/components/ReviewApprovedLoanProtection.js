import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  useWindowDimensions,
} from "react-native";

/*
  Update these filenames to match your real asset names exactly.
*/
const logoWithText = require("../../assets/avanta_logo_with_text.png");
const logoWithoutText = require("../../assets/avanta_logo_without_text.png");
const shieldLogo = require("../../assets/avanta_shield_logo.png");

const protectionItems = [
  "Credit Life",
  "Member Death",
  "Child coverage rules",
  "Parent Death",
  "Hospitalization",
];

const steps = [
  { number: 1, title: "Engage\n& Educate", status: "done" },
  { number: 2, title: "Apply for\nProtected Loan", status: "done" },
  { number: 3, title: "Review credit\nEligibility", status: "done" },
  { number: 4, title: "Review\nProtection\nEligibility", status: "active" },
  { number: 5, title: "Approve Loan\n& Activate Bundle", status: "upcoming" },
  { number: 6, title: "Embed Premium\n& Go Live", status: "upcoming" },
  { number: 7, title: "Submit Claim\nApplication", status: "upcoming" },
  { number: 8, title: "Review Claim\n& Pay Out", status: "upcoming" },
];

export default function ReviewApprovedLoanProtection() {
  const { width } = useWindowDimensions();

  const isMobile = width < 1100;
  const isSmallMobile = width < 700;

 const trackSideOffset = 70;

/*
  8 circles = 7 line segments between them.
  We want the dot just after step 4, on the segment between 4 and 5.
  So use 3 full completed segments + a small extra offset into the next one.
*/
const totalSegments = steps.length - 1;
const progressRatio = (3 + 0.12) / totalSegments;
  return (
    <View style={styles.page}>
      <View style={[styles.headerRow, isSmallMobile && styles.headerRowMobile]}>
        <Image
          source={logoWithText}
          style={styles.headerLogo}
          resizeMode="contain"
        />

        <View style={styles.headerTextWrap}>
          <Text
            style={[
              styles.pageTitle,
              isMobile && styles.pageTitleMobile,
              isSmallMobile && styles.pageTitleSmall,
            ]}
          >
            Review Approved Loan for Protection
          </Text>
        </View>
      </View>

      <View style={[styles.topCard, isSmallMobile && styles.topCardMobile]}>
        <View style={styles.topCardLeft}>
          <View style={styles.initialCircle}>
            <Text style={styles.initialText}>A</Text>
          </View>

          <View style={styles.topCardTextWrap}>
            <Text
              style={[
                styles.topCardTitle,
                isSmallMobile && styles.topCardTitleMobile,
              ]}
            >
              Union des Femmes Solidaires
            </Text>
            <Text style={styles.topCardSubtitle}>
              Protected Loan record · LN-RFC-2026-0038
            </Text>
          </View>
        </View>

        <View style={styles.reviewBadge}>
          <Text style={styles.reviewBadgeText}>Under Review</Text>
        </View>
      </View>

      <View style={styles.timelineCard}>
        {!isMobile && (
          <>
            <View
              style={[
                styles.timelineTrackBase,
                {
                  left: trackSideOffset,
                  right: trackSideOffset,
                },
              ]}
            />

            <View
              style={[
                styles.timelineTrackProgress,
                {
                  left: trackSideOffset,
                  width: `${progressRatio * 100}%`,
                },
              ]}
            />

            <View
              style={[
                styles.timelineProgressDot,
                {
                  left: trackSideOffset,
                  marginLeft: `${progressRatio * 100}%`,
                  transform: [{ translateX: -6 }],
                },
              ]}
            />
          </>
        )}

        <View style={[styles.stepsRow, isMobile && styles.stepsRowWrap]}>
          {steps.map((step, index) => {
            const isDone = step.status === "done";
            const isActive = step.status === "active";

            return (
              <View
                key={`${step.number}-${index}`}
                style={[styles.stepItem, isMobile && styles.stepItemMobile]}
              >
                <View
                  style={[
                    styles.stepCircle,
                    isDone && styles.stepCircleDone,
                    isActive && styles.stepCircleActive,
                  ]}
                >
                  <Text
                    style={[
                      styles.stepCircleText,
                      (isDone || isActive) && styles.stepCircleTextWhite,
                    ]}
                  >
                    {isDone ? "✓" : step.number}
                  </Text>
                </View>

                <Text
                  style={[
                    styles.stepLabel,
                    isActive && styles.stepLabelActive,
                  ]}
                >
                  {step.title}
                </Text>
              </View>
            );
          })}
        </View>

        <TouchableOpacity
          style={[styles.topRunButton, isMobile && styles.topRunButtonMobile]}
        >
          <Text style={styles.topRunButtonText}>
            Run Protection Eligibility Check
          </Text>
        </TouchableOpacity>
      </View>

      <View style={[styles.contentRow, isMobile && styles.contentRowMobile]}>
        <View style={styles.leftColumn}>
          <View style={styles.mainCard}>
            <Text style={styles.mainSectionTitle}>Association Details</Text>

            <View
              style={[styles.mainGrid, isSmallMobile && styles.mainGridMobile]}
            >
              <View style={styles.infoCard}>
                <View style={styles.infoBlock}>
                  <Text style={styles.infoBlockLabel}>Partner Institution</Text>
                  <View style={styles.softField}>
                    <Text style={styles.softFieldText}>
                      Renaprov Finance Cameroon
                    </Text>
                  </View>
                </View>

                <View style={styles.infoRow}>
                  <Text style={styles.infoRowLabel}>Association Reference</Text>
                  <Text style={styles.infoRowValue}>LN-RFC-2026-0038</Text>
                </View>

                <View style={styles.infoRow}>
                  <Text style={styles.infoRowLabel}>Primary Contact Name</Text>
                  <Text style={styles.infoRowValue}>Laurent Mbia</Text>
                </View>

                <View style={styles.infoRow}>
                  <Text style={styles.infoRowLabel}>Partner Contact Person</Text>
                  <Text style={styles.infoRowValue}>+237 6 73 65 24 17</Text>
                </View>

                <View style={styles.infoRow}>
                  <Text style={styles.infoRowLabel}>
                    Association Contact Phone
                  </Text>
                  <Text style={styles.infoRowValue}>+237 6 98 76 54 321</Text>
                </View>
              </View>

              <View style={styles.infoCard}>
                <Text style={styles.infoCardTitle}>Approved Loan Details</Text>

                <View style={styles.infoRow}>
                  <Text style={styles.infoRowLabel}>Loan Amount</Text>
                  <Text style={styles.infoRowValue}>25,000,000 FCFA</Text>
                </View>

                <View style={styles.infoRow}>
                  <Text style={styles.infoRowLabel}>Loan Term</Text>
                  <Text style={styles.infoRowValue}>12 months</Text>
                </View>

                <View style={styles.infoRow}>
                  <Text style={styles.infoRowLabel}>Disbursement Date</Text>
                  <Text style={styles.infoRowValue}>15 Mar 2026</Text>
                </View>

                <View style={styles.infoRow}>
                  <Text style={styles.infoRowLabel}>Repayment Frequency</Text>
                  <Text style={styles.infoRowValue}>Monthly</Text>
                </View>

                <View style={styles.infoRow}>
                  <Text style={styles.infoRowLabel}>Monthly Repayment</Text>
                  <Text style={styles.infoRowValue}>2,083,333 FCFA</Text>
                </View>
              </View>
            </View>

            <View style={styles.bundleCard}>
              <View
                style={[
                  styles.bundleHeaderRow,
                  isSmallMobile && styles.bundleHeaderRowMobile,
                ]}
              >
                <View style={styles.bundleLeft}>
                  <View style={styles.bundleTitleRow}>
                    <Image
                      source={shieldLogo}
                      style={styles.bundleShield}
                      resizeMode="contain"
                    />
                    <Text style={styles.bundleTitle}>Protection Bundle</Text>
                  </View>

                  <Text style={styles.bundleSubtitle}>
                    Association Loan Protection Bundle
                  </Text>
                </View>

                <View style={styles.bundleAmountBox}>
                  <Text style={styles.bundleAmountText}>600,000 FCFA</Text>
                </View>
              </View>

              <View style={styles.bundleTagsRow}>
                {protectionItems.map((item) => (
                  <View key={item} style={styles.bundleTag}>
                    <View style={styles.bundleTagDot} />
                    <Text style={styles.bundleTagText}>{item}</Text>
                  </View>
                ))}
              </View>

              <TouchableOpacity
                style={[
                  styles.bundleRunButton,
                  isSmallMobile && styles.bundleRunButtonMobile,
                ]}
              >
                <Text style={styles.bundleRunButtonText}>
                  Run Protection Eligibility Check
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        <View style={[styles.summaryCard, isMobile && styles.summaryCardMobile]}>
          <View style={styles.summaryHeaderRow}>
            <Image
              source={logoWithoutText}
              style={styles.summaryHeaderLogo}
              resizeMode="contain"
            />
            <Text style={styles.summaryHeaderTitle}>Approved Loan Summary</Text>
          </View>

          <View style={styles.summarySection}>
            <Text style={styles.summaryKey}>Association</Text>
            <Text style={styles.summaryValueStrong}>
              Renaprov Finance Cameroon
            </Text>
          </View>

          <View style={styles.summaryInlineRow}>
            <Text style={styles.summaryKey}>Loan Amount</Text>
            <Text style={styles.summaryValueStrong}>120</Text>
          </View>

          <View style={styles.summaryInlineRow}>
            <Text style={styles.summaryKey}>Loan Term</Text>
            <Text style={styles.summaryValueStrong}>25,000,00 FCFA</Text>
          </View>

          <View style={styles.summaryInlineRow}>
            <Text style={styles.summaryKey}>Partner Contact</Text>
            <Text style={styles.summaryValueStrong}>+237 6 80 50 43,21</Text>
          </View>

          <View style={styles.summaryBundleBox}>
            <Text style={styles.summaryBundleTitle}>Protection Bundle</Text>
            <Text style={styles.summaryBundleText}>
              Association Loan Protection Bundle
            </Text>
          </View>

          <View style={styles.eligibleCard}>
            <Text style={styles.eligibleTitle}>
              Eligible for Association Loan Protection Bundle
            </Text>
            <Text style={styles.eligibleText}>
              Click below to run the protection digibility check based on the
              association profile, approved loan details, and selected bundle
            </Text>

            <TouchableOpacity style={styles.summaryRunButton}>
              <Text style={styles.summaryRunButtonText}>
                Run Protection Eligibility Check
              </Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={styles.saveDraftButton}>
            <Text style={styles.saveDraftButtonText}>Save Review Draft</Text>
            <Text style={styles.saveDraftArrow}>›</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: "#F8F6FB",
  },

  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 18,
    marginBottom: 18,
  },

  headerRowMobile: {
    flexDirection: "column",
    alignItems: "flex-start",
    gap: 12,
  },

  headerLogo: {
    width: 225,
    height: 72,
  },

  headerTextWrap: {
    flex: 1,
    justifyContent: "center",
  },

  pageTitle: {
    fontSize: 34,
    lineHeight: 42,
    fontWeight: "700",
    color: "#202A3B",
  },

  pageTitleMobile: {
    fontSize: 28,
    lineHeight: 36,
  },

  pageTitleSmall: {
    fontSize: 22,
    lineHeight: 30,
  },

  topCard: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#ECE8F5",
    borderRadius: 20,
    paddingHorizontal: 22,
    paddingVertical: 16,
    marginBottom: 24,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 14,
    shadowColor: "#000",
    shadowOpacity: 0.04,
    shadowOffset: { width: 0, height: 5 },
    shadowRadius: 12,
    elevation: 2,
  },

  topCardMobile: {
    flexDirection: "column",
    alignItems: "flex-start",
  },

  topCardLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    flex: 1,
  },

  initialCircle: {
    width: 58,
    height: 58,
    borderRadius: 999,
    backgroundColor: "#E8E2FB",
    alignItems: "center",
    justifyContent: "center",
  },

  initialText: {
    fontSize: 24,
    fontWeight: "700",
    color: "#6658DB",
  },

  topCardTextWrap: {
    flex: 1,
  },

  topCardTitle: {
    fontSize: 28,
    lineHeight: 34,
    fontWeight: "700",
    color: "#1F2940",
    marginBottom: 4,
  },

  topCardTitleMobile: {
    fontSize: 22,
    lineHeight: 29,
  },

  topCardSubtitle: {
    fontSize: 14,
    color: "#6C7382",
  },

  reviewBadge: {
    minWidth: 160,
    height: 40,
    borderRadius: 999,
    backgroundColor: "#F5E8DC",
    borderWidth: 1,
    borderColor: "#E6C29C",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 20,
  },

  reviewBadgeText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#8A5422",
  },

timelineCard: {
  backgroundColor: "#FFFFFF",
  borderWidth: 1,
  borderColor: "#ECE8F5",
  borderRadius: 20,
  paddingTop: 22,
  paddingBottom: 56,
  paddingHorizontal: 18,
  marginBottom: 22,
  position: "relative",
},

  timelineTrackBase: {
    position: "absolute",
    top: 43,
    height: 4,
    backgroundColor: "#D9DCEC",
    borderRadius: 999,
  },

  timelineTrackProgress: {
    position: "absolute",
    top: 43,
    height: 4,
    backgroundColor: "#5FB8D3",
    borderRadius: 999,
  },

  timelineProgressDot: {
    position: "absolute",
    top: 39,
    width: 12,
    height: 12,
    borderRadius: 999,
    backgroundColor: "#FFFFFF",
    borderWidth: 2,
    borderColor: "#9AA3BE",
    zIndex: 3,
  },

  stepsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },

  stepsRowWrap: {
    flexWrap: "wrap",
    rowGap: 18,
  },

  stepItem: {
    width: "10.5%",
    alignItems: "center",
  },

  stepItemMobile: {
    width: "30%",
    minWidth: 120,
  },

  stepCircle: {
    width: 44,
    height: 44,
    borderRadius: 999,
    backgroundColor: "#D6D7E8",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#C5C8DD",
    zIndex: 2,
  },

  stepCircleDone: {
    backgroundColor: "#2DA6CB",
    borderColor: "#2DA6CB",
  },

  stepCircleActive: {
    backgroundColor: "#2F68D8",
    borderColor: "#2F68D8",
  },

  stepCircleText: {
    fontSize: 22,
    fontWeight: "700",
    color: "#7A7C97",
  },

  stepCircleTextWhite: {
    color: "#FFFFFF",
  },

  stepLabel: {
    fontSize: 14,
    lineHeight: 19,
    color: "#2D3550",
    textAlign: "center",
    fontWeight: "500",
  },

  stepLabelActive: {
    fontWeight: "700",
    color: "#1E2F62",
  },

topRunButton: {
  position: "absolute",
  right: 18,
  bottom: -14,
  height: 44,
  borderRadius: 12,
  backgroundColor: "#2E6EDB",
  alignItems: "center",
  justifyContent: "center",
  paddingHorizontal: 22,
  zIndex: 5,
},

 topRunButtonMobile: {
  position: "relative",
  right: 0,
  bottom: 0,
  marginTop: 18,
  width: "100%",
},

  topRunButtonText: {
    fontSize: 15,
    fontWeight: "600",
    color: "#FFFFFF",
  },

  contentRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 16,
  },

  contentRowMobile: {
    flexDirection: "column",
  },

  leftColumn: {
    flex: 1,
  },

  mainCard: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#ECE8F5",
    borderRadius: 20,
    padding: 14,
  },

  mainSectionTitle: {
    fontSize: 24,
    lineHeight: 30,
    fontWeight: "500",
    color: "#202A3B",
    marginBottom: 16,
  },

  mainGrid: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 16,
  },

  mainGridMobile: {
    flexDirection: "column",
  },

  infoCard: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#ECE8F5",
    borderRadius: 18,
    padding: 16,
  },

  infoCardTitle: {
    fontSize: 18,
    lineHeight: 24,
    fontWeight: "500",
    color: "#202A3B",
    marginBottom: 10,
  },

  infoBlock: {
    marginBottom: 12,
  },

  infoBlockLabel: {
    fontSize: 14,
    color: "#45506A",
    marginBottom: 8,
  },

  softField: {
    minHeight: 40,
    borderRadius: 10,
    backgroundColor: "#EEF2FD",
    justifyContent: "center",
    paddingHorizontal: 10,
  },

  softFieldText: {
    fontSize: 14,
    color: "#2A3350",
  },

  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 10,
    paddingVertical: 11,
    borderTopWidth: 1,
    borderTopColor: "#ECE8F5",
  },

  infoRowLabel: {
    flex: 1,
    fontSize: 14,
    lineHeight: 19,
    color: "#33405E",
  },

  infoRowValue: {
    fontSize: 15,
    lineHeight: 20,
    fontWeight: "600",
    color: "#202A3B",
    textAlign: "right",
  },

  bundleCard: {
    borderTopWidth: 1,
    borderTopColor: "#ECE8F5",
    paddingTop: 16,
  },

  bundleHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 12,
    marginBottom: 14,
  },

  bundleHeaderRowMobile: {
    flexDirection: "column",
    alignItems: "flex-start",
  },

  bundleLeft: {
    flex: 1,
  },

  bundleTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 6,
  },

  bundleShield: {
    width: 30,
    height: 30,
  },

  bundleTitle: {
    fontSize: 19,
    lineHeight: 25,
    fontWeight: "600",
    color: "#202A3B",
  },

  bundleSubtitle: {
    fontSize: 15,
    color: "#33405E",
  },

  bundleAmountBox: {
    minWidth: 190,
    minHeight: 48,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#D7DDF0",
    backgroundColor: "#F9FBFF",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 18,
  },

  bundleAmountText: {
    fontSize: 18,
    fontWeight: "500",
    color: "#2D6B84",
  },

  bundleTagsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginBottom: 14,
  },

  bundleTag: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#EEF2FD",
    borderRadius: 10,
    paddingVertical: 9,
    paddingHorizontal: 12,
  },

  bundleTagDot: {
    width: 10,
    height: 10,
    borderRadius: 999,
    backgroundColor: "#2F68D8",
    marginRight: 8,
  },

  bundleTagText: {
    fontSize: 14,
    fontWeight: "500",
    color: "#2D4A91",
  },

  bundleRunButton: {
    alignSelf: "flex-start",
    minWidth: 345,
    height: 46,
    borderRadius: 10,
    backgroundColor: "#397D96",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 20,
  },

  bundleRunButtonMobile: {
    width: "100%",
    minWidth: 0,
  },

  bundleRunButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#FFFFFF",
  },

  summaryCard: {
    width: 360,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#ECE8F5",
    borderRadius: 20,
    padding: 14,
  },

  summaryCardMobile: {
    width: "100%",
  },

  summaryHeaderRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 16,
  },

  summaryHeaderLogo: {
    width: 36,
    height: 36,
  },

  summaryHeaderTitle: {
    flex: 1,
    fontSize: 18,
    lineHeight: 24,
    fontWeight: "500",
    color: "#202A3B",
  },

  summarySection: {
    paddingBottom: 14,
    marginBottom: 4,
    borderBottomWidth: 1,
    borderBottomColor: "#ECE8F5",
  },

  summaryKey: {
    fontSize: 14,
    color: "#33405E",
    marginBottom: 6,
  },

  summaryValueStrong: {
    fontSize: 15,
    lineHeight: 20,
    fontWeight: "600",
    color: "#202A3B",
  },

  summaryInlineRow: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#ECE8F5",
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 10,
  },

  summaryBundleBox: {
    borderRadius: 14,
    backgroundColor: "#F4F2FB",
    padding: 14,
    marginTop: 14,
    marginBottom: 14,
  },

  summaryBundleTitle: {
    fontSize: 14,
    color: "#33405E",
    marginBottom: 8,
  },

  summaryBundleText: {
    fontSize: 14,
    lineHeight: 20,
    color: "#202A3B",
  },

  eligibleCard: {
    borderWidth: 1,
    borderColor: "#ECE8F5",
    borderRadius: 16,
    padding: 14,
    marginBottom: 12,
  },

  eligibleTitle: {
    fontSize: 18,
    lineHeight: 25,
    fontWeight: "500",
    color: "#202A3B",
    marginBottom: 8,
  },

  eligibleText: {
    fontSize: 14,
    lineHeight: 21,
    color: "#33405E",
    marginBottom: 14,
  },

  summaryRunButton: {
    height: 46,
    borderRadius: 10,
    backgroundColor: "#2E6EDB",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 18,
  },

  summaryRunButtonText: {
    fontSize: 15,
    fontWeight: "600",
    color: "#FFFFFF",
    textAlign: "center",
  },

  saveDraftButton: {
    minHeight: 50,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#ECE8F5",
    paddingHorizontal: 18,
    paddingVertical: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  saveDraftButtonText: {
    fontSize: 15,
    fontWeight: "500",
    color: "#202A3B",
  },

  saveDraftArrow: {
    fontSize: 24,
    lineHeight: 24,
    color: "#AAA7BE",
  },
});