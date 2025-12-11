import { 
  type User, 
  type InsertUser, 
  type ContactMessage, 
  type InsertContactMessage,
  type Product 
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  getProducts(): Promise<Product[]>;
  getProductById(id: string): Promise<Product | undefined>;
  createContactMessage(message: InsertContactMessage): Promise<ContactMessage>;
  getContactMessages(): Promise<ContactMessage[]>;
}

const products: Product[] = [
  {
    id: "mavic-3-pro",
    name: "DJI Mavic 3 Pro",
    description: "Peşəkar çəkilişlər üçün ən güclü seçim.",
    tagline: "Hasselblad kamera ilə",
    specs: {
      camera: "4/3 CMOS Hasselblad",
      flightTime: "46 dəqiqə",
      range: "15 km",
      weight: "958g",
    },
    features: ["5.1K Video", "Üç kamera sistemi", "Maneə aşkarlaması"],
    isPro: true,
  },
  {
    id: "mini-4-pro",
    name: "DJI Mini 4 Pro",
    description: "Ultra yüngül, güclü və səyahətlər üçün ideal.",
    tagline: "249g altında",
    specs: {
      camera: "1/1.3\" CMOS",
      flightTime: "34 dəqiqə",
      range: "20 km",
      weight: "249g",
    },
    features: ["4K/60fps HDR", "Omnidirectional sensing", "ActiveTrack 360"],
    isNew: true,
  },
  {
    id: "air-3",
    name: "DJI Air 3",
    description: "İki kameralı sistemlə möhtəşəm təsvir keyfiyyəti.",
    tagline: "Dual kamera gücü",
    specs: {
      camera: "1/1.3\" CMOS x2",
      flightTime: "46 dəqiqə",
      range: "20 km",
      weight: "720g",
    },
    features: ["48MP Foto", "İki tele-kamera", "O3+ Transmissiya"],
  },
];

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private contactMessages: Map<string, ContactMessage>;

  constructor() {
    this.users = new Map();
    this.contactMessages = new Map();
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getProducts(): Promise<Product[]> {
    return products;
  }

  async getProductById(id: string): Promise<Product | undefined> {
    return products.find(p => p.id === id);
  }

  async createContactMessage(insertMessage: InsertContactMessage): Promise<ContactMessage> {
    const id = randomUUID();
    const message: ContactMessage = { 
      ...insertMessage, 
      id,
      createdAt: new Date(),
    };
    this.contactMessages.set(id, message);
    return message;
  }

  async getContactMessages(): Promise<ContactMessage[]> {
    return Array.from(this.contactMessages.values()).sort(
      (a, b) => (b.createdAt?.getTime() || 0) - (a.createdAt?.getTime() || 0)
    );
  }
}

export const storage = new MemStorage();
