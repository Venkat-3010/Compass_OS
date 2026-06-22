import fs from 'fs';
import path from 'path';

/**
 * Global teardown hook to clean up test SQLite files after all tests finish.
 */
export default async function globalTeardown(): Promise<void> {
  const dirsToClean = [
    path.resolve(__dirname, '..'),
    process.cwd(),
  ];
  
  const uniqueDirs = Array.from(new Set(dirsToClean));

  for (const dir of uniqueDirs) {
    try {
      if (!fs.existsSync(dir)) continue;
      const files = fs.readdirSync(dir);
      for (const file of files) {
        if (file.startsWith('database.test.') && (file.endsWith('.sqlite') || file.includes('.sqlite-'))) {
          const filePath = path.join(dir, file);
          try {
            if (fs.existsSync(filePath)) {
              fs.unlinkSync(filePath);
              console.log(`Successfully deleted test database resource: ${file}`);
            }
          } catch (err) {
            console.error(`Failed to delete test database file ${file}:`, err);
          }
        }
      }
    } catch (error) {
      console.error(`Error during global teardown directory read for ${dir}:`, error);
    }
  }
}
