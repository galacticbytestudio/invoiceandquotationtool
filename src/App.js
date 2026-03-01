// App.js
import React, { useEffect, useState } from "react";
import {
  Navigate,
  Route,
  BrowserRouter as Router,
  Routes,
} from "react-router-dom";
import styled, { ThemeProvider, createGlobalStyle } from "styled-components";
import { v4 as uuidv4 } from "uuid";
import CompanySetupModal from "./components/CompanySetupModal";
import Header from "./components/Header";
import CompanySettings from "./pages/CompanySettings";
import Dashboard from "./pages/Dashboard";
import InvoiceForm from "./pages/InvoiceForm";
import InvoicePreview from "./pages/InvoicePreview";

const theme = {
  colors: {
    primary: "#3498db",
    secondary: "#2980b9",
    accent: "#e74c3c",
    success: "#2ecc71",
    warning: "#f39c12",
    light: "#f8f9fa",
    dark: "#2c3e50",
    text: "#333",
    lightText: "#777",
    border: "#ddd",
    background: "#f5f7fa",
    white: "#ffffff",
  },
  fonts: {
    primary: "Roboto, sans-serif",
    heading: "Montserrat, sans-serif",
  },
  fontSizes: {
    small: "0.8rem",
    medium: "1rem",
    large: "1.2rem",
    xlarge: "1.5rem",
    xxlarge: "2rem",
  },
  spacing: {
    small: "0.5rem",
    medium: "1rem",
    large: "1.5rem",
    xlarge: "2rem",
    xxlarge: "3rem",
  },
  borderRadius: "4px",
  boxShadow: "0 2px 10px rgba(0, 0, 0, 0.1)",
};

const GlobalStyle = createGlobalStyle`
  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }
  
  body {
    font-family: ${(props) => props.theme.fonts.primary};
    color: ${(props) => props.theme.colors.text};
    background-color: ${(props) => props.theme.colors.background};
    line-height: 1.6;
  }
  
  h1, h2, h3, h4, h5, h6 {
    font-family: ${(props) => props.theme.fonts.heading};
    margin-bottom: ${(props) => props.theme.spacing.medium};
  }
  
  a {
    color: ${(props) => props.theme.colors.primary};
    text-decoration: none;
    
    &:hover {
      color: ${(props) => props.theme.colors.secondary};
    }
  }
  
  button {
    cursor: pointer;
    font-family: ${(props) => props.theme.fonts.primary};
  }
  
  input, select, textarea {
    font-family: ${(props) => props.theme.fonts.primary};
  }
`;

const AppContainer = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
`;

const MainContent = styled.main`
  flex: 1;
  padding: ${(props) => props.theme.spacing.large};
`;

const initializeLocalStorage = () => {
  if (!localStorage.getItem("clients")) {
    const sampleClients = [
      {
        id: uuidv4(),
        name: "ABC Corporation",
        email: "contact@abc.com",
        phone: "555-123-4567",
        address: "123 Business St, City, State 12345",
      },
      {
        id: uuidv4(),
        name: "XYZ Industries",
        email: "info@xyz.com",
        phone: "555-987-6543",
        address: "456 Industry Ave, Town, State 67890",
      },
    ];
    localStorage.setItem("clients", JSON.stringify(sampleClients));
  }

  if (!localStorage.getItem("invoices")) {
    localStorage.setItem("invoices", JSON.stringify([]));
  }

  if (!localStorage.getItem("quotes")) {
    localStorage.setItem("quotes", JSON.stringify([]));
  }
};

function App() {
  const [showSetupModal, setShowSetupModal] = useState(false);

  useEffect(() => {
    initializeLocalStorage();

    const setupCompleted = localStorage.getItem("companySetupCompleted");
    if (!setupCompleted) {
      setShowSetupModal(true);
    }
  }, []);

  const handleCloseModal = () => {
    setShowSetupModal(false);
  };

  return (
    <ThemeProvider theme={theme}>
      <GlobalStyle />
      <Router>
        <AppContainer>
          <Header />
          <MainContent>
            <Routes>
              <Route path="/" element={<Navigate to="/dashboard" />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route
                path="/invoice/new"
                element={<InvoiceForm type="invoice" />}
              />
              <Route path="/quote/new" element={<InvoiceForm type="quote" />} />
              <Route
                path="/invoice/edit/:id"
                element={<InvoiceForm type="invoice" />}
              />
              <Route
                path="/quote/edit/:id"
                element={<InvoiceForm type="quote" />}
              />
              <Route
                path="/invoice/preview/:id"
                element={<InvoicePreview type="invoice" />}
              />
              <Route
                path="/quote/preview/:id"
                element={<InvoicePreview type="quote" />}
              />
              <Route path="/settings" element={<CompanySettings />} />
            </Routes>
          </MainContent>
        </AppContainer>
        <CompanySetupModal isOpen={showSetupModal} onClose={handleCloseModal} />
      </Router>
    </ThemeProvider>
  );
}

export default App;
