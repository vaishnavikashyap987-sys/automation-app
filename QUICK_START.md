# Quick Start Guide - Getting Started with Your Email Marketing Platform

## 🎯 Your Current Project Status
You have React + Vite already set up. Let's expand it into a full Brevo-like platform.

---

## 📦 Step 1: Install Required Dependencies

```bash
# Navigate to your project
cd c:\Users\Vaishnavi\OneDrive\Desktop\my-email-app

# UI & Component Library
npm install tailwindcss postcss autoprefixer
npm install @shadcn/ui

# State Management
npm install zustand

# Data Fetching & Forms
npm install axios react-query react-hook-form zod

# Charts & Visualizations
npm install recharts

# Utilities
npm install date-fns clsx tailwind-merge

# Notifications
npm install sonner

# Development
npm install --save-dev shadcn-ui
```

---

## 🗂️ Step 2: Update Project Structure

Create these folders in `src/`:

```bash
mkdir -p src/components/{Dashboard,Contacts,Campaigns,Templates,Workflows,CRM,Reports,Common}
mkdir -p src/pages
mkdir -p src/hooks
mkdir -p src/services
mkdir -p src/store
mkdir -p src/utils
mkdir -p src/styles
mkdir -p src/layouts
```

---

## 🎨 Step 3: Setup Tailwind CSS

Create `tailwind.config.js`:
```javascript
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

Create `postcss.config.js`:
```javascript
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}
```

Update `src/index.css`:
```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

---

## 🔧 Step 4: Create Core Store (Zustand)

Create `src/store/authStore.js`:
```javascript
import { create } from 'zustand';

export const useAuthStore = create((set) => ({
  user: null,
  isAuthenticated: false,
  isLoading: false,
  
  setUser: (user) => set({ user, isAuthenticated: !!user }),
  logout: () => set({ user: null, isAuthenticated: false }),
  setLoading: (isLoading) => set({ isLoading }),
}));
```

Create `src/store/campaignStore.js`:
```javascript
import { create } from 'zustand';

export const useCampaignStore = create((set, get) => ({
  campaigns: [],
  currentCampaign: null,
  isLoading: false,
  
  setCampaigns: (campaigns) => set({ campaigns }),
  setCurrentCampaign: (campaign) => set({ currentCampaign: campaign }),
  addCampaign: (campaign) => set(state => ({
    campaigns: [...state.campaigns, campaign]
  })),
  updateCampaign: (id, updates) => set(state => ({
    campaigns: state.campaigns.map(c => c.id === id ? { ...c, ...updates } : c)
  })),
}));
```

---

## 🔌 Step 5: Setup API Service

Create `src/services/api.js`:
```javascript
import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add request interceptor for auth token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('authToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
```

Create `src/services/contactService.js`:
```javascript
import api from './api';

export const contactService = {
  getAllContacts: () => api.get('/contacts'),
  getContactById: (id) => api.get(`/contacts/${id}`),
  createContact: (data) => api.post('/contacts', data),
  updateContact: (id, data) => api.put(`/contacts/${id}`, data),
  deleteContact: (id) => api.delete(`/contacts/${id}`),
  importContacts: (file) => {
    const formData = new FormData();
    formData.append('file', file);
    return api.post('/contacts/import', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
  },
  getContactLists: () => api.get('/lists'),
  createContactList: (data) => api.post('/lists', data),
};
```

Create `src/services/campaignService.js`:
```javascript
import api from './api';

export const campaignService = {
  getAllCampaigns: () => api.get('/campaigns'),
  getCampaignById: (id) => api.get(`/campaigns/${id}`),
  createCampaign: (data) => api.post('/campaigns', data),
  updateCampaign: (id, data) => api.put(`/campaigns/${id}`, data),
  deleteCampaign: (id) => api.delete(`/campaigns/${id}`),
  sendCampaign: (id) => api.post(`/campaigns/${id}/send`),
  scheduleCampaign: (id, scheduleData) => api.post(`/campaigns/${id}/schedule`, scheduleData),
  getCampaignAnalytics: (id) => api.get(`/campaigns/${id}/analytics`),
};
```

---

## 🪝 Step 6: Create Custom Hooks

Create `src/hooks/useContacts.js`:
```javascript
import { useQuery, useMutation } from 'react-query';
import { contactService } from '../services/contactService';

export const useContacts = () => {
  return useQuery('contacts', () => contactService.getAllContacts());
};

export const useContact = (id) => {
  return useQuery(['contact', id], () => contactService.getContactById(id), {
    enabled: !!id,
  });
};

export const useCreateContact = () => {
  return useMutation((data) => contactService.createContact(data));
};

export const useUpdateContact = () => {
  return useMutation(({ id, data }) => contactService.updateContact(id, data));
};

export const useDeleteContact = () => {
  return useMutation((id) => contactService.deleteContact(id));
};

export const useImportContacts = () => {
  return useMutation((file) => contactService.importContacts(file));
};
```

Create `src/hooks/useCampaigns.js`:
```javascript
import { useQuery, useMutation } from 'react-query';
import { campaignService } from '../services/campaignService';

export const useCampaigns = () => {
  return useQuery('campaigns', () => campaignService.getAllCampaigns());
};

export const useCampaign = (id) => {
  return useQuery(['campaign', id], () => campaignService.getCampaignById(id), {
    enabled: !!id,
  });
};

export const useCreateCampaign = () => {
  return useMutation((data) => campaignService.createCampaign(data));
};

export const useSendCampaign = () => {
  return useMutation((id) => campaignService.sendCampaign(id));
};

export const useCampaignAnalytics = (campaignId) => {
  return useQuery(
    ['campaignAnalytics', campaignId],
    () => campaignService.getCampaignAnalytics(campaignId),
    { enabled: !!campaignId }
  );
};
```

---

## 🎨 Step 7: Build Core Components

Create `src/components/Common/Button.jsx`:
```javascript
export const Button = ({ children, variant = 'primary', ...props }) => {
  const baseClasses = 'px-4 py-2 rounded-lg font-medium transition-colors';
  const variants = {
    primary: 'bg-blue-600 text-white hover:bg-blue-700',
    secondary: 'bg-gray-200 text-gray-800 hover:bg-gray-300',
    danger: 'bg-red-600 text-white hover:bg-red-700',
    outline: 'border-2 border-blue-600 text-blue-600 hover:bg-blue-50',
  };
  
  return (
    <button className={`${baseClasses} ${variants[variant]}`} {...props}>
      {children}
    </button>
  );
};
```

Create `src/components/Common/Table.jsx`:
```javascript
export const Table = ({ columns, data, onRowClick }) => {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse">
        <thead className="bg-gray-100 border-b-2 border-gray-300">
          <tr>
            {columns.map((col) => (
              <th key={col.key} className="p-3 text-left font-semibold text-gray-700">
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, idx) => (
            <tr
              key={idx}
              onClick={() => onRowClick?.(row)}
              className="border-b border-gray-200 hover:bg-gray-50 cursor-pointer"
            >
              {columns.map((col) => (
                <td key={col.key} className="p-3 text-gray-800">
                  {col.render ? col.render(row) : row[col.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
```

Create `src/components/Dashboard/Overview.jsx`:
```javascript
import { useQuery } from 'react-query';
import api from '../../services/api';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export const DashboardOverview = () => {
  const { data: analyticsData } = useQuery('overview', () => api.get('/analytics/overview'));
  
  if (!analyticsData) return <div>Loading...</div>;
  
  const stats = analyticsData.data;
  
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Dashboard Overview</h1>
      
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <StatCard title="Total Contacts" value={stats.totalContacts} icon="👥" />
        <StatCard title="Active Campaigns" value={stats.activeCampaigns} icon="📧" />
        <StatCard title="Open Rate" value={`${stats.openRate}%`} icon="📖" />
        <StatCard title="Revenue" value={`$${stats.revenue}`} icon="💰" />
      </div>
      
      {/* Chart */}
      <div className="bg-white p-4 rounded-lg shadow">
        <h2 className="text-xl font-semibold mb-4">Email Performance</h2>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={stats.performanceData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="opens" stroke="#8884d8" />
            <Line type="monotone" dataKey="clicks" stroke="#82ca9d" />
            <Line type="monotone" dataKey="bounces" stroke="#ffc658" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

const StatCard = ({ title, value, icon }) => (
  <div className="bg-white p-4 rounded-lg shadow hover:shadow-lg transition-shadow">
    <div className="flex justify-between items-start">
      <div>
        <p className="text-gray-600 text-sm">{title}</p>
        <p className="text-2xl font-bold text-gray-800 mt-2">{value}</p>
      </div>
      <span className="text-3xl">{icon}</span>
    </div>
  </div>
);
```

---

## 📄 Step 8: Create Page Layouts

Create `src/pages/Contacts.jsx`:
```javascript
import { useState } from 'react';
import { useContacts } from '../hooks/useContacts';
import { Table } from '../components/Common/Table';
import { Button } from '../components/Common/Button';

export const ContactsPage = () => {
  const { data: contactsData, isLoading } = useContacts();
  const [selectedContact, setSelectedContact] = useState(null);
  
  if (isLoading) return <div>Loading contacts...</div>;
  
  const contacts = contactsData?.data || [];
  
  const columns = [
    { key: 'email', label: 'Email' },
    { key: 'first_name', label: 'First Name' },
    { key: 'last_name', label: 'Last Name' },
    { key: 'company', label: 'Company' },
    { key: 'status', label: 'Status' },
  ];
  
  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Contacts</h1>
        <Button variant="primary">+ Add Contact</Button>
      </div>
      
      <div className="bg-white rounded-lg shadow p-4">
        <Table 
          columns={columns} 
          data={contacts}
          onRowClick={setSelectedContact}
        />
      </div>
    </div>
  );
};
```

Create `src/pages/Campaigns.jsx`:
```javascript
import { useState } from 'react';
import { useCampaigns } from '../hooks/useCampaigns';
import { Table } from '../components/Common/Table';
import { Button } from '../components/Common/Button';

export const CampaignsPage = () => {
  const { data: campaignsData, isLoading } = useCampaigns();
  
  if (isLoading) return <div>Loading campaigns...</div>;
  
  const campaigns = campaignsData?.data || [];
  
  const columns = [
    { key: 'name', label: 'Campaign Name' },
    { key: 'status', label: 'Status' },
    { key: 'recipients', label: 'Recipients' },
    { key: 'open_rate', label: 'Open Rate' },
    { key: 'created_at', label: 'Created' },
  ];
  
  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Email Campaigns</h1>
        <Button variant="primary">+ Create Campaign</Button>
      </div>
      
      <div className="bg-white rounded-lg shadow p-4">
        <Table columns={columns} data={campaigns} />
      </div>
    </div>
  );
};
```

---

## 🛠️ Step 9: Setup Backend API (Node.js/Express)

Create `backend/server.js`:
```javascript
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { sequelize } from './config/database.js';

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/contacts', require('./routes/contacts'));
app.use('/api/campaigns', require('./routes/campaigns'));
app.use('/api/templates', require('./routes/templates'));
app.use('/api/workflows', require('./routes/workflows'));
app.use('/api/analytics', require('./routes/analytics'));

// Error handling
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
});

// Start server
const PORT = process.env.PORT || 5000;
sequelize.sync().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
});
```

---

## 🚀 Step 10: Environment Variables

Create `.env`:
```
REACT_APP_API_URL=http://localhost:5000/api

# Backend
DATABASE_URL=postgresql://user:password@localhost:5432/email_marketing_db
JWT_SECRET=your_jwt_secret_key_here
SENDGRID_API_KEY=your_sendgrid_key
TWILIO_ACCOUNT_SID=your_twilio_sid
TWILIO_AUTH_TOKEN=your_twilio_token
STRIPE_SECRET_KEY=your_stripe_key
NODE_ENV=development
```

---

## 🎯 Development Workflow

```bash
# Terminal 1: Frontend
cd c:\Users\Vaishnavi\OneDrive\Desktop\my-email-app
npm run dev

# Terminal 2: Backend
cd backend
npm run dev
```

---

## 📊 Your Development Checklist

- [ ] Setup Tailwind CSS
- [ ] Install all dependencies
- [ ] Create folder structure
- [ ] Setup Zustand stores
- [ ] Create API service layer
- [ ] Build custom hooks
- [ ] Create reusable components
- [ ] Build page components
- [ ] Setup backend project
- [ ] Create database schema
- [ ] Build API endpoints
- [ ] Add authentication
- [ ] Test CRUD operations
- [ ] Setup email service (SendGrid)
- [ ] Implement analytics
- [ ] Add deployment configuration

---

## 🎓 Recommended Learning Order

1. **Week 1**: Frontend structure, components, styling
2. **Week 2**: Backend setup, database, authentication
3. **Week 3**: Contact management API & UI
4. **Week 4**: Campaign creation & management
5. **Week 5**: Email sending integration
6. **Week 6**: Analytics & tracking
7. **Week 7-8**: Workflows & automation
8. **Week 9-10**: Testing & optimization
9. **Week 11-12**: Deployment & launch

---

## 📞 Quick Reference Commands

```bash
# Install new package
npm install package-name

# Run frontend dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Format code
npm run format

# Lint code
npm run lint
```

---

**Start with Step 1-6, then build your components. You're ready to go! 🚀**
