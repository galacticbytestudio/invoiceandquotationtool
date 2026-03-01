// pages/CompanySettings.js
import React, { useEffect, useState } from "react";
import styled from "styled-components";
import { SUPPORTED_CURRENCIES } from "../utils/currencyUtils";

const SettingsContainer = styled.div`
  max-width: 800px;
  margin: 0 auto;
  background-color: ${(props) => props.theme.colors.white};
  border-radius: ${(props) => props.theme.borderRadius};
  box-shadow: ${(props) => props.theme.boxShadow};
  padding: ${(props) => props.theme.spacing.large};
`;

const SettingsHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: ${(props) => props.theme.spacing.large};
  padding-bottom: ${(props) => props.theme.spacing.medium};
  border-bottom: 1px solid ${(props) => props.theme.colors.border};
`;

const Title = styled.h1`
  font-size: ${(props) => props.theme.fontSizes.xxlarge};
  color: ${(props) => props.theme.colors.dark};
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

const FormSection = styled.div`
  margin-bottom: ${(props) => props.theme.spacing.large};
`;

const SectionTitle = styled.h2`
  font-size: ${(props) => props.theme.fontSizes.large};
  color: ${(props) => props.theme.colors.dark};
  margin-bottom: ${(props) => props.theme.spacing.medium};
`;

const FormGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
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

const CompanySettings = () => {
  const [companyInfo, setCompanyInfo] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    website: "",
    taxId: "",
    logo: "",
    currency: "USD",
  });

  useEffect(() => {
    // Load company info from localStorage
    const storedCompanyInfo = JSON.parse(
      localStorage.getItem("companyInfo") || "{}"
    );
    setCompanyInfo(storedCompanyInfo);
  }, []);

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
    alert("Company information saved successfully!");
  };

  return (
    <SettingsContainer>
      <SettingsHeader>
        <Title>Company Settings</Title>
        <Button variant="primary" hoverVariant="secondary" onClick={handleSave}>
          Save Changes
        </Button>
      </SettingsHeader>

      <FormSection>
        <SectionTitle>Basic Information</SectionTitle>
        <FormGrid>
          <FormGroup>
            <Label htmlFor="name">Company Name</Label>
            <Input
              type="text"
              id="name"
              name="name"
              value={companyInfo.name}
              onChange={handleInputChange}
            />
          </FormGroup>
          <FormGroup>
            <Label htmlFor="currency">Currency</Label>
            <Select
              id="currency"
              name="currency"
              value={companyInfo.currency || "USD"}
              onChange={handleInputChange}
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
        <SectionTitle>Company Logo</SectionTitle>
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
    </SettingsContainer>
  );
};

export default CompanySettings;
