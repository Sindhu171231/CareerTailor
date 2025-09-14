import type { Express } from "express";
import { createServer, type Server } from "http";
import multer from "multer";
import FormData from "form-data";
import { z } from "zod";

// Configure multer for file uploads
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB limit
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype === 'application/pdf' || 
        file.mimetype === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
      cb(null, true);
    } else {
      cb(new Error('Only PDF and DOCX files are allowed'));
    }
  }
});

// Validation schemas
const optimizeResumeSchema = z.object({
  email: z.string().email(),
  jobUrl: z.string().url().optional(),
  jobDescription: z.string().optional(),
}).refine(data => data.jobUrl || data.jobDescription, {
  message: "Either jobUrl or jobDescription must be provided"
});

const editResumeSchema = z.object({
  email: z.string().email(),
  prompt: z.string().min(1),
});

export async function registerRoutes(app: Express): Promise<Server> {
  // Resume optimization endpoint
  app.post('/api/optimize-resume', upload.single('resume'), async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ error: 'Resume file is required' });
      }

      // Validate request body
      const validation = optimizeResumeSchema.safeParse(req.body);
      if (!validation.success) {
        return res.status(400).json({ error: validation.error.issues });
      }

      const { email, jobUrl, jobDescription } = validation.data;

      // Prepare form data for microservice
      const formData = new FormData();
      formData.append('resume', req.file.buffer, {
        filename: req.file.originalname,
        contentType: req.file.mimetype,
      });
      formData.append('email', email);
      
      if (jobUrl) {
        formData.append('jobUrl', jobUrl);
      }
      if (jobDescription) {
        formData.append('jobDescription', jobDescription);
      }

      // Call the resume optimization microservice
      const response = await fetch('https://y22cs13.app.n8n.cloud/webhook/0383f4f4-7392-4367-87d2-4638f6481ee9', {
        method: 'POST',
        body: formData as any,
        headers: formData.getHeaders(),
      });

      if (!response.ok) {
        throw new Error(`Microservice error: ${response.status} ${response.statusText}`);
      }

      const result = await response.json();
      res.json(result);
    } catch (error) {
      console.error('Resume optimization error:', error);
      res.status(500).json({ 
        error: 'Failed to optimize resume', 
        details: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  });

  // Resume editing endpoint
  app.post('/api/edit-resume', async (req, res) => {
    try {
      // Validate request body
      const validation = editResumeSchema.safeParse(req.body);
      if (!validation.success) {
        return res.status(400).json({ error: validation.error.issues });
      }

      const { email, prompt } = validation.data;

      // Call the resume editing microservice
      const response = await fetch('https://y22cs13.app.n8n.cloud/webhook/3668ff9f-5535-4790-af42-6fa99209a8e2', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email,
          prompt,
        }),
      });

      if (!response.ok) {
        throw new Error(`Microservice error: ${response.status} ${response.statusText}`);
      }

      const result = await response.json();
      res.json(result);
    } catch (error) {
      console.error('Resume editing error:', error);
      res.status(500).json({ 
        error: 'Failed to edit resume', 
        details: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
