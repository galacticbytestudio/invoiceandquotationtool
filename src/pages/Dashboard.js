// pages/Dashboard.js
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import styled from "styled-components";
import { formatCurrency, getUserCurrency } from "../utils/currencyUtils";

const DashboardContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
`;

const DashboardHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: ${(props) => props.theme.spacing.large};
`;

const Title = styled.h1`
  font-size: ${(props) => props.theme.fontSizes.xxlarge};
  color: ${(props) => props.theme.colors.dark};
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: ${(props) => props.theme.spacing.medium};
`;

const Button = styled(Link)`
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

  &:hover {
    background-color: ${(props) =>
      props.theme.colors[props.hoverVariant || "secondary"]};
  }
`;

const Tabs = styled.div`
  display: flex;
  border-bottom: 1px solid ${(props) => props.theme.colors.border};
  margin-bottom: ${(props) => props.theme.spacing.large};
`;

const Tab = styled.button`
  background: none;
  border: none;
  padding: ${(props) => props.theme.spacing.medium}
    ${(props) => props.theme.spacing.large};
  font-size: ${(props) => props.theme.fontSizes.medium};
  color: ${(props) => props.theme.colors.lightText};
  cursor: pointer;
  border-bottom: 2px solid
    ${(props) => (props.active ? props.theme.colors.primary : "transparent")};
  transition: all 0.3s ease;

  &:hover {
    color: ${(props) => props.theme.colors.text};
  }
`;

const DocumentList = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: ${(props) => props.theme.spacing.large};
`;

const DocumentCard = styled.div`
  background-color: ${(props) => props.theme.colors.white};
  border-radius: ${(props) => props.theme.borderRadius};
  box-shadow: ${(props) => props.theme.boxShadow};
  padding: ${(props) => props.theme.spacing.large};
  transition: transform 0.3s ease, box-shadow 0.3s ease;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
  }
`;

const DocumentHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: ${(props) => props.theme.spacing.medium};
`;

const DocumentType = styled.span`
  font-size: ${(props) => props.theme.fontSizes.small};
  font-weight: 600;
  color: ${(props) => props.theme.colors.white};
  background-color: ${(props) =>
    props.theme.colors[props.type === "invoice" ? "primary" : "success"]};
  padding: ${(props) => props.theme.spacing.small}
    ${(props) => props.theme.spacing.medium};
  border-radius: ${(props) => props.theme.borderRadius};
  text-transform: uppercase;
`;

const DocumentNumber = styled.h3`
  font-size: ${(props) => props.theme.fontSizes.large};
  color: ${(props) => props.theme.colors.dark};
`;

const DocumentInfo = styled.div`
  margin-bottom: ${(props) => props.theme.spacing.medium};
`;

const DocumentClient = styled.p`
  font-size: ${(props) => props.theme.fontSizes.medium};
  color: ${(props) => props.theme.colors.text};
  margin-bottom: ${(props) => props.theme.spacing.small};
`;

const DocumentDate = styled.p`
  font-size: ${(props) => props.theme.fontSizes.small};
  color: ${(props) => props.theme.colors.lightText};
`;

const DocumentTotal = styled.p`
  font-size: ${(props) => props.theme.fontSizes.large};
  font-weight: 600;
  color: ${(props) => props.theme.colors.dark};
  margin-top: ${(props) => props.theme.spacing.medium};
`;

const DocumentActions = styled.div`
  display: flex;
  gap: ${(props) => props.theme.spacing.small};
`;

const ActionButton = styled.button`
  background: none;
  border: 1px solid ${(props) => props.theme.colors[props.variant || "primary"]};
  color: ${(props) => props.theme.colors[props.variant || "primary"]};
  padding: ${(props) => props.theme.spacing.small}
    ${(props) => props.theme.spacing.medium};
  border-radius: ${(props) => props.theme.borderRadius};
  font-size: ${(props) => props.theme.fontSizes.small};
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    background-color: ${(props) =>
      props.theme.colors[props.variant || "primary"]};
    color: ${(props) => props.theme.colors.white};
  }
`;

const EmptyState = styled.div`
  text-align: center;
  padding: ${(props) => props.theme.spacing.xxlarge};
  color: ${(props) => props.theme.colors.lightText};
`;

const EmptyStateIcon = styled.div`
  font-size: ${(props) => props.theme.fontSizes.xxlarge};
  margin-bottom: ${(props) => props.theme.spacing.large};
`;

const EmptyStateText = styled.p`
  font-size: ${(props) => props.theme.fontSizes.large};
  margin-bottom: ${(props) => props.theme.spacing.large};
`;

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState("all");
  const [invoices, setInvoices] = useState([]);
  const [quotes, setQuotes] = useState([]);
  const [currency, setCurrency] = useState("USD");

  useEffect(() => {
    const storedInvoices = JSON.parse(localStorage.getItem("invoices") || "[]");
    const storedQuotes = JSON.parse(localStorage.getItem("quotes") || "[]");
    setInvoices(storedInvoices);
    setQuotes(storedQuotes);
    setCurrency(getUserCurrency());
  }, []);

  const handleDelete = (id, type) => {
    if (window.confirm(`Are you sure you want to delete this ${type}?`)) {
      if (type === "invoice") {
        const updatedInvoices = invoices.filter((invoice) => invoice.id !== id);
        setInvoices(updatedInvoices);
        localStorage.setItem("invoices", JSON.stringify(updatedInvoices));
      } else {
        const updatedQuotes = quotes.filter((quote) => quote.id !== id);
        setQuotes(updatedQuotes);
        localStorage.setItem("quotes", JSON.stringify(updatedQuotes));
      }
    }
  };

  const formatDate = (dateString) => {
    const options = { year: "numeric", month: "short", day: "numeric" };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  const getFilteredDocuments = () => {
    if (activeTab === "all") {
      return [
        ...invoices.map((invoice) => ({ ...invoice, type: "invoice" })),
        ...quotes.map((quote) => ({ ...quote, type: "quote" })),
      ].sort((a, b) => new Date(b.date) - new Date(a.date));
    } else if (activeTab === "invoices") {
      return invoices.map((invoice) => ({ ...invoice, type: "invoice" }));
    } else if (activeTab === "quotes") {
      return quotes.map((quote) => ({ ...quote, type: "quote" }));
    }
    return [];
  };

  const filteredDocuments = getFilteredDocuments();

  return (
    <DashboardContainer>
      <DashboardHeader>
        <Title>Dashboard</Title>
        <ButtonGroup>
          <Button to="/invoice/new" variant="primary" hoverVariant="secondary">
            New Invoice
          </Button>
          <Button to="/quote/new" variant="success" hoverVariant="primary">
            New Quote
          </Button>
        </ButtonGroup>
      </DashboardHeader>

      <Tabs>
        <Tab active={activeTab === "all"} onClick={() => setActiveTab("all")}>
          All Documents
        </Tab>
        <Tab
          active={activeTab === "invoices"}
          onClick={() => setActiveTab("invoices")}
        >
          Invoices
        </Tab>
        <Tab
          active={activeTab === "quotes"}
          onClick={() => setActiveTab("quotes")}
        >
          Quotes
        </Tab>
      </Tabs>

      {filteredDocuments.length === 0 ? (
        <EmptyState>
          <EmptyStateIcon>📄</EmptyStateIcon>
          <EmptyStateText>
            {activeTab === "all"
              ? "No documents yet"
              : activeTab === "invoices"
              ? "No invoices yet"
              : "No quotes yet"}
          </EmptyStateText>
          <Button to="/invoice/new" variant="primary" hoverVariant="secondary">
            Create Your First Invoice
          </Button>
        </EmptyState>
      ) : (
        <DocumentList>
          {filteredDocuments.map((doc) => (
            <DocumentCard key={doc.id}>
              <DocumentHeader>
                <DocumentType type={doc.type}>{doc.type}</DocumentType>
                <DocumentNumber>
                  {doc.type === "invoice" ? "INV" : "QUO"}-{doc.number}
                </DocumentNumber>
              </DocumentHeader>
              <DocumentInfo>
                <DocumentClient>{doc.client.name}</DocumentClient>
                <DocumentDate>{formatDate(doc.date)}</DocumentDate>
              </DocumentInfo>
              <DocumentTotal>
                {formatCurrency(document.total, currency)}
              </DocumentTotal>
              <DocumentActions>
                <ActionButton
                  variant="primary"
                  as={Link}
                  to={`/${doc.type}/preview/${doc.id}`}
                >
                  Preview
                </ActionButton>
                <ActionButton
                  variant="primary"
                  as={Link}
                  to={`/${doc.type}/edit/${doc.id}`}
                >
                  Edit
                </ActionButton>
                <ActionButton
                  variant="accent"
                  onClick={() => handleDelete(doc.id, doc.type)}
                >
                  Delete
                </ActionButton>
              </DocumentActions>
            </DocumentCard>
          ))}
        </DocumentList>
      )}
    </DashboardContainer>
  );
};

export default Dashboard;
