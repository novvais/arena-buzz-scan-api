import fs from "fs";
import path from "path";

export interface SurveyResponse {
  id: string;
  createdAt: string;
  updatedAt: string;
  name: string;
  email: string;
  phone: string;
  category: string;
  question: string;
  answer: string;
}

const DATA_FILE = path.join(process.cwd(), "data", "survey-responses.json");

// Ensure data directory exists
const ensureDataDir = () => {
  const dataDir = path.dirname(DATA_FILE);
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }
};

// Read data from file
const readData = (): SurveyResponse[] => {
  try {
    ensureDataDir();
    if (!fs.existsSync(DATA_FILE)) {
      return [];
    }
    const data = fs.readFileSync(DATA_FILE, "utf8");
    return JSON.parse(data);
  } catch (error) {
    console.error("Error reading data:", error);
    return [];
  }
};

// Write data to file
const writeData = (data: SurveyResponse[]): void => {
  try {
    ensureDataDir();
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
    console.log("Data written to file:", DATA_FILE);
  } catch (error) {
    console.error("Error writing data:", error);
    throw error;
  }
};

// Generate unique ID
const generateId = (): string => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

// Database operations
export const db = {
  // Create a new survey response
  create: (
    data: Omit<SurveyResponse, "id" | "createdAt" | "updatedAt">
  ): SurveyResponse => {
    console.log("Creating survey response:", data);
    const responses = readData();
    const newResponse: SurveyResponse = {
      id: generateId(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      ...data,
    };
    responses.push(newResponse);
    console.log("Saving responses:", responses.length);
    writeData(responses);
    return newResponse;
  },

  // Get all responses
  findMany: (options?: {
    skip?: number;
    take?: number;
    orderBy?: string;
  }): SurveyResponse[] => {
    let responses = readData();

    if (options?.orderBy) {
      responses = responses.sort((a, b) => {
        const field = options.orderBy as keyof SurveyResponse;
        if (field === "createdAt") {
          return (
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
          );
        }
        return 0;
      });
    }

    if (options?.skip) {
      responses = responses.slice(options.skip);
    }

    if (options?.take) {
      responses = responses.slice(0, options.take);
    }

    return responses;
  },

  // Count responses
  count: (): number => {
    return readData().length;
  },

  // Get responses by category
  groupBy: (
    by: string
  ): Array<{ [key: string]: any; _count: { [key: string]: number } }> => {
    const responses = readData();
    const groups: { [key: string]: number } = {};

    responses.forEach((response) => {
      const key = (response as any)[by];
      groups[key] = (groups[key] || 0) + 1;
    });

    return Object.entries(groups).map(([key, count]) => ({
      [by]: key,
      _count: { [by]: count },
    }));
  },

  // Get responses from last 24 hours
  countRecent: (): number => {
    const responses = readData();
    const yesterday = new Date(Date.now() - 24 * 60 * 60 * 1000);

    return responses.filter(
      (response) => new Date(response.createdAt) >= yesterday
    ).length;
  },
};
