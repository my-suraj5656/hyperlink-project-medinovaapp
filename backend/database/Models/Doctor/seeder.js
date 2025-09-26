// seedDoctors.js
import mongoose from "mongoose";
import dotenv from "dotenv";
import GLOBALS from "../../../config/constants.js";
import Doctor from "./docterschema.js";
import Specialization from "./specialization.js";

dotenv.config();

mongoose
  .connect(GLOBALS.MONGO_URI)
  .then(() => console.log("✅ Connected to MongoDB"))
  .catch((err) => {
    console.error("❌ MongoDB connection error:", err);
    process.exit(1);
  });

async function seed() {
  try {
    // Clear existing data
    await Doctor.deleteMany({});
    await Specialization.deleteMany({});
    console.log("🗑️ Cleared existing data");

    // 1. Seed Specializations
    const specializationDocs = await Specialization.insertMany([
      { name: "Dentist" },
      { name: "Therapist" },
      { name: "Surgeon" },
      { name: "Cardiologist" },
      { name: "Pediatrician" },
      { name: "Dermatologist" },
      { name: "Neurologist" },
      { name: "Orthopedist" },
    ]);
    console.log(`✅ Created ${specializationDocs.length} specializations`);

    // 2. Create a lookup map: name → _id
    const specializationMap = {};
    specializationDocs.forEach((doc) => {
      specializationMap[doc.name] = doc._id;
    });

    // Helper function
    const getSpecId = (name) => specializationMap[name];

    // 3. Seed Doctors
    // ⚠️ WARNING: Your Doctor schema requires `user` and `addresses`
    // For demo, we'll use dummy ObjectIds. In real app, seed MainUser & Address first.
    const dummyUserId = new mongoose.Types.ObjectId(); // Replace with real user ID
    const dummyAddressId = new mongoose.Types.ObjectId(); // Replace with real address ID

    const doctors = [
      {
        user: "68d51ff03246c4c663579a32",
        addresses: dummyAddressId,
        fullname: "Dr. Pawan Sharma",
        email: "pawan.sharma@example.com",
        phone: "+1234567890",
        specialization: getSpecId("Dentist"),
        bio: "Passionate dentist with 10+ years of experience.",
        workingHours: [
          { day: "Monday", startTime: "09:00 AM", endTime: "05:00 PM" },
          { day: "Tuesday", startTime: "09:00 AM", endTime: "05:00 PM" },
          { day: "Wednesday", startTime: "09:00 AM", endTime: "05:00 PM" },
          { day: "Thursday", startTime: "09:00 AM", endTime: "05:00 PM" },
          { day: "Friday", startTime: "09:00 AM", endTime: "05:00 PM" },
          { day: "Saturday", startTime: "09:00 AM", endTime: "01:00 PM" },
        ],
        availableDates: [
          {
            date: new Date("2025-05-04"),
            slots: [
              { time: "10:00 AM" },
              { time: "11:00 AM" },
              { time: "12:00 PM" },
            ],
          },
        ],
      },
      {
        user: "68d520593246c4c663579a3c",
        addresses: dummyAddressId,
        fullname: "Dr. Wanitha Patel",
        email: "wanitha.patel@example.com",
        phone: "+1234567891",
        specialization: getSpecId("Therapist"),
        bio: "Empathetic therapist specializing in anxiety and depression.",
        workingHours: [
          { day: "Monday", startTime: "08:00 AM", endTime: "06:00 PM" },
          { day: "Tuesday", startTime: "08:00 AM", endTime: "06:00 PM" },
          { day: "Wednesday", startTime: "08:00 AM", endTime: "06:00 PM" },
          { day: "Thursday", startTime: "08:00 AM", endTime: "06:00 PM" },
          { day: "Friday", startTime: "08:00 AM", endTime: "06:00 PM" },
          { day: "Sunday", startTime: "09:00 AM", endTime: "03:00 PM" },
        ],
        availableDates: [
          {
            date: new Date("2025-05-04"),
            slots: [
              { time: "09:00 AM" },
              { time: "10:00 AM" },
              { time: "11:00 AM" },
            ],
          },
        ],
      },
      {
        user: "68d520a03246c4c663579a46",
        addresses: dummyAddressId,
        fullname: "Dr. Udara Singh",
        email: "udara.singh@example.com",
        phone: "+1234567892",
        specialization: getSpecId("Surgeon"),
        bio: "Expert surgeon with 18+ years in minimally invasive procedures.",
        workingHours: [
          { day: "Monday", startTime: "07:00 AM", endTime: "07:00 PM" },
          { day: "Tuesday", startTime: "07:00 AM", endTime: "07:00 PM" },
          { day: "Wednesday", startTime: "07:00 AM", endTime: "07:00 PM" },
          { day: "Thursday", startTime: "07:00 AM", endTime: "07:00 PM" },
          { day: "Friday", startTime: "07:00 AM", endTime: "07:00 PM" },
        ],
        availableDates: [
          {
            date: new Date("2025-05-04"),
            slots: [
              { time: "08:00 AM" },
              { time: "09:00 AM" },
              { time: "10:00 AM" },
            ],
          },
        ],
      },
      {
        user: "68d520e03246c4c663579a50",
        addresses: dummyAddressId,
        fullname: "Dr. Upul Fernando",
        email: "upul.fernando@example.com",
        phone: "+1234567893",
        specialization: getSpecId("Dentist"),
        bio: "Gentle and patient-focused dentist.",
        workingHours: [
          { day: "Monday", startTime: "09:00 AM", endTime: "05:00 PM" },
          { day: "Tuesday", startTime: "09:00 AM", endTime: "05:00 PM" },
          { day: "Wednesday", startTime: "09:00 AM", endTime: "05:00 PM" },
          { day: "Thursday", startTime: "09:00 AM", endTime: "05:00 PM" },
          { day: "Friday", startTime: "09:00 AM", endTime: "05:00 PM" },
          { day: "Saturday", startTime: "09:00 AM", endTime: "01:00 PM" },
        ],
        availableDates: [
          {
            date: new Date("2025-05-04"),
            slots: [
              { time: "10:00 AM" },
              { time: "11:00 AM" },
              { time: "12:00 PM" },
            ],
          },
        ],
      },
      {
        user: "68d5215a3246c4c663579a5a",
        addresses: dummyAddressId,
        fullname: "Dr. Ayesha Khan",
        email: "ayesha.khan@example.com",
        phone: "+1234567894",
        specialization: getSpecId("Pediatrician"),
        bio: "Caring pediatrician for infants to teens.",
        workingHours: [
          { day: "Monday", startTime: "08:00 AM", endTime: "06:00 PM" },
          { day: "Tuesday", startTime: "08:00 AM", endTime: "06:00 PM" },
          { day: "Wednesday", startTime: "08:00 AM", endTime: "06:00 PM" },
          { day: "Thursday", startTime: "08:00 AM", endTime: "06:00 PM" },
          { day: "Friday", startTime: "08:00 AM", endTime: "06:00 PM" },
          { day: "Saturday", startTime: "09:00 AM", endTime: "01:00 PM" },
        ],
        availableDates: [
          {
            date: new Date("2025-05-04"),
            slots: [
              { time: "09:00 AM" },
              { time: "10:00 AM" },
              { time: "11:00 AM" },
            ],
          },
        ],
      },
    ];

    await Doctor.insertMany(doctors);
    console.log(`✅ Created ${doctors.length} doctors`);

    console.log("\n🎉 SEEDING COMPLETED SUCCESSFULLY!");
    process.exit(0);
  } catch (err) {
    console.error("❌ Seeding failed:", err);
    process.exit(1);
  }
}

seed();
