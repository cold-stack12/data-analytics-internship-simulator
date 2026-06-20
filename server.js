import express from 'express';
import multer from 'multer';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = 3000;

// Ensure uploads directory exists
const uploadDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir);
}

// Set up storage for uploaded files
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadDir);
  },
  filename: function (req, file, cb) {
    const safeName = file.originalname.replace(/[^a-zA-Z0-9.\-_]/g, '_');
    cb(null, Date.now() + '-' + safeName);
  }
});

const upload = multer({ storage: storage });


// Explicitly serve landing.html to bypass any static file serving limitations
app.get(['/landing.html', '/landing'], (req, res) => {
  const filePath = path.join(__dirname, 'landing.html');
  fs.readFile(filePath, 'utf8', (err, data) => {
    if (err) {
      console.error('Error reading landing.html:', err);
      res.status(500).send('Internal Server Error');
    } else {
      res.send(data);
    }
  });
});

// Serve static files from the current directory
app.use(express.static(__dirname));

// Handle file uploads
app.post('/api/upload', upload.single('file'), (req, res) => {
  if (req.file) {
    console.log(`File uploaded: ${req.file.filename}`);
    res.json({ success: true, filename: req.file.filename, message: 'File uploaded successfully' });
  } else {
    res.status(400).json({ success: false, message: 'No file uploaded' });
  }
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
  console.log(`Uploaded files will be saved to: ${uploadDir}`);
});
