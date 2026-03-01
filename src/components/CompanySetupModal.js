// components/CompanySetupModal.js
import React, { useState } from "react";
import styled from "styled-components";
import { SUPPORTED_CURRENCIES } from "../utils/currencyUtils";

const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
`;

const ModalContainer = styled.div`
  background-color: ${(props) => props.theme.colors.white};
  border-radius: ${(props) => props.theme.borderRadius};
  box-shadow: ${(props) => props.theme.boxShadow};
  width: 90%;
  max-width: 600px;
  max-height: 90vh;
  overflow-y: auto;
  padding: ${(props) => props.theme.spacing.xlarge};
`;

const ModalHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: ${(props) => props.theme.spacing.large};
`;

const ModalTitle = styled.h2`
  font-size: ${(props) => props.theme.fontSizes.xlarge};
  color: ${(props) => props.theme.colors.dark};
`;

const CloseButton = styled.button`
  background: none;
  border: none;
  font-size: ${(props) => props.theme.fontSizes.xlarge};
  color: ${(props) => props.theme.colors.lightText};
  cursor: pointer;

  &:hover {
    color: ${(props) => props.theme.colors.text};
  }
`;

const FormSection = styled.div`
  margin-bottom: ${(props) => props.theme.spacing.large};
`;

const Select = styled.select`
  width: 100%;
  padding: ${(props) => props.theme.spacing.small};
  border: 1px solid ${(props) => props.theme.colors.border};
  border-radius: ${(props) => props.theme.borderRadius};
  font-size: ${(props) => props.theme.fontSizes.medium};

  &:focus {
    outline: none;
    border-color: ${(props) => props.theme.colors.primary};
    box-shadow: 0 0 0 2px rgba(52, 152, 219, 0.2);
  }
`;

const SectionTitle = styled.h3`
  font-size: ${(props) => props.theme.fontSizes.large};
  color: ${(props) => props.theme.colors.dark};
  margin-bottom: ${(props) => props.theme.spacing.medium};
`;

const FormGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: ${(props) => props.theme.spacing.medium};
`;

const FormGroup = styled.div`
  margin-bottom: ${(props) => props.theme.spacing.medium};
`;

const Label = styled.label`
  display: block;
  font-size: ${(props) => props.theme.fontSizes.medium};
  color: ${(props) => props.theme.colors.text};
  margin-bottom: ${(props) => props.theme.spacing.small};
`;

const Input = styled.input`
  width: 100%;
  padding: ${(props) => props.theme.spacing.small};
  border: 1px solid ${(props) => props.theme.colors.border};
  border-radius: ${(props) => props.theme.borderRadius};
  font-size: ${(props) => props.theme.fontSizes.medium};

  &:focus {
    outline: none;
    border-color: ${(props) => props.theme.colors.primary};
    box-shadow: 0 0 0 2px rgba(52, 152, 219, 0.2);
  }
`;

const TextArea = styled.textarea`
  width: 100%;
  padding: ${(props) => props.theme.spacing.small};
  border: 1px solid ${(props) => props.theme.colors.border};
  border-radius: ${(props) => props.theme.borderRadius};
  font-size: ${(props) => props.theme.fontSizes.medium};
  min-height: 100px;
  resize: vertical;

  &:focus {
    outline: none;
    border-color: ${(props) => props.theme.colors.primary};
    box-shadow: 0 0 0 2px rgba(52, 152, 219, 0.2);
  }
`;

const LogoPreview = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 200px;
  height: 100px;
  border: 1px dashed ${(props) => props.theme.colors.border};
  border-radius: ${(props) => props.theme.borderRadius};
  margin-top: ${(props) => props.theme.spacing.medium};
  overflow: hidden;
`;

const LogoImage = styled.img`
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
`;

const FileInput = styled.input`
  display: none;
`;

const FileInputLabel = styled.label`
  display: inline-block;
  background-color: ${(props) => props.theme.colors.light};
  color: ${(props) => props.theme.colors.text};
  border: 1px solid ${(props) => props.theme.colors.border};
  padding: ${(props) => props.theme.spacing.small}
    ${(props) => props.theme.spacing.medium};
  border-radius: ${(props) => props.theme.borderRadius};
  font-size: ${(props) => props.theme.fontSizes.medium};
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    background-color: ${(props) => props.theme.colors.primary};
    color: ${(props) => props.theme.colors.white};
    border-color: ${(props) => props.theme.colors.primary};
  }
`;

const ButtonGroup = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: ${(props) => props.theme.spacing.medium};
  margin-top: ${(props) => props.theme.spacing.large};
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

const SkipButton = styled(Button)`
  background-color: ${(props) => props.theme.colors.light};
  color: ${(props) => props.theme.colors.text};

  &:hover {
    background-color: ${(props) => props.theme.colors.border};
  }
`;

const CompanySetupModal = ({ isOpen, onClose }) => {
  const [companyInfo, setCompanyInfo] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    website: "",
    taxId: "",
    logo: "",
    currency: "USD", // Add currency field
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCompanyInfo((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleLogoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setCompanyInfo((prev) => ({
          ...prev,
          logo: reader.result,
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    localStorage.setItem("companyInfo", JSON.stringify(companyInfo));
    localStorage.setItem("companySetupCompleted", "true");
    onClose();
  };

  const handleSkip = () => {
    localStorage.setItem("companySetupCompleted", "true");
    onClose();
  };

  if (!isOpen) return null;

  return (
    <ModalOverlay>
      <ModalContainer>
        <ModalHeader>
          <ModalTitle>Welcome to InvoicePro!</ModalTitle>
          <CloseButton onClick={handleSkip}>×</CloseButton>
        </ModalHeader>

        <p>
          Let's set up your company information to get started with professional
          invoices and quotes.
        </p>

        <FormSection>
          <SectionTitle>Basic Information</SectionTitle>
          <FormGrid>
            <FormGroup>
              <Label htmlFor="name">Company Name *</Label>
              <Input
                type="text"
                id="name"
                name="name"
                value={companyInfo.name}
                onChange={handleInputChange}
                required
              />
            </FormGroup>
            <FormGroup>
              <Label htmlFor="currency">Currency *</Label>
              <Select
                id="currency"
                name="currency"
                value={companyInfo.currency}
                onChange={handleInputChange}
                required
              >
                {SUPPORTED_CURRENCIES.map((currency) => (
                  <option key={currency.code} value={currency.code}>
                    {currency.symbol} {currency.code} - {currency.name}
                  </option>
                ))}
              </Select>
            </FormGroup>
            <FormGroup>
              <Label htmlFor="email">Email</Label>
              <Input
                type="email"
                id="email"
                name="email"
                value={companyInfo.email}
                onChange={handleInputChange}
              />
            </FormGroup>
            <FormGroup>
              <Label htmlFor="phone">Phone</Label>
              <Input
                type="tel"
                id="phone"
                name="phone"
                value={companyInfo.phone}
                onChange={handleInputChange}
              />
            </FormGroup>
            <FormGroup>
              <Label htmlFor="website">Website</Label>
              <Input
                type="url"
                id="website"
                name="website"
                value={companyInfo.website}
                onChange={handleInputChange}
              />
            </FormGroup>
            <FormGroup>
              <Label htmlFor="taxId">Tax ID</Label>
              <Input
                type="text"
                id="taxId"
                name="taxId"
                value={companyInfo.taxId}
                onChange={handleInputChange}
              />
            </FormGroup>
          </FormGrid>
          <FormGroup>
            <Label htmlFor="address">Address</Label>
            <TextArea
              id="address"
              name="address"
              value={companyInfo.address}
              onChange={handleInputChange}
            />
          </FormGroup>
        </FormSection>

        <FormSection>
          <SectionTitle>Company Logo (Optional)</SectionTitle>
          <FormGroup>
            <FileInputLabel htmlFor="logo">Upload Logo</FileInputLabel>
            <FileInput
              type="file"
              id="logo"
              accept="image/*"
              onChange={handleLogoChange}
            />
            <LogoPreview>
              {companyInfo.logo ? (
                <LogoImage src={companyInfo.logo} alt="Company Logo" />
              ) : (
                <span>No logo uploaded</span>
              )}
            </LogoPreview>
          </FormGroup>
        </FormSection>

        <ButtonGroup>
          <SkipButton onClick={handleSkip}>Skip for Now</SkipButton>
          <Button
            variant="primary"
            hoverVariant="secondary"
            onClick={handleSave}
            disabled={!companyInfo.name || !companyInfo.currency}
          >
            Save & Continue
          </Button>
        </ButtonGroup>
      </ModalContainer>
    </ModalOverlay>
  );
};

export default CompanySetupModal;
