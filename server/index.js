import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Project from './models/Project.js';
import Service from './models/Service.js';
import ContactMessage from './models/ContactMessage.js';

dotenv.config();

const app = express();
const port = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

const hasMongoUri = Boolean(process.env.MONGODB_URI);

async function connectDb() {
  if (!hasMongoUri) {
    console.warn('MONGODB_URI not set. Running in in-memory mock mode.');
    return;
  }

  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('MongoDB connected');
  } catch (error) {
    console.error('Mongo connection failed', error.message);
  }
}

const seedProjects = [];
const seedServices = [];

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.get('/api/projects', async (_req, res) => {
  try {
    if (hasMongoUri) {
      const items = await Project.find().sort({ createdAt: -1 });
      return res.json(items);
    }
    return res.json(seedProjects);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch projects' });
  }
});

app.post('/api/projects', async (req, res) => {
  try {
    const payload = req.body;
    if (hasMongoUri) {
      const created = await Project.create(payload);
      return res.status(201).json(created);
    }
    seedProjects.push(payload);
    return res.status(201).json(payload);
  } catch (error) {
    res.status(400).json({ error: 'Unable to create project' });
  }
});

app.get('/api/services', async (_req, res) => {
  try {
    if (hasMongoUri) {
      const items = await Service.find().sort({ createdAt: -1 });
      return res.json(items);
    }
    return res.json(seedServices);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch services' });
  }
});

app.post('/api/services', async (req, res) => {
  try {
    const payload = req.body;
    if (hasMongoUri) {
      const created = await Service.create(payload);
      return res.status(201).json(created);
    }
    seedServices.push(payload);
    return res.status(201).json(payload);
  } catch (error) {
    res.status(400).json({ error: 'Unable to create service' });
  }
});

app.post('/api/contact', async (req, res) => {
  try {
    const payload = req.body;
    if (hasMongoUri) {
      await ContactMessage.create(payload);
    }
    return res.status(201).json({ received: true });
  } catch (error) {
    res.status(400).json({ error: 'Unable to submit message' });
  }
});

app.listen(port, () => {
  console.log(`API ready on http://localhost:${port}`);
  connectDb();
});
