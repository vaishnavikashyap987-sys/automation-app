# Feature Implementation Guide - Brevo-like Platform

## 📧 Core Feature Implementations

---

## 1️⃣ EMAIL CAMPAIGN MANAGEMENT

### Feature Components:
- Campaign builder
- Template designer
- Recipient selection
- Schedule & send
- A/B testing
- Analytics tracking

### Implementation Steps:

#### 1.1 Campaign Builder Component
```javascript
// src/components/Campaigns/CampaignBuilder.jsx
import { useState } from 'react';
import { Button } from '../Common/Button';

export const CampaignBuilder = () => {
  const [campaign, setCampaign] = useState({
    name: '',
    subject: '',
    template_id: null,
    recipients_list_id: null,
    scheduled_at: null,
  });
  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setCampaign(prev => ({ ...prev, [name]: value }));
  };
  
  const handleSave = async () => {
    try {
      // Save campaign to backend
      await campaignService.createCampaign(campaign);
      // Show success message
    } catch (error) {
      console.error('Failed to save campaign:', error);
    }
  };
  
  return (
    <div className="max-w-4xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-6">Create Campaign</h2>
      
      <div className="grid grid-cols-1 gap-4 mb-6">
        <input
          type="text"
          name="name"
          placeholder="Campaign Name"
          value={campaign.name}
          onChange={handleChange}
          className="border rounded p-2"
        />
        
        <input
          type="text"
          name="subject"
          placeholder="Email Subject Line"
          value={campaign.subject}
          onChange={handleChange}
          className="border rounded p-2"
        />
        
        <select
          name="template_id"
          value={campaign.template_id}
          onChange={handleChange}
          className="border rounded p-2"
        >
          <option value="">Select Template</option>
          {/* Template options */}
        </select>
        
        <select
          name="recipients_list_id"
          value={campaign.recipients_list_id}
          onChange={handleChange}
          className="border rounded p-2"
        >
          <option value="">Select Contact List</option>
          {/* List options */}
        </select>
        
        <input
          type="datetime-local"
          name="scheduled_at"
          value={campaign.scheduled_at}
          onChange={handleChange}
          className="border rounded p-2"
        />
      </div>
      
      <div className="flex gap-2">
        <Button variant="primary" onClick={handleSave}>Save Campaign</Button>
        <Button variant="secondary">Preview</Button>
      </div>
    </div>
  );
};
```

#### 1.2 Backend Endpoint - Create Campaign
```javascript
// backend/routes/campaigns.js
import express from 'express';
import { Campaign, ContactList, Contact } from '../models';
import { auth } from '../middleware/auth';

const router = express.Router();

router.post('/', auth, async (req, res) => {
  try {
    const { name, subject, template_id, recipients_list_id, scheduled_at } = req.body;
    
    // Validate recipients list exists
    const list = await ContactList.findByPk(recipients_list_id);
    if (!list) {
      return res.status(404).json({ error: 'Contact list not found' });
    }
    
    // Create campaign
    const campaign = await Campaign.create({
      account_id: req.user.account_id,
      name,
      subject,
      template_id,
      recipients_list_id,
      scheduled_at,
      status: 'draft',
    });
    
    res.status(201).json(campaign);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Send campaign
router.post('/:id/send', auth, async (req, res) => {
  try {
    const { id } = req.params;
    const campaign = await Campaign.findByPk(id);
    
    if (!campaign) {
      return res.status(404).json({ error: 'Campaign not found' });
    }
    
    // Get all contacts in the list
    const contacts = await campaign.getContacts();
    
    // Queue email sending job
    await emailQueue.add('sendCampaignEmails', {
      campaignId: id,
      contacts: contacts.map(c => c.email),
    });
    
    // Update campaign status
    campaign.status = 'sent';
    campaign.sent_at = new Date();
    await campaign.save();
    
    res.json({ message: 'Campaign sent', campaign });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
```

#### 1.3 Email Sending Service
```javascript
// backend/services/emailService.js
import nodemailer from 'nodemailer';
import sgMail from '@sendgrid/mail';

// Using SendGrid
sgMail.setApiKey(process.env.SENDGRID_API_KEY);

export const sendCampaignEmail = async (to, campaign, contact) => {
  try {
    const msg = {
      to,
      from: campaign.from_email,
      subject: campaign.subject,
      html: campaign.html_content,
      trackingSettings: {
        clickTracking: { enable: true },
        openTracking: { enable: true },
      },
      customArgs: {
        campaign_id: campaign.id,
        contact_id: contact.id,
      },
    };
    
    const response = await sgMail.send(msg);
    return response;
  } catch (error) {
    console.error('Email send error:', error);
    throw error;
  }
};

// Email queue processor
export const processEmailQueue = async (job) => {
  const { campaignId, contacts } = job.data;
  const campaign = await Campaign.findByPk(campaignId);
  
  for (const contact of contacts) {
    try {
      await sendCampaignEmail(contact.email, campaign, contact);
      
      // Log activity
      await Activity.create({
        account_id: campaign.account_id,
        contact_id: contact.id,
        campaign_id: campaignId,
        activity_type: 'email_sent',
      });
    } catch (error) {
      console.error(`Failed to send email to ${contact.email}:`, error);
    }
  }
};
```

---

## 2️⃣ CONTACT MANAGEMENT

### Feature Components:
- Contact list view
- Contact import (CSV)
- Contact details
- Segmentation
- Tags & custom fields
- Do-not-contact management

### Implementation Steps:

#### 2.1 Contact Import
```javascript
// src/components/Contacts/ContactImport.jsx
import { useState } from 'react';
import { useImportContacts } from '../../hooks/useContacts';
import { Button } from '../Common/Button';

export const ContactImport = ({ onSuccess }) => {
  const [file, setFile] = useState(null);
  const importMutation = useImportContacts();
  
  const handleFileSelect = (e) => {
    setFile(e.target.files[0]);
  };
  
  const handleImport = async () => {
    if (!file) return;
    
    try {
      const result = await importMutation.mutateAsync(file);
      alert(`Successfully imported ${result.data.count} contacts`);
      onSuccess?.();
    } catch (error) {
      alert('Import failed: ' + error.message);
    }
  };
  
  return (
    <div className="p-6 bg-white rounded-lg shadow">
      <h2 className="text-xl font-bold mb-4">Import Contacts</h2>
      
      <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
        <input
          type="file"
          accept=".csv,.xlsx"
          onChange={handleFileSelect}
          className="hidden"
          id="file-input"
        />
        <label
          htmlFor="file-input"
          className="cursor-pointer text-blue-600 hover:text-blue-800"
        >
          Click to select file or drag and drop
        </label>
        {file && <p className="mt-2 text-sm text-gray-600">{file.name}</p>}
      </div>
      
      <div className="mt-4">
        <Button
          variant="primary"
          onClick={handleImport}
          disabled={!file}
        >
          Import Contacts
        </Button>
      </div>
    </div>
  );
};
```

#### 2.2 Backend CSV Import Endpoint
```javascript
// backend/routes/contacts.js
import multer from 'multer';
import csv from 'csv-parser';
import fs from 'fs';

const upload = multer({ dest: 'uploads/' });

router.post('/import', auth, upload.single('file'), async (req, res) => {
  try {
    const contacts = [];
    const duplicates = [];
    
    fs.createReadStream(req.file.path)
      .pipe(csv())
      .on('data', async (row) => {
        // Validate email
        if (!row.email || !row.email.includes('@')) {
          return;
        }
        
        // Check for duplicates
        const exists = await Contact.findOne({
          where: {
            account_id: req.user.account_id,
            email: row.email,
          },
        });
        
        if (exists) {
          duplicates.push(row.email);
          return;
        }
        
        // Create contact
        const contact = await Contact.create({
          account_id: req.user.account_id,
          email: row.email,
          first_name: row.first_name,
          last_name: row.last_name,
          company: row.company,
          phone: row.phone,
          status: 'subscribed',
        });
        
        contacts.push(contact);
      })
      .on('end', () => {
        fs.unlinkSync(req.file.path);
        res.json({
          success: true,
          count: contacts.length,
          duplicates: duplicates.length,
        });
      });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
```

#### 2.3 Contact Segmentation
```javascript
// src/components/Contacts/ContactSegmentation.jsx
import { useState } from 'react';

export const ContactSegmentation = () => {
  const [segment, setSegment] = useState({
    name: '',
    conditions: [
      { field: 'status', operator: 'equals', value: 'subscribed' }
    ],
  });
  
  const addCondition = () => {
    setSegment(prev => ({
      ...prev,
      conditions: [...prev.conditions, { field: '', operator: '', value: '' }]
    }));
  };
  
  return (
    <div className="p-6 bg-white rounded-lg shadow">
      <h2 className="text-xl font-bold mb-4">Create Segment</h2>
      
      <input
        type="text"
        placeholder="Segment Name"
        value={segment.name}
        onChange={(e) => setSegment(prev => ({ ...prev, name: e.target.value }))}
        className="w-full border rounded p-2 mb-4"
      />
      
      <div className="space-y-3">
        {segment.conditions.map((condition, idx) => (
          <div key={idx} className="flex gap-2">
            <select className="border rounded p-2">
              <option>Email</option>
              <option>Status</option>
              <option>Tags</option>
              <option>Company</option>
            </select>
            
            <select className="border rounded p-2">
              <option>Equals</option>
              <option>Contains</option>
              <option>Starts With</option>
            </select>
            
            <input
              type="text"
              placeholder="Value"
              className="border rounded p-2 flex-1"
            />
          </div>
        ))}
      </div>
      
      <button
        onClick={addCondition}
        className="mt-3 text-blue-600 hover:text-blue-800"
      >
        + Add Condition
      </button>
    </div>
  );
};
```

---

## 3️⃣ EMAIL TEMPLATES

### Feature Components:
- Template library
- WYSIWYG editor
- Pre-built templates
- Template variables
- Mobile preview

### Implementation Steps:

#### 3.1 Template Builder (Using MJML)
```javascript
// src/components/Templates/TemplateBuilder.jsx
import { useState } from 'react';
import { Button } from '../Common/Button';

export const TemplateBuilder = () => {
  const [template, setTemplate] = useState({
    name: '',
    html: '',
    variables: [],
  });
  
  const [preview, setPreview] = useState('');
  
  const generatePreview = (html) => {
    // Generate preview by replacing variables with placeholders
    let previewHtml = html;
    template.variables.forEach(v => {
      previewHtml = previewHtml.replace(`{{${v}}}`, `[${v}]`);
    });
    setPreview(previewHtml);
  };
  
  return (
    <div className="grid grid-cols-2 gap-4">
      {/* Editor */}
      <div>
        <h3 className="font-bold mb-2">Template HTML</h3>
        <textarea
          value={template.html}
          onChange={(e) => {
            setTemplate(prev => ({ ...prev, html: e.target.value }));
            generatePreview(e.target.value);
          }}
          className="w-full h-96 border rounded p-2 font-mono text-sm"
        />
      </div>
      
      {/* Preview */}
      <div>
        <h3 className="font-bold mb-2">Preview</h3>
        <div
          className="border rounded p-4 h-96 bg-white overflow-auto"
          dangerouslySetInnerHTML={{ __html: preview }}
        />
      </div>
    </div>
  );
};
```

#### 3.2 Backend Template Storage
```javascript
// backend/models/EmailTemplate.js
import { DataTypes } from 'sequelize';

export const EmailTemplate = sequelize.define('EmailTemplate', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  account_id: {
    type: DataTypes.INTEGER,
    references: { model: 'accounts', key: 'id' },
  },
  name: DataTypes.STRING,
  subject: DataTypes.STRING,
  html_content: DataTypes.TEXT,
  variables: {
    type: DataTypes.JSON,
    defaultValue: [],
  },
  thumbnail_url: DataTypes.STRING,
  created_at: DataTypes.DATE,
  updated_at: DataTypes.DATE,
});
```

---

## 4️⃣ AUTOMATION WORKFLOWS

### Feature Components:
- Workflow builder (visual)
- Trigger selection
- Action definitions
- Conditional logic
- Workflow analytics

### Implementation Steps:

#### 4.1 Workflow Builder Component
```javascript
// src/components/Workflows/WorkflowBuilder.jsx
import { useState } from 'react';
import { Button } from '../Common/Button';

export const WorkflowBuilder = () => {
  const [workflow, setWorkflow] = useState({
    name: '',
    trigger: null,
    steps: [],
  });
  
  const triggers = [
    { id: 'signup', label: 'On Signup' },
    { id: 'purchase', label: 'On Purchase' },
    { id: 'birthday', label: 'On Birthday' },
    { id: 'tag_added', label: 'Tag Added' },
    { id: 'form_submit', label: 'Form Submitted' },
  ];
  
  const actions = [
    { id: 'send_email', label: 'Send Email' },
    { id: 'add_tag', label: 'Add Tag' },
    { id: 'send_sms', label: 'Send SMS' },
    { id: 'wait', label: 'Wait' },
    { id: 'condition', label: 'Condition' },
  ];
  
  const addStep = () => {
    setWorkflow(prev => ({
      ...prev,
      steps: [...prev.steps, { type: null, data: {} }]
    }));
  };
  
  return (
    <div className="max-w-4xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-6">Build Workflow</h2>
      
      {/* Name Input */}
      <input
        type="text"
        placeholder="Workflow Name"
        value={workflow.name}
        onChange={(e) => setWorkflow(prev => ({ ...prev, name: e.target.value }))}
        className="w-full border rounded p-2 mb-6"
      />
      
      {/* Trigger Selection */}
      <div className="mb-6">
        <h3 className="font-bold mb-2">Select Trigger</h3>
        <div className="flex gap-2">
          {triggers.map(trigger => (
            <button
              key={trigger.id}
              onClick={() => setWorkflow(prev => ({ ...prev, trigger: trigger.id }))}
              className={`px-4 py-2 rounded border ${
                workflow.trigger === trigger.id
                  ? 'bg-blue-600 text-white border-blue-600'
                  : 'border-gray-300'
              }`}
            >
              {trigger.label}
            </button>
          ))}
        </div>
      </div>
      
      {/* Steps */}
      <div className="mb-6">
        <h3 className="font-bold mb-2">Workflow Steps</h3>
        <div className="space-y-3">
          {workflow.steps.map((step, idx) => (
            <div key={idx} className="border rounded p-4 bg-gray-50">
              <select
                value={step.type}
                onChange={(e) => {
                  const newSteps = [...workflow.steps];
                  newSteps[idx].type = e.target.value;
                  setWorkflow(prev => ({ ...prev, steps: newSteps }));
                }}
                className="border rounded p-2"
              >
                <option value="">Select Action</option>
                {actions.map(action => (
                  <option key={action.id} value={action.id}>
                    {action.label}
                  </option>
                ))}
              </select>
            </div>
          ))}
        </div>
        
        <Button onClick={addStep} variant="secondary" className="mt-3">
          + Add Step
        </Button>
      </div>
      
      <Button variant="primary">Save Workflow</Button>
    </div>
  );
};
```

#### 4.2 Workflow Execution Engine
```javascript
// backend/services/workflowService.js
export const executeWorkflow = async (workflowId, contactId, triggerData) => {
  const workflow = await Workflow.findByPk(workflowId);
  const contact = await Contact.findByPk(contactId);
  
  for (const step of workflow.workflow_steps) {
    try {
      switch (step.action_type) {
        case 'send_email':
          await sendEmailAction(contact, step.action_data);
          break;
        case 'add_tag':
          await contact.addTag(step.action_data.tag);
          break;
        case 'send_sms':
          await sendSmsAction(contact, step.action_data);
          break;
        case 'wait':
          await waitAction(step.action_data.delay);
          break;
        case 'condition':
          const shouldContinue = await checkCondition(contact, step.action_data);
          if (!shouldContinue) return;
          break;
      }
      
      // Log execution
      await WorkflowExecution.create({
        workflow_id: workflowId,
        contact_id: contactId,
        step_id: step.id,
        status: 'completed',
        executed_at: new Date(),
      });
    } catch (error) {
      console.error(`Workflow step failed:`, error);
    }
  }
};
```

---

## 5️⃣ ANALYTICS & REPORTING

### Feature Components:
- Real-time dashboard
- Campaign analytics
- Contact analytics
- Custom reports
- Export functionality

### Implementation Steps:

#### 5.1 Analytics Dashboard
```javascript
// src/components/Reports/ReportDashboard.jsx
import { useQuery } from 'react-query';
import api from '../../services/api';
import {
  LineChart, BarChart, PieChart,
  Line, Bar, Pie, XAxis, YAxis,
  CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';

export const ReportDashboard = () => {
  const { data: analyticsData } = useQuery('analytics', () =>
    api.get('/analytics/overview')
  );
  
  if (!analyticsData) return <div>Loading...</div>;
  
  const stats = analyticsData.data;
  
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Analytics Dashboard</h1>
      
      {/* KPI Cards */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <KPICard
          title="Total Emails Sent"
          value={stats.total_emails}
          change="+12%"
        />
        <KPICard
          title="Average Open Rate"
          value={`${stats.avg_open_rate}%`}
          change="+2.5%"
        />
        <KPICard
          title="Average Click Rate"
          value={`${stats.avg_click_rate}%`}
          change="-1%"
        />
        <KPICard
          title="Unsubscribe Rate"
          value={`${stats.unsubscribe_rate}%`}
          change="-0.5%"
        />
      </div>
      
      {/* Charts */}
      <div className="grid grid-cols-2 gap-4">
        {/* Line Chart - Open Trends */}
        <div className="bg-white p-4 rounded-lg shadow">
          <h2 className="font-bold mb-4">Open Rate Trends</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={stats.open_trends}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="open_rate" stroke="#8884d8" />
            </LineChart>
          </ResponsiveContainer>
        </div>
        
        {/* Bar Chart - Campaign Performance */}
        <div className="bg-white p-4 rounded-lg shadow">
          <h2 className="font-bold mb-4">Campaign Performance</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={stats.campaign_performance}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="sent" fill="#8884d8" />
              <Bar dataKey="opened" fill="#82ca9d" />
              <Bar dataKey="clicked" fill="#ffc658" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

const KPICard = ({ title, value, change }) => (
  <div className="bg-white p-4 rounded-lg shadow">
    <p className="text-gray-600 text-sm">{title}</p>
    <p className="text-2xl font-bold mt-2">{value}</p>
    <p className="text-sm text-green-600 mt-2">{change}</p>
  </div>
);
```

#### 5.2 Analytics Backend Calculation
```javascript
// backend/routes/analytics.js
router.get('/overview', auth, async (req, res) => {
  try {
    const accountId = req.user.account_id;
    
    // Get total emails sent
    const totalEmails = await CampaignRecipient.count({
      where: { status: 'sent' },
    });
    
    // Get open rate
    const openedEmails = await CampaignRecipient.count({
      where: { opened_at: { [Op.ne]: null } },
    });
    const openRate = totalEmails > 0 ? (openedEmails / totalEmails * 100).toFixed(2) : 0;
    
    // Get click rate
    const clickedEmails = await CampaignRecipient.count({
      where: { clicked_at: { [Op.ne]: null } },
    });
    const clickRate = totalEmails > 0 ? (clickedEmails / totalEmails * 100).toFixed(2) : 0;
    
    // Get trends
    const openTrends = await CampaignRecipient.findAll({
      attributes: [
        [sequelize.fn('DATE', sequelize.col('opened_at')), 'date'],
        [sequelize.fn('COUNT', sequelize.col('id')), 'count'],
      ],
      where: { opened_at: { [Op.ne]: null } },
      group: [sequelize.fn('DATE', sequelize.col('opened_at'))],
      order: [[sequelize.fn('DATE', sequelize.col('opened_at')), 'ASC']],
    });
    
    res.json({
      total_emails: totalEmails,
      avg_open_rate: openRate,
      avg_click_rate: clickRate,
      open_trends: openTrends,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
```

---

## 6️⃣ EMAIL TRACKING

### Feature Components:
- Open tracking (pixel)
- Click tracking
- Bounce handling
- Complaint management
- Unsubscribe tracking

### Implementation Steps:

#### 6.1 Tracking Pixel Implementation
```javascript
// backend/routes/tracking.js
// Route to handle email open tracking

router.get('/pixel/:campaignId/:contactId', async (req, res) => {
  try {
    const { campaignId, contactId } = req.params;
    
    // Record open
    const recipient = await CampaignRecipient.findOne({
      where: { campaign_id: campaignId, contact_id: contactId },
    });
    
    if (recipient && !recipient.opened_at) {
      recipient.opened_at = new Date();
      recipient.status = 'opened';
      await recipient.save();
      
      // Log activity
      await Activity.create({
        contact_id: contactId,
        campaign_id: campaignId,
        activity_type: 'email_opened',
      });
    }
    
    // Return 1x1 pixel
    const pixel = Buffer.from([
      0x47, 0x49, 0x46, 0x38, 0x39, 0x61, 0x01, 0x00, 0x01, 0x00,
      0x80, 0x00, 0x00, 0xff, 0xff, 0xff, 0x00, 0x00, 0x00, 0x2c,
      0x00, 0x00, 0x00, 0x00, 0x01, 0x00, 0x01, 0x00, 0x00, 0x02,
      0x02, 0x4c, 0x01, 0x00, 0x3b,
    ]);
    
    res.setHeader('Content-Type', 'image/gif');
    res.send(pixel);
  } catch (error) {
    console.error('Tracking error:', error);
    res.status(500).send();
  }
});

// Click tracking redirect
router.get('/click/:campaignId/:contactId/:linkId', async (req, res) => {
  try {
    const { campaignId, contactId, linkId } = req.params;
    const { url } = req.query;
    
    // Record click
    const recipient = await CampaignRecipient.findOne({
      where: { campaign_id: campaignId, contact_id: contactId },
    });
    
    if (recipient && !recipient.clicked_at) {
      recipient.clicked_at = new Date();
      recipient.status = 'clicked';
      await recipient.save();
      
      // Log activity
      await Activity.create({
        contact_id: contactId,
        campaign_id: campaignId,
        activity_type: 'email_clicked',
        metadata: { link_id: linkId, url },
      });
    }
    
    // Redirect to original URL
    res.redirect(url);
  } catch (error) {
    console.error('Click tracking error:', error);
    res.status(500).send();
  }
});
```

#### 6.2 Webhook Handler for Bounces
```javascript
// backend/routes/webhooks.js
router.post('/sendgrid-webhook', async (req, res) => {
  try {
    const events = req.body;
    
    events.forEach(async (event) => {
      const { email, event: eventType } = event;
      
      switch (eventType) {
        case 'bounce':
          // Record bounce
          const bounceType = event.bounce_type === 'permanent' ? 'hard' : 'soft';
          await Bounce.create({
            email,
            bounce_type: bounceType,
            reason: event.reason,
          });
          
          // Update contact status
          const contact = await Contact.findOne({ where: { email } });
          if (contact) {
            contact.status = 'bounced';
            await contact.save();
          }
          break;
          
        case 'complaint':
          // Record complaint
          const contact2 = await Contact.findOne({ where: { email } });
          if (contact2) {
            contact2.status = 'complained';
            await contact2.save();
          }
          break;
          
        case 'unsubscribe':
          // Record unsubscribe
          const contact3 = await Contact.findOne({ where: { email } });
          if (contact3) {
            contact3.status = 'unsubscribed';
            await contact3.save();
          }
          break;
      }
    });
    
    res.status(200).send('OK');
  } catch (error) {
    console.error('Webhook error:', error);
    res.status(500).send();
  }
});
```

---

## 7️⃣ SUBSCRIPTION & BILLING

### Feature Components:
- Plan selection
- Payment processing
- Invoice management
- Usage limits
- Upgrade/downgrade

### Implementation Steps:

#### 7.1 Subscription Plans
```javascript
// backend/models/Subscription.js
const SubscriptionPlan = sequelize.define('SubscriptionPlan', {
  id: { type: DataTypes.INTEGER, primaryKey: true },
  name: DataTypes.STRING, // free, pro, business, enterprise
  price_monthly: DataTypes.DECIMAL(10, 2),
  contacts_limit: DataTypes.INTEGER,
  emails_per_month: DataTypes.INTEGER,
  features: DataTypes.JSON,
  created_at: DataTypes.DATE,
});

// Subscription instance
const Subscription = sequelize.define('Subscription', {
  id: { type: DataTypes.INTEGER, primaryKey: true },
  account_id: { type: DataTypes.INTEGER, references: { model: 'accounts', key: 'id' } },
  plan_id: { type: DataTypes.INTEGER, references: { model: 'subscription_plans', key: 'id' } },
  status: { type: DataTypes.ENUM('active', 'canceled', 'suspended') },
  billing_cycle: DataTypes.STRING, // monthly, yearly
  current_period_start: DataTypes.DATE,
  current_period_end: DataTypes.DATE,
  stripe_subscription_id: DataTypes.STRING,
  created_at: DataTypes.DATE,
});
```

#### 7.2 Payment Processing with Stripe
```javascript
// backend/services/paymentService.js
import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export const createSubscription = async (accountId, planId, paymentMethodId) => {
  try {
    const account = await Account.findByPk(accountId);
    const plan = await SubscriptionPlan.findByPk(planId);
    
    // Create customer if not exists
    let customerId = account.stripe_customer_id;
    if (!customerId) {
      const customer = await stripe.customers.create({
        email: account.billing_email,
      });
      customerId = customer.id;
      account.stripe_customer_id = customerId;
      await account.save();
    }
    
    // Create subscription
    const subscription = await stripe.subscriptions.create({
      customer: customerId,
      items: [{ price: plan.stripe_price_id }],
      payment_method: paymentMethodId,
      default_payment_method: paymentMethodId,
      expand: ['latest_invoice.payment_intent'],
    });
    
    // Save subscription
    await Subscription.create({
      account_id: accountId,
      plan_id: planId,
      status: 'active',
      stripe_subscription_id: subscription.id,
      current_period_start: new Date(subscription.current_period_start * 1000),
      current_period_end: new Date(subscription.current_period_end * 1000),
    });
    
    return subscription;
  } catch (error) {
    console.error('Subscription creation error:', error);
    throw error;
  }
};
```

---

## 8️⃣ MULTI-CHANNEL MESSAGING (SMS, WhatsApp)

### Feature Components:
- SMS campaigns
- WhatsApp messaging
- Channel preferences
- Message templates
- Delivery tracking

### Implementation Steps:

#### 8.1 SMS Campaign
```javascript
// src/components/Campaigns/SMSCampaign.jsx
import { useState } from 'react';

export const SMSCampaign = () => {
  const [campaign, setCampaign] = useState({
    name: '',
    message: '',
    recipients_list_id: null,
    scheduled_at: null,
  });
  
  return (
    <div className="p-6 bg-white rounded-lg shadow">
      <h2 className="text-2xl font-bold mb-6">Create SMS Campaign</h2>
      
      <div className="space-y-4">
        <input
          type="text"
          placeholder="Campaign Name"
          className="w-full border rounded p-2"
        />
        
        <textarea
          placeholder="SMS Message (160 characters)"
          maxLength="160"
          className="w-full border rounded p-2 h-20"
          onChange={(e) => setCampaign(prev => ({
            ...prev,
            message: e.target.value,
          }))}
        />
        
        <div className="bg-gray-50 p-3 rounded">
          <p className="text-sm text-gray-600">
            Characters: {campaign.message.length}/160
          </p>
        </div>
        
        <select className="w-full border rounded p-2">
          <option>Select Contact List</option>
        </select>
      </div>
    </div>
  );
};
```

#### 8.2 SMS Sending with Twilio
```javascript
// backend/services/smsService.js
import twilio from 'twilio';

const client = twilio(
  process.env.TWILIO_ACCOUNT_SID,
  process.env.TWILIO_AUTH_TOKEN
);

export const sendSMS = async (phoneNumber, message) => {
  try {
    const response = await client.messages.create({
      body: message,
      from: process.env.TWILIO_PHONE_NUMBER,
      to: phoneNumber,
    });
    
    return response;
  } catch (error) {
    console.error('SMS send error:', error);
    throw error;
  }
};

export const sendSMSCampaign = async (campaignId) => {
  const campaign = await SMSCampaign.findByPk(campaignId);
  const recipients = await campaign.getRecipients();
  
  for (const recipient of recipients) {
    try {
      const response = await sendSMS(recipient.phone, campaign.message);
      
      await SMSRecipient.create({
        campaign_id: campaignId,
        contact_id: recipient.id,
        phone: recipient.phone,
        status: 'sent',
        twilio_message_id: response.sid,
        sent_at: new Date(),
      });
    } catch (error) {
      console.error(`Failed to send SMS to ${recipient.phone}:`, error);
    }
  }
};
```

---

## 🚀 Implementation Priority

**Phase 1 (Weeks 1-2): MVP**
- Contact Management
- Campaign Creation & Sending
- Basic Analytics

**Phase 2 (Weeks 3-4): Enhancement**
- Email Templates
- Automation Workflows
- A/B Testing

**Phase 3 (Weeks 5-6): Scale**
- SMS/Multi-channel
- Advanced Analytics
- Integrations

**Phase 4 (Weeks 7+): Enterprise**
- Team Collaboration
- Advanced Segmentation
- Custom Workflows
- White-labeling

---

Good luck with your implementation! Start with the MVP features and gradually build towards the full platform. 🚀
