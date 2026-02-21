import fs from 'fs';
import path from 'path';

const DATA_DIR = path.join(__dirname, '..', '..', 'data');

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR);
}

export const getFilePath = (collection: string) => path.join(DATA_DIR, `${collection}.json`);

export const readData = <T>(collection: string): T[] => {
    const filePath = getFilePath(collection);
    if (!fs.existsSync(filePath)) {
        fs.writeFileSync(filePath, JSON.stringify([]));
        return [];
    }
    const data = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(data);
};

export const writeData = <T>(collection: string, data: T[]): void => {
    const filePath = getFilePath(collection);
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
};

export const generateId = () => {
    return Math.random().toString(36).substring(2, 9) + Date.now().toString(36);
};
