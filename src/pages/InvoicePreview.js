// pages/InvoicePreview.js
import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import styled from "styled-components";
import { formatCurrency, getUserCurrency } from "../utils/currencyUtils";
import { generatePDF } from "../utils/pdfGenerator";

const PreviewContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  background-color: ${(props) => props.theme.colors.white};
  border-radius: ${(props) => props.theme.borderRadius};
  box-shadow: ${(props) => props.theme.boxShadow};
  padding: ${(props) => props.theme.spacing.large};
`;

const PreviewHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: ${(props) => props.theme.spacing.large};
  padding-bottom: ${(props) => props.theme.spacing.medium};
  border-bottom: 1px solid ${(props) => props.theme.colors.border};
`;

const PreviewTitle = styled.h1`
  font-size: ${(props) => props.theme.fontSizes.xxlarge};
  color: ${(props) => props.theme.colors.dark};
`;

const PreviewActions = styled.div`
  display: flex;
  gap: ${(props) => props.theme.spacing.medium};
`;

const Button = styled.button`
  background-color: ${(props) =>
    props.theme.colors[props.variant || "primary"]};
  color: ${(props) => props.theme.colors.white};
  border: none;
  padding: ${(props) => props.theme.spacing.small}
    ${(props) => props.theme.spacing.medium};
  border-radius: ${(props) => props.theme.borderRadius};
  font-size: ${(props) => props.theme.fontSizes.medium};
  cursor: pointer;
  transition: background-color 0.3s ease;

  &:hover {
    background-color: ${(props) =>
      props.theme.colors[props.hoverVariant || "secondary"]};
  }
`;

const LinkButton = styled(Link)`
  display: inline-block;
  background-color: ${(props) =>
    props.theme.colors[props.variant || "primary"]};
  color: ${(props) => props.theme.colors.white};
  border: none;
  padding: ${(props) => props.theme.spacing.small}
    ${(props) => props.theme.spacing.medium};
  border-radius: ${(props) => props.theme.borderRadius};
  font-size: ${(props) => props.theme.fontSizes.medium};
  cursor: pointer;
  transition: background-color 0.3s ease;
  text-decoration: none;

  &:hover {
    background-color: ${(props) =>
      props.theme.colors[props.hoverVariant || "secondary"]};
  }
`;

const CompanyLogo = styled.img`
  width: 100px;
  height: auto;
  margin-bottom: ${(props) => props.theme.spacing.medium};
`;

const DocumentContainer = styled.div`
  border: 1px solid ${(props) => props.theme.colors.border};
  border-radius: ${(props) => props.theme.borderRadius};
  padding: ${(props) => props.theme.spacing.xlarge};
  margin-bottom: ${(props) => props.theme.spacing.large};
`;

const DocumentHeader = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: ${(props) => props.theme.spacing.xxlarge};
`;

const CompanyInfo = styled.div`
  max-width: 300px;
`;

const CompanyName = styled.h2`
  font-size: ${(props) => props.theme.fontSizes.xlarge};
  color: ${(props) => props.theme.colors.dark};
  margin-bottom: ${(props) => props.theme.spacing.small};
`;

const CompanyDetails = styled.p`
  font-size: ${(props) => props.theme.fontSizes.medium};
  color: ${(props) => props.theme.colors.text};
  margin-bottom: ${(props) => props.theme.spacing.small};
`;

const DocumentInfo = styled.div`
  text-align: right;
`;

const DocumentType = styled.div`
  font-size: ${(props) => props.theme.fontSizes.large};
  font-weight: 600;
  color: ${(props) => props.theme.colors.dark};
  margin-bottom: ${(props) => props.theme.spacing.small};
`;

const DocumentNumber = styled.div`
  font-size: ${(props) => props.theme.fontSizes.xlarge};
  font-weight: 700;
  color: ${(props) => props.theme.colors.primary};
  margin-bottom: ${(props) => props.theme.spacing.small};
`;

const DocumentStatus = styled.div`
  display: inline-block;
  font-size: ${(props) => props.theme.fontSizes.small};
  font-weight: 600;
  color: ${(props) => props.theme.colors.white};
  background-color: ${(props) => {
    switch (props.status) {
      case "draft":
        return props.theme.colors.lightText;
      case "sent":
        return props.theme.colors.primary;
      case "paid":
        return props.theme.colors.success;
      case "overdue":
        return props.theme.colors.accent;
      default:
        return props.theme.colors.lightText;
    }
  }};
  padding: ${(props) => props.theme.spacing.small}
    ${(props) => props.theme.spacing.medium};
  border-radius: ${(props) => props.theme.borderRadius};
  text-transform: uppercase;
  margin-bottom: ${(props) => props.theme.spacing.small};
`;

const DocumentDate = styled.div`
  font-size: ${(props) => props.theme.fontSizes.medium};
  color: ${(props) => props.theme.colors.text};
  margin-bottom: ${(props) => props.theme.spacing.small};
`;

const DocumentDueDate = styled.div`
  font-size: ${(props) => props.theme.fontSizes.medium};
  color: ${(props) => props.theme.colors.text};
`;

const BillToSection = styled.div`
  margin-bottom: ${(props) => props.theme.spacing.xxlarge};
`;

const SectionTitle = styled.h3`
  font-size: ${(props) => props.theme.fontSizes.large};
  color: ${(props) => props.theme.colors.dark};
  margin-bottom: ${(props) => props.theme.spacing.medium};
`;

const ClientInfo = styled.div`
  background-color: ${(props) => props.theme.colors.light};
  padding: ${(props) => props.theme.spacing.medium};
  border-radius: ${(props) => props.theme.borderRadius};
`;

const ClientName = styled.div`
  font-size: ${(props) => props.theme.fontSizes.large};
  font-weight: 600;
  color: ${(props) => props.theme.colors.dark};
  margin-bottom: ${(props) => props.theme.spacing.small};
`;

const ClientDetails = styled.div`
  font-size: ${(props) => props.theme.fontSizes.medium};
  color: ${(props) => props.theme.colors.text};
  margin-bottom: ${(props) => props.theme.spacing.small};
`;

const ItemsTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  margin-bottom: ${(props) => props.theme.spacing.large};
`;

const TableHeader = styled.th`
  text-align: left;
  padding: ${(props) => props.theme.spacing.medium};
  border-bottom: 2px solid ${(props) => props.theme.colors.border};
  font-size: ${(props) => props.theme.fontSizes.medium};
  color: ${(props) => props.theme.colors.text};
`;

const TableCell = styled.td`
  padding: ${(props) => props.theme.spacing.medium};
  border-bottom: 1px solid ${(props) => props.theme.colors.border};
  font-size: ${(props) => props.theme.fontSizes.medium};
  color: ${(props) => props.theme.colors.text};
`;

const TableRightCell = styled(TableCell)`
  text-align: right;
`;

const TotalsSection = styled.div`
  display: flex;
  justify-content: flex-end;
  margin-bottom: ${(props) => props.theme.spacing.large};
`;

const TotalsTable = styled.table`
  width: 300px;
  border-collapse: collapse;
`;

const TotalsRow = styled.tr``;

const TotalsLabel = styled.td`
  padding: ${(props) => props.theme.spacing.small};
  text-align: right;
  font-size: ${(props) => props.theme.fontSizes.medium};
  color: ${(props) => props.theme.colors.text};
`;

const TotalsValue = styled.td`
  padding: ${(props) => props.theme.spacing.small};
  text-align: right;
  font-size: ${(props) => props.theme.fontSizes.medium};
  color: ${(props) => props.theme.colors.text};
  font-weight: ${(props) => (props.bold ? "600" : "normal")};
`;

const NotesSection = styled.div`
  margin-top: ${(props) => props.theme.spacing.large};
`;

const NotesTitle = styled.h3`
  font-size: ${(props) => props.theme.fontSizes.large};
  color: ${(props) => props.theme.colors.dark};
  margin-bottom: ${(props) => props.theme.spacing.medium};
`;

const NotesContent = styled.div`
  font-size: ${(props) => props.theme.fontSizes.medium};
  color: ${(props) => props.theme.colors.text};
  line-height: 1.6;
`;

const LoadingMessage = styled.div`
  text-align: center;
  padding: ${(props) => props.theme.spacing.xxlarge};
  font-size: ${(props) => props.theme.fontSizes.large};
  color: ${(props) => props.theme.colors.lightText};
`;

const ErrorMessage = styled.div`
  text-align: center;
  padding: ${(props) => props.theme.spacing.xxlarge};
  font-size: ${(props) => props.theme.fontSizes.large};
  color: ${(props) => props.theme.colors.accent};
`;

const InvoicePreview = ({ type }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [document, setDocument] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [companyInfo, setCompanyInfo] = useState({});
  const [currency, setCurrency] = useState("USD");

  useEffect(() => {
    // Load company info from localStorage
    const storedCompanyInfo = JSON.parse(
      localStorage.getItem("companyInfo") || "{}"
    );
    setCompanyInfo(storedCompanyInfo);
    setCurrency(getUserCurrency());

    const storageKey = type === "invoice" ? "invoices" : "quotes";
    const documents = JSON.parse(localStorage.getItem(storageKey) || "[]");
    const foundDocument = documents.find((doc) => doc.id === id);

    if (foundDocument) {
      setDocument(foundDocument);
      setLoading(false);
    } else {
      setError(`${type.charAt(0).toUpperCase() + type.slice(1)} not found`);
      setLoading(false);
    }
  }, [id, type]);

  const formatDate = (dateString) => {
    const options = { year: "numeric", month: "long", day: "numeric" };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  const handleDownload = async () => {
    if (document) {
      await generatePDF(document, type);
    }
  };

  if (loading) {
    return <LoadingMessage>Loading...</LoadingMessage>;
  }

  if (error) {
    return (
      <PreviewContainer>
        <ErrorMessage>{error}</ErrorMessage>
        <LinkButton to="/dashboard" variant="primary" hoverVariant="secondary">
          Back to Dashboard
        </LinkButton>
      </PreviewContainer>
    );
  }

  return (
    <PreviewContainer>
      <PreviewHeader>
        <PreviewTitle>
          {type.charAt(0).toUpperCase() + type.slice(1)} Preview
        </PreviewTitle>
        <PreviewActions>
          <Button
            variant="primary"
            hoverVariant="secondary"
            onClick={handleDownload}
          >
            Download PDF
          </Button>
          <LinkButton
            to={`/${type}/edit/${id}`}
            variant="secondary"
            hoverVariant="primary"
          >
            Edit
          </LinkButton>
          <LinkButton to="/dashboard" variant="lightText" hoverVariant="text">
            Back to Dashboard
          </LinkButton>
        </PreviewActions>
      </PreviewHeader>

      <DocumentContainer>
        <DocumentHeader>
          <CompanyInfo>
            {companyInfo.logo && (
              <CompanyLogo src={companyInfo.logo} alt="Company Logo" />
            )}
            <CompanyName>{companyInfo.name || "Your Company"}</CompanyName>
            <CompanyDetails>
              {companyInfo.address || "123 Business Street"}
            </CompanyDetails>
            <CompanyDetails>
              {companyInfo.email || "contact@yourcompany.com"}
            </CompanyDetails>
            <CompanyDetails>
              {companyInfo.phone || "(555) 123-4567"}
            </CompanyDetails>
            {companyInfo.website && (
              <CompanyDetails>{companyInfo.website}</CompanyDetails>
            )}
            {companyInfo.taxId && (
              <CompanyDetails>Tax ID: {companyInfo.taxId}</CompanyDetails>
            )}
          </CompanyInfo>
          <DocumentInfo>
            <DocumentType>
              {type.charAt(0).toUpperCase() + type.slice(1)}
            </DocumentType>
            <DocumentNumber>
              {type === "invoice" ? "INV" : "QUO"}-{document.number}
            </DocumentNumber>
            <DocumentStatus status={document.status}>
              {document.status}
            </DocumentStatus>
            <DocumentDate>Date: {formatDate(document.date)}</DocumentDate>
            <DocumentDueDate>
              Due: {formatDate(document.dueDate)}
            </DocumentDueDate>
          </DocumentInfo>
        </DocumentHeader>

        <BillToSection>
          <SectionTitle>Bill To:</SectionTitle>
          <ClientInfo>
            <ClientName>{document.client.name}</ClientName>
            <ClientDetails>{document.client.email}</ClientDetails>
            <ClientDetails>{document.client.phone}</ClientDetails>
            <ClientDetails>{document.client.address}</ClientDetails>
          </ClientInfo>
        </BillToSection>

        <ItemsTable>
          <thead>
            <tr>
              <TableHeader>Description</TableHeader>
              <TableHeader style={{ width: "100px", textAlign: "center" }}>
                Quantity
              </TableHeader>
              <TableHeader style={{ width: "120px", textAlign: "right" }}>
                Price
              </TableHeader>
              <TableHeader style={{ width: "120px", textAlign: "right" }}>
                Total
              </TableHeader>
            </tr>
          </thead>
          <tbody>
            {document.items.map((item) => (
              <tr key={item.id}>
                <TableCell>{item.description}</TableCell>
                <TableCell style={{ textAlign: "center" }}>
                  {item.quantity}
                </TableCell>
                <TableCell>{formatCurrency(item.price, currency)}</TableCell>
                <TableCell>{formatCurrency(item.total, currency)}</TableCell>
              </tr>
            ))}
          </tbody>
        </ItemsTable>

        <TotalsSection>
          <TotalsTable>
            <TotalsRow>
              <TotalsLabel>Subtotal:</TotalsLabel>
              <TotalsValue>
                {formatCurrency(document.subtotal, currency)}
              </TotalsValue>
            </TotalsRow>
            {document.taxRate > 0 && (
              <TotalsRow>
                <TotalsLabel>Tax ({document.taxRate}%):</TotalsLabel>
                <TotalsValue>
                  {formatCurrency(document.taxAmount, currency)}
                </TotalsValue>
              </TotalsRow>
            )}
            {document.discount > 0 && (
              <TotalsRow>
                <TotalsLabel>Discount ({document.discount}%):</TotalsLabel>
                <TotalsValue>
                  -{formatCurrency(document.discountAmount, currency)}
                </TotalsValue>
              </TotalsRow>
            )}
            <TotalsRow>
              <TotalsLabel bold>Total:</TotalsLabel>
              <TotalsValue bold>
                {formatCurrency(document.total, currency)}
              </TotalsValue>
            </TotalsRow>
          </TotalsTable>
        </TotalsSection>

        {document.notes && (
          <NotesSection>
            <NotesTitle>Notes:</NotesTitle>
            <NotesContent>{document.notes}</NotesContent>
          </NotesSection>
        )}
      </DocumentContainer>
    </PreviewContainer>
  );
};

export default InvoicePreview;
