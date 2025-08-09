import { config } from "dotenv";
import { connectDB } from "../lib/db.js";
import User from "../models/user.model.js";

config();

const seedUsers = [
  // Female Users
  {
    email: "emma@example.com",
    fullName: "Emma Thompson",
    password: "1234567",
    profilePic: "https://randomuser.me/api/portraits/women/1.jpg",
  },
  {
    email: "olivia@example.com",
    fullName: "Olivia Miller",
    password: "1234567",
    profilePic: "https://randomuser.me/api/portraits/women/2.jpg",
  },
  {
    email: "sophia@example.com",
    fullName: "Sophia Davis",
    password: "1234567",
    profilePic: "https://randomuser.me/api/portraits/women/3.jpg",
  },
  {
    email: "ava@example.com",
    fullName: "Ava Wilson",
    password: "1234567",
    profilePic: "https://randomuser.me/api/portraits/women/4.jpg",
  },
  {
    email: "isabella@example.com",
    fullName: "Isabella Brown",
    password: "1234567",
    profilePic: "https://randomuser.me/api/portraits/women/5.jpg",
  },
  {
    email: "mia@example.com",
    fullName: "Mia Johnson",
    password: "1234560",
    profilePic: "https://randomuser.me/api/portraits/women/6.jpg",
  },
  {
    email: "charlotte@example.com",
    fullName: "Charlotte Williams",
    password: "1234561",
    profilePic: "https://randomuser.me/api/portraits/women/7.jpg",
  },
  {
    email: "amelia@example.com",
    fullName: "Amelia Garcia",
    password: "1234560",
    profilePic: "https://randomuser.me/api/portraits/women/8.jpg",
  },

  // Male Users
  {
    email: "james@example.com",
    fullName: "James Anderson",
    password: "1234566",
    profilePic: "https://randomuser.me/api/portraits/men/1.jpg",
  },
  {
    email: "sophia@example.com",
    fullName: "Sophia Davis",
    password: "1234560",
    profilePic: "https://randomuser.me/api/portraits/men/2.jpg",
  },
  {
    email: "daniel@example.com",
    fullName: "Daniel Miller",
    password: "1234567",
    profilePic: "https://randomuser.me/api/portraits/men/3.jpg",
  },

];

const seedDatabase = async () => {
  try {
    await connectDB();

    await User.insertMany(seedUsers);
    console.log("Database seeded successfully");
  } catch (error) {
    console.error("Error seeding database:", error);
  }
};

// Call the function
seedDatabase();