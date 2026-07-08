import { Router, Request, Response } from 'express';
import { readdirSync, statSync, existsSync } from 'fs';
import { join, extname, basename } from 'path';

const router = Router();

const RESOURCES_DIR = process.env.RESOURCES_DIR || join(process.cwd(), 'resources');

const CATEGORIES: Record<string, string> = {
  reports: 'Reports and Reference Documents',
  strategies: 'National Strategies and Action Plans',
  multimedia: 'Multimedia Resources & Presentations',
  geospatial: 'Maps and Geospatial Resources',
};

interface ResourceFile {
  name: string;
  filename: string;
  ext: string;
  size: number;
  sizeFormatted: string;
}

interface CategoryGroup {
  key: string;
  label: string;
  files: ResourceFile[];
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return bytes + ' B';
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
  return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
}

// GET /api/resources — list all resources grouped by category
router.get('/', (_req: Request, res: Response) => {
  try {
    const groups: CategoryGroup[] = [];

    for (const [key, label] of Object.entries(CATEGORIES)) {
      const dirPath = join(RESOURCES_DIR, key);

      if (!existsSync(dirPath)) {
        groups.push({ key, label, files: [] });
        continue;
      }

      let entries: string[];
      try {
        entries = readdirSync(dirPath).filter(
          (f) => !f.startsWith('.') && statSync(join(dirPath, f)).isFile()
        );
      } catch {
        entries = [];
      }

      const files: ResourceFile[] = entries.map((filename) => {
        const filePath = join(dirPath, filename);
        const stats = statSync(filePath);
        const ext = extname(filename).replace('.', '').toLowerCase();
        const name = basename(filename, extname(filename));

        return {
          name,
          filename,
          ext,
          size: stats.size,
          sizeFormatted: formatFileSize(stats.size),
        };
      });

      groups.push({ key, label, files });
    }

    res.json(groups);
  } catch (error) {
    console.error('Error scanning resources:', error);
    res.status(500).json({ error: 'Failed to scan resources' });
  }
});

// GET /api/resources/download/:category/:filename — download a resource file
router.get('/download/:category/:filename', (req: Request, res: Response) => {
  const category = String(req.params.category);
  const filename = String(req.params.filename);

  // Validate category to prevent path traversal
  if (!CATEGORIES[category]) {
    return res.status(400).json({ error: 'Invalid category' });
  }

  // Sanitize filename — reject anything with path separators or dots
  if (filename.includes('/') || filename.includes('\\') || filename.startsWith('.')) {
    return res.status(400).json({ error: 'Invalid filename' });
  }

  const filePath = join(RESOURCES_DIR, category, filename);

  if (!existsSync(filePath)) {
    return res.status(404).json({ error: 'File not found' });
  }

  res.download(filePath, filename);
});

export default router;