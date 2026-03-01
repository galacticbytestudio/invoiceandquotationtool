// pages/InvoiceForm.js
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import styled from "styled-components";
import { v4 as uuidv4 } from "uuid";
import { formatCurrency, getUserCurrency } from "../utils/currencyUtils";
import { generatePDF } from "../utils/pdfGenerator";

const FormContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  background-color: ${(props) => props.theme.colors.white};
  border-radius: ${(props) => props.theme.borderRadius};
  box-shadow: ${(props) => props.theme.boxShadow};
  padding: ${(props) => props.theme.spacing.large};
`;

const FormHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: ${(props) => props.theme.spacing.large};
  padding-bottom: ${(props) => props.theme.spacing.medium};
  border-bottom: 1px solid ${(props) => props.theme.colors.border};
`;

const FormTitle = styled.h1`
  font-size: ${(props) => props.theme.fontSizes.xxlarge};
  color: ${(props) => props.theme.colors.dark};
`;

const FormActions = styled.div`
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

  &:disabled {
    background-color: ${(props) => props.theme.colors.lightText};
    cursor: not-allowed;
  }
`;

const FormSection = styled.div`
  margin-bottom: ${(props) => props.theme.spacing.large};
`;

const SectionTitle = styled.h2`
  font-size: ${(props) => props.theme.fontSizes.large};
  color: ${(props) => props.theme.colors.dark};
  margin-bottom: ${(props) => props.theme.spacing.medium};
  display: flex;
  align-items: center;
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

const ItemsTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  margin-bottom: ${(props) => props.theme.spacing.medium};
`;

const TableHeader = styled.th`
  text-align: left;
  padding: ${(props) => props.theme.spacing.small};
  border-bottom: 1px solid ${(props) => props.theme.colors.border};
  font-size: ${(props) => props.theme.fontSizes.medium};
  color: ${(props) => props.theme.colors.text};
`;

const TableCell = styled.td`
  padding: ${(props) => props.theme.spacing.small};
  border-bottom: 1px solid ${(props) => props.theme.colors.border};
`;

const TableInput = styled(Input)`
  border: none;
  padding: 0;

  &:focus {
    box-shadow: none;
    border-bottom: 1px solid ${(props) => props.theme.colors.primary};
  }
`;

const ActionCell = styled(TableCell)`
  width: 80px;
  text-align: center;
`;

const RemoveButton = styled.button`
  background: none;
  border: none;
  color: ${(props) => props.theme.colors.accent};
  cursor: pointer;
  font-size: ${(props) => props.theme.fontSizes.medium};

  &:hover {
    color: ${(props) => props.theme.colors.dark};
  }
`;

const AddButton = styled.button`
  background: none;
  border: 1px dashed ${(props) => props.theme.colors.border};
  color: ${(props) => props.theme.colors.primary};
  padding: ${(props) => props.theme.spacing.medium};
  border-radius: ${(props) => props.theme.borderRadius};
  cursor: pointer;
  font-size: ${(props) => props.theme.fontSizes.medium};
  width: 100%;
  transition: all 0.3s ease;

  &:hover {
    border-color: ${(props) => props.theme.colors.primary};
    background-color: ${(props) => props.theme.colors.light};
  }
`;

const TotalsSection = styled.div`
  display: flex;
  justify-content: flex-end;
  margin-top: ${(props) => props.theme.spacing.large};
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

const InvoiceForm = ({ type }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
  const [clients, setClients] = useState([]);
  const [selectedClient, setSelectedClient] = useState("");
  const [newClient, setNewClient] = useState(false);
  const [currency, setCurrency] = useState("USD");

  const [formData, setFormData] = useState({
    number: "",
    date: new Date().toISOString().split("T")[0],
    dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
      .toISOString()
      .split("T")[0],
    status: "draft",
    notes: "",
    taxRate: 0,
    discount: 0,
    client: {
      name: "",
      email: "",
      phone: "",
      address: "",
    },
    items: [
      {
        id: uuidv4(),
        description: "",
        quantity: 1,
        price: 0,
        total: 0,
      },
    ],
    subtotal: 0,
    taxAmount: 0,
    discountAmount: 0,
    total: 0,
  });

  useEffect(() => {
    // Load clients from localStorage
    const storedClients = JSON.parse(localStorage.getItem("clients") || "[]");
    setClients(storedClients);

    setCurrency(getUserCurrency());

    // If editing, load the invoice/quote data
    if (id) {
      setIsEditing(true);
      const storageKey = type === "invoice" ? "invoices" : "quotes";
      const documents = JSON.parse(localStorage.getItem(storageKey) || "[]");
      const document = documents.find((doc) => doc.id === id);

      if (document) {
        setFormData(document);
        setSelectedClient(document.client.id);
      } else {
        navigate(`/${type}/new`);
      }
    } else {
      // Generate a new document number
      const storageKey = type === "invoice" ? "invoices" : "quotes";
      const documents = JSON.parse(localStorage.getItem(storageKey) || "[]");
      const nextNumber =
        documents.length > 0
          ? Math.max(...documents.map((doc) => parseInt(doc.number))) + 1
          : 1001;

      setFormData((prev) => ({
        ...prev,
        number: nextNumber.toString(),
      }));
    }
  }, [id, type, navigate]);

  useEffect(() => {
    // Calculate totals whenever items, tax rate, or discount change
    const subtotal = formData.items.reduce((sum, item) => sum + item.total, 0);
    const taxAmount = subtotal * (formData.taxRate / 100);
    const discountAmount = subtotal * (formData.discount / 100);
    const total = subtotal + taxAmount - discountAmount;

    setFormData((prev) => ({
      ...prev,
      subtotal,
      taxAmount,
      discountAmount,
      total,
    }));
  }, [formData.items, formData.taxRate, formData.discount]);

  const handleClientChange = (e) => {
    const clientId = e.target.value;
    setSelectedClient(clientId);

    if (clientId === "new") {
      setNewClient(true);
      setFormData((prev) => ({
        ...prev,
        client: {
          name: "",
          email: "",
          phone: "",
          address: "",
        },
      }));
    } else {
      setNewClient(false);
      const client = clients.find((c) => c.id === clientId);
      if (client) {
        setFormData((prev) => ({
          ...prev,
          client,
        }));
      }
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    if (name.includes("client.")) {
      const clientField = name.split(".")[1];
      setFormData((prev) => ({
        ...prev,
        client: {
          ...prev.client,
          [clientField]: value,
        },
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const handleItemChange = (id, field, value) => {
    setFormData((prev) => ({
      ...prev,
      items: prev.items.map((item) => {
        if (item.id === id) {
          const updatedItem = { ...item, [field]: value };

          // Calculate total if quantity or price changed
          if (field === "quantity" || field === "price") {
            const quantity =
              field === "quantity"
                ? parseFloat(value) || 0
                : parseFloat(item.quantity) || 0;
            const price =
              field === "price"
                ? parseFloat(value) || 0
                : parseFloat(item.price) || 0;
            updatedItem.total = quantity * price;
          }

          return updatedItem;
        }
        return item;
      }),
    }));
  };

  const addItem = () => {
    setFormData((prev) => ({
      ...prev,
      items: [
        ...prev.items,
        {
          id: uuidv4(),
          description: "",
          quantity: 1,
          price: 0,
          total: 0,
        },
      ],
    }));
  };

  const removeItem = (id) => {
    if (formData.items.length > 1) {
      setFormData((prev) => ({
        ...prev,
        items: prev.items.filter((item) => item.id !== id),
      }));
    }
  };

  const saveDocument = (shouldNavigate = true) => {
    if (
      !formData.client.name ||
      !formData.items.some((item) => item.description)
    ) {
      alert("Please fill in all required fields");
      return null;
    }

    const storageKey = type === "invoice" ? "invoices" : "quotes";
    const documents = JSON.parse(localStorage.getItem(storageKey) || "[]");
    let savedId;

    if (isEditing) {
      const updatedDocuments = documents.map((doc) =>
        doc.id === id ? { ...formData, type } : doc
      );
      localStorage.setItem(storageKey, JSON.stringify(updatedDocuments));
      savedId = id;
    } else {
      const newId = uuidv4();
      const newDocument = {
        ...formData,
        id: newId,
        type,
      };
      localStorage.setItem(
        storageKey,
        JSON.stringify([...documents, newDocument])
      );
      savedId = newId;
    }

    if (shouldNavigate) {
      navigate(`/${type}/preview/${savedId}`);
    }

    return savedId;
  };

  const saveAndDownload = async () => {
    const savedId = saveDocument(false);

    if (!savedId) {
      return;
    }

    const storageKey = type === "invoice" ? "invoices" : "quotes";
    const documents = JSON.parse(localStorage.getItem(storageKey) || "[]");
    const document = documents.find((doc) => doc.id === savedId);

    if (document) {
      await generatePDF(document, type);
      navigate(`/${type}/preview/${savedId}`);
    } else {
      alert("Error: Could not find the saved document to generate PDF.");
    }
  };

  return (
    <FormContainer>
      <FormHeader>
        <FormTitle>
          {isEditing
            ? `Edit ${type.charAt(0).toUpperCase() + type.slice(1)}`
            : `New ${type.charAt(0).toUpperCase() + type.slice(1)}`}
        </FormTitle>
        <FormActions>
          <Button
            variant="primary"
            hoverVariant="secondary"
            onClick={saveDocument}
          >
            Save
          </Button>
          <Button
            variant="success"
            hoverVariant="primary"
            onClick={saveAndDownload}
          >
            Save & Download PDF
          </Button>
        </FormActions>
      </FormHeader>

      <FormSection>
        <SectionTitle>
          {type.charAt(0).toUpperCase() + type.slice(1)} Details
        </SectionTitle>
        <FormGrid>
          <FormGroup>
            <Label htmlFor="number">
              {type.charAt(0).toUpperCase() + type.slice(1)} Number
            </Label>
            <Input
              type="text"
              id="number"
              name="number"
              value={formData.number}
              onChange={handleInputChange}
              required
            />
          </FormGroup>
          <FormGroup>
            <Label htmlFor="date">Date</Label>
            <Input
              type="date"
              id="date"
              name="date"
              value={formData.date}
              onChange={handleInputChange}
              required
            />
          </FormGroup>
          <FormGroup>
            <Label htmlFor="dueDate">Due Date</Label>
            <Input
              type="date"
              id="dueDate"
              name="dueDate"
              value={formData.dueDate}
              onChange={handleInputChange}
              required
            />
          </FormGroup>
          <FormGroup>
            <Label htmlFor="status">Status</Label>
            <Select
              id="status"
              name="status"
              value={formData.status}
              onChange={handleInputChange}
            >
              <option value="draft">Draft</option>
              <option value="sent">Sent</option>
              <option value="paid">Paid</option>
              <option value="overdue">Overdue</option>
            </Select>
          </FormGroup>
        </FormGrid>
      </FormSection>

      <FormSection>
        <SectionTitle>Client Information</SectionTitle>
        <FormGroup>
          <Label htmlFor="clientSelect">Select Client</Label>
          <Select
            id="clientSelect"
            value={selectedClient}
            onChange={handleClientChange}
          >
            <option value="">Select a client</option>
            {clients.map((client) => (
              <option key={client.id} value={client.id}>
                {client.name}
              </option>
            ))}
            <option value="new">+ Add New Client</option>
          </Select>
        </FormGroup>

        {newClient && (
          <FormGrid>
            <FormGroup>
              <Label htmlFor="clientName">Client Name</Label>
              <Input
                type="text"
                id="clientName"
                name="client.name"
                value={formData.client.name}
                onChange={handleInputChange}
                required
              />
            </FormGroup>
            <FormGroup>
              <Label htmlFor="clientEmail">Email</Label>
              <Input
                type="email"
                id="clientEmail"
                name="client.email"
                value={formData.client.email}
                onChange={handleInputChange}
              />
            </FormGroup>
            <FormGroup>
              <Label htmlFor="clientPhone">Phone</Label>
              <Input
                type="tel"
                id="clientPhone"
                name="client.phone"
                value={formData.client.phone}
                onChange={handleInputChange}
              />
            </FormGroup>
            <FormGroup>
              <Label htmlFor="clientAddress">Address</Label>
              <Input
                type="text"
                id="clientAddress"
                name="client.address"
                value={formData.client.address}
                onChange={handleInputChange}
              />
            </FormGroup>
          </FormGrid>
        )}

        {!newClient && selectedClient && (
          <div>
            <p>
              <strong>Name:</strong> {formData.client.name}
            </p>
            <p>
              <strong>Email:</strong> {formData.client.email}
            </p>
            <p>
              <strong>Phone:</strong> {formData.client.phone}
            </p>
            <p>
              <strong>Address:</strong> {formData.client.address}
            </p>
          </div>
        )}
      </FormSection>

      <FormSection>
        <SectionTitle>Items</SectionTitle>
        <ItemsTable>
          <thead>
            <tr>
              <TableHeader>Description</TableHeader>
              <TableHeader>Quantity</TableHeader>
              <TableHeader>Price</TableHeader>
              <TableHeader>Total</TableHeader>
              <TableHeader></TableHeader>
            </tr>
          </thead>
          <tbody>
            {formData.items.map((item) => (
              <tr key={item.id}>
                <TableCell>
                  <TableInput
                    type="text"
                    value={item.description}
                    onChange={(e) =>
                      handleItemChange(item.id, "description", e.target.value)
                    }
                    placeholder="Item description"
                  />
                </TableCell>
                <TableCell>
                  <TableInput
                    type="number"
                    value={item.quantity}
                    onChange={(e) =>
                      handleItemChange(item.id, "quantity", e.target.value)
                    }
                    min="1"
                    step="1"
                  />
                </TableCell>
                <TableCell>
                  <TableInput
                    type="number"
                    value={item.price}
                    onChange={(e) =>
                      handleItemChange(item.id, "price", e.target.value)
                    }
                    min="0"
                    step="0.01"
                  />
                </TableCell>
                <TableCell>{formatCurrency(item.total, currency)}</TableCell>
                <ActionCell>
                  <RemoveButton onClick={() => removeItem(item.id)}>
                    ×
                  </RemoveButton>
                </ActionCell>
              </tr>
            ))}
          </tbody>
        </ItemsTable>
        <AddButton onClick={addItem}>+ Add Item</AddButton>
      </FormSection>

      <FormSection>
        <SectionTitle>Totals</SectionTitle>
        <FormGrid>
          <FormGroup>
            <Label htmlFor="taxRate">Tax Rate (%)</Label>
            <Input
              type="number"
              id="taxRate"
              name="taxRate"
              value={formData.taxRate}
              onChange={handleInputChange}
              min="0"
              step="0.1"
            />
          </FormGroup>
          <FormGroup>
            <Label htmlFor="discount">Discount (%)</Label>
            <Input
              type="number"
              id="discount"
              name="discount"
              value={formData.discount}
              onChange={handleInputChange}
              min="0"
              max="100"
              step="0.1"
            />
          </FormGroup>
        </FormGrid>

        <TotalsSection>
          <TotalsTable>
            <TotalsRow>
              <TotalsLabel>Subtotal:</TotalsLabel>
              <TotalsValue>
                {formatCurrency(formData.subtotal, currency)}
              </TotalsValue>
            </TotalsRow>
            <TotalsRow>
              <TotalsLabel>Tax ({formData.taxRate}%):</TotalsLabel>
              <TotalsValue>
                {formatCurrency(formData.taxAmount, currency)}
              </TotalsValue>
            </TotalsRow>
            <TotalsRow>
              <TotalsLabel>Discount ({formData.discount}%):</TotalsLabel>
              <TotalsValue>
                -{formatCurrency(formData.discountAmount, currency)}
              </TotalsValue>
            </TotalsRow>
            <TotalsRow>
              <TotalsLabel bold>Total:</TotalsLabel>
              <TotalsValue bold>
                {formatCurrency(formData.total, currency)}
              </TotalsValue>
            </TotalsRow>
          </TotalsTable>
        </TotalsSection>
      </FormSection>

      <FormSection>
        <SectionTitle>Notes</SectionTitle>
        <TextArea
          id="notes"
          name="notes"
          value={formData.notes}
          onChange={handleInputChange}
          placeholder="Additional notes or payment instructions..."
        />
      </FormSection>
    </FormContainer>
  );
};

export default InvoiceForm;
