// utils/pdfGenerator.js
import {
  Document,
  Image,
  Page,
  StyleSheet,
  Text,
  View,
  pdf,
} from "@react-pdf/renderer";
import { formatCurrencyForPDF, getUserCurrency } from "./currencyUtils";

const styles = StyleSheet.create({
  page: {
    fontFamily: "Helvetica",
    fontSize: 12,
    paddingTop: 35,
    paddingBottom: 65,
    paddingHorizontal: 35,
  },
  title: {
    fontSize: 24,
    marginBottom: 30,
    fontFamily: "Helvetica-Bold",
  },
  logo: {
    width: 100,
    marginBottom: 20,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 30,
  },
  companyInfo: {
    width: "50%",
  },
  companyName: {
    fontSize: 18,
    marginBottom: 5,
    fontFamily: "Helvetica-Bold",
  },
  companyDetails: {
    fontSize: 10,
    marginBottom: 3,
  },
  documentInfo: {
    width: "50%",
    alignItems: "flex-end",
  },
  documentType: {
    fontSize: 16,
    marginBottom: 5,
    fontFamily: "Helvetica-Bold",
  },
  documentNumber: {
    fontSize: 20,
    marginBottom: 5,
    fontFamily: "Helvetica-Bold",
    color: "#3498db",
  },
  documentStatus: {
    fontSize: 10,
    marginBottom: 5,
    padding: "3 6",
    backgroundColor: "#f1f1f1",
    borderRadius: 3,
    textTransform: "uppercase",
  },
  documentDate: {
    fontSize: 10,
    marginBottom: 3,
  },
  sectionTitle: {
    fontSize: 14,
    marginBottom: 10,
    fontFamily: "Helvetica-Bold",
  },
  clientInfo: {
    backgroundColor: "#f8f9fa",
    padding: 10,
    borderRadius: 3,
    marginBottom: 30,
  },
  clientName: {
    fontSize: 14,
    marginBottom: 5,
    fontFamily: "Helvetica-Bold",
  },
  clientDetails: {
    fontSize: 10,
    marginBottom: 3,
  },
  table: {
    display: "table",
    width: "auto",
    marginBottom: 30,
  },
  tableRow: {
    margin: "auto",
    flexDirection: "row",
  },
  tableColHeader: {
    width: "50%",
    borderStyle: "solid",
    borderWidth: 1,
    borderColor: "#ddd",
    borderBottomWidth: 2,
    backgroundColor: "#f8f9fa",
    padding: 5,
    fontFamily: "Helvetica-Bold",
  },
  tableCol: {
    width: "50%",
    borderStyle: "solid",
    borderWidth: 1,
    borderColor: "#ddd",
    padding: 5,
  },
  tableColHeaderSmall: {
    width: "12.5%",
    borderStyle: "solid",
    borderWidth: 1,
    borderColor: "#ddd",
    borderBottomWidth: 2,
    backgroundColor: "#f8f9fa",
    padding: 5,
    fontFamily: "Helvetica-Bold",
    textAlign: "center",
  },
  tableColSmall: {
    width: "12.5%",
    borderStyle: "solid",
    borderWidth: 1,
    borderColor: "#ddd",
    padding: 5,
    textAlign: "center",
  },
  tableColHeaderRight: {
    width: "12.5%",
    borderStyle: "solid",
    borderWidth: 1,
    borderColor: "#ddd",
    borderBottomWidth: 2,
    backgroundColor: "#f8f9fa",
    padding: 5,
    fontFamily: "Helvetica-Bold",
    textAlign: "right",
  },
  tableColRight: {
    width: "12.5%",
    borderStyle: "solid",
    borderWidth: 1,
    borderColor: "#ddd",
    padding: 5,
    textAlign: "right",
  },
  totalsTable: {
    width: "200px",
    marginLeft: "auto",
  },
  totalsRow: {
    flexDirection: "row",
  },
  totalsLabel: {
    width: "60%",
    textAlign: "right",
    padding: 5,
  },
  totalsValue: {
    width: "40%",
    textAlign: "right",
    padding: 5,
  },
  totalsRowBold: {
    flexDirection: "row",
    borderTopWidth: 1,
    borderTopColor: "#ddd",
    borderTopStyle: "solid",
  },
  totalsLabelBold: {
    width: "60%",
    textAlign: "right",
    padding: 5,
    fontFamily: "Helvetica-Bold",
  },
  totalsValueBold: {
    width: "40%",
    textAlign: "right",
    padding: 5,
    fontFamily: "Helvetica-Bold",
  },
  notesSection: {
    marginTop: 20,
  },
  notesTitle: {
    fontSize: 14,
    marginBottom: 10,
    fontFamily: "Helvetica-Bold",
  },
  notesContent: {
    fontSize: 10,
    lineHeight: 1.5,
  },
  footer: {
    position: "absolute",
    bottom: 30,
    left: 35,
    right: 35,
    fontSize: 10,
    color: "#777",
    textAlign: "center",
  },
});

// Create Document Component
const InvoiceDocument = ({ document: doc, type }) => {
  // Get company info from localStorage
  const companyInfo =
    typeof window !== "undefined"
      ? JSON.parse(window.localStorage.getItem("companyInfo") || "{}")
      : {};
  const currency = getUserCurrency();

  const formatDate = (dateString) => {
    const options = { year: "numeric", month: "long", day: "numeric" };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "draft":
        return "#f1f1f1";
      case "sent":
        return "#3498db";
      case "paid":
        return "#2ecc71";
      case "overdue":
        return "#e74c3c";
      default:
        return "#f1f1f1";
    }
  };

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <View style={styles.companyInfo}>
            {companyInfo.logo ? (
              <Image style={styles.logo} src={companyInfo.logo} />
            ) : null}
            <Text style={styles.companyName}>
              {companyInfo.name || "Your Company"}
            </Text>
            <Text style={styles.companyDetails}>
              {companyInfo.address || "123 Business Street"}
            </Text>
            <Text style={styles.companyDetails}>
              {companyInfo.email || "contact@yourcompany.com"}
            </Text>
            <Text style={styles.companyDetails}>
              {companyInfo.phone || "(555) 123-4567"}
            </Text>
            {companyInfo.website && (
              <Text style={styles.companyDetails}>{companyInfo.website}</Text>
            )}
            {companyInfo.taxId && (
              <Text style={styles.companyDetails}>
                Tax ID: {companyInfo.taxId}
              </Text>
            )}
          </View>
          <View style={styles.documentInfo}>
            <Text style={styles.documentType}>
              {type.charAt(0).toUpperCase() + type.slice(1)}
            </Text>
            <Text style={styles.documentNumber}>
              {type === "invoice" ? "INV" : "QUO"}-{doc.number}
            </Text>
            <Text
              style={[
                styles.documentStatus,
                { backgroundColor: getStatusColor(doc.status) },
              ]}
            >
              {doc.status}
            </Text>
            <Text style={styles.documentDate}>
              Date: {formatDate(doc.date)}
            </Text>
            <Text style={styles.documentDate}>
              Due: {formatDate(doc.dueDate)}
            </Text>
          </View>
        </View>

        <View style={styles.clientInfo}>
          <Text style={styles.sectionTitle}>Bill To:</Text>
          <Text style={styles.clientName}>{doc.client.name}</Text>
          <Text style={styles.clientDetails}>{doc.client.email}</Text>
          <Text style={styles.clientDetails}>{doc.client.phone}</Text>
          <Text style={styles.clientDetails}>{doc.client.address}</Text>
        </View>

        <View style={styles.table}>
          <View style={styles.tableRow}>
            <Text style={styles.tableColHeader}>Description</Text>
            <Text style={styles.tableColHeaderSmall}>Quantity</Text>
            <Text style={styles.tableColHeaderRight}>Price</Text>
            <Text style={styles.tableColHeaderRight}>Total</Text>
          </View>
          {doc.items.map((item) => (
            <View style={styles.tableRow} key={item.id}>
              <Text style={styles.tableCol}>{item.description}</Text>
              <Text style={styles.tableColSmall}>{item.quantity}</Text>
              <Text style={styles.tableColRight}>
                {formatCurrencyForPDF(item.price, currency)}
              </Text>
              <Text style={styles.tableColRight}>
                {formatCurrencyForPDF(item.total, currency)}
              </Text>
            </View>
          ))}
        </View>

        <View style={styles.totalsTable}>
          <View style={styles.totalsRow}>
            <Text style={styles.totalsLabel}>Subtotal:</Text>
            <Text style={styles.totalsValue}>
              {formatCurrencyForPDF(doc.subtotal, currency)}
            </Text>
          </View>
          {doc.taxRate > 0 && (
            <View style={styles.totalsRow}>
              <Text style={styles.totsLabel}>Tax ({doc.taxRate}%):</Text>
              <Text style={styles.totalsValue}>
                {formatCurrencyForPDF(doc.taxAmount, currency)}
              </Text>
            </View>
          )}
          {doc.discount > 0 && (
            <View style={styles.totalsRow}>
              <Text style={styles.totsLabel}>Discount ({doc.discount}%):</Text>
              <Text style={styles.totsValue}>
                -{formatCurrencyForPDF(doc.discountAmount, currency)}
              </Text>
            </View>
          )}
          <View style={styles.totalsRowBold}>
            <Text style={styles.totsLabelBold}>Total:</Text>
            <Text style={styles.totsValueBold}>
              {formatCurrencyForPDF(doc.total, currency)}
            </Text>
          </View>
        </View>

        {doc.notes && (
          <View style={styles.notesSection}>
            <Text style={styles.notesTitle}>Notes:</Text>
            <Text style={styles.notesContent}>{doc.notes}</Text>
          </View>
        )}

        <Text style={styles.footer} fixed>
          Thank you for your business! © {new Date().getFullYear()}{" "}
          {companyInfo.name || "Your Company"}
        </Text>
      </Page>
    </Document>
  );
};

export default InvoiceDocument;

export const generatePDF = async (documentData, type) => {
  // Check if we're in a browser environment
  if (typeof window === "undefined") {
    console.error("PDF generation is only supported in a browser environment.");
    return;
  }

  try {
    // Create the PDF blob
    const blob = await pdf(
      <InvoiceDocument document={documentData} type={type} />
    ).toBlob();

    // Create a download link
    const url = window.URL.createObjectURL(blob);
    const link = window.document.createElement("a");
    link.href = url;
    link.download = `${type}-${type === "invoice" ? "INV" : "QUO"}-${
      documentData.number
    }.pdf`;

    // Trigger the download
    window.document.body.appendChild(link);
    link.click();

    // Clean up
    window.document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  } catch (error) {
    console.error("Error generating PDF:", error);
    window.alert("Error generating PDF. Please try again.");
  }
};
