import Codes from "../../../../config/status_code.js";
import Appointment from "../../../../database/Models/Doctor/appointment.js";
import Doctor from "../../../../database/Models/Doctor/docterschema.js";
import Specialization from "../../../../database/Models/Doctor/specialization.js";
import MainUser from "../../../../database/Models/user/mainUser.js";
import User from "../../../../database/Models/user/userProfile.js";
import middleware from "../../../../middleware/headerValidator.js";

const userModule = {
  // updateProfile
  async updateProfile(id, decryptData, res) {
    try {
      const mainUser = await MainUser.findById(id);
      if (!mainUser) {
        return middleware.sendApiResponse(
          res,
          Codes.VALIDATION_ERROR,
          "User not found",
          null
        );
      }

      let profileModel;
      if (mainUser.role === "User") {
        profileModel = User;
      } else if (mainUser.role === "Doctor") {
        profileModel = Doctor;
      } else {
        return middleware.sendApiResponse(
          res,
          Codes.INTERNAL_ERROR,
          "Invalid role",
          null
        );
      }

      const updatedProfile = await profileModel.findOneAndUpdate(
        { user: id },
        { $set: decryptData },
        { new: true }
      );

      if (!updatedProfile) {
        return middleware.sendApiResponse(
          res,
          Codes.VALIDATION_ERROR,
          "Profile not found",
          null
        );
      }

      return middleware.sendApiResponse(
        res,
        Codes.SUCCESS,
        "Profile updated successfully",
        { data: updatedProfile }
      );
    } catch (error) {
      return middleware.sendApiResponse(
        res,
        Codes.INTERNAL_ERROR,
        error.message,
        null
      );
    }
  },

  // getProfile
  async getProfile(id, res) {
    try {
      // 1 Find the main user
      const mainUser = await MainUser.findById(id);
      if (!mainUser) {
        return middleware.sendApiResponse(
          res,
          Codes.VALIDATION_ERROR,
          "User not found",
          null
        );
      }

      // 2 Decide which schema to use
      let profileModel;
      if (mainUser.role === "User") {
        profileModel = Profile; // import Profile
      } else if (mainUser.role === "Doctor") {
        profileModel = Doctor; // import Doctor
      } else {
        return middleware.sendApiResponse(
          res,
          Codes.INTERNAL_ERROR,
          "Invalid role",
          null
        );
      }

      // 3 Fetch the profile
      const profile = await profileModel.findOne({ user: id });
      if (!profile) {
        return middleware.sendApiResponse(
          res,
          Codes.VALIDATION_ERROR,
          "Profile not found",
          null
        );
      }

      return middleware.sendApiResponse(
        res,
        Codes.SUCCESS,
        "Profile fetched successfully",
        { data: profile }
      );
    } catch (error) {
      return middleware.sendApiResponse(
        res,
        Codes.INTERNAL_ERROR,
        error.message,
        null
      );
    }
  },

  // getCategory
  async getCategory(res) {
    try {
      const specialization = await Specialization.find();
      return middleware.sendApiResponse(
        res,
        Codes.SUCCESS,
        "Specialization fetch successfully",
        specialization
      );
    } catch (error) {
      return middleware.sendApiResponse(
        res,
        Codes.INTERNAL_ERROR,
        error.message,
        null
      );
    }
  },

  // getDocterById
  async getDocterById(id, res) {
    try {
      const doctor = await Doctor.findById(id);
      return middleware.sendApiResponse(
        res,
        Codes.SUCCESS,
        "Doctor fetch successfully",
        doctor
      );
    } catch (error) {
      return middleware.sendApiResponse(
        res,
        Codes.INTERNAL_ERROR,
        error.message,
        null
      );
    }
  },

  // getalldoctor
  async getAllDocter(l, skip, res) {
    try {
      const doctors = await Doctor.find().limit(l).skip(skip);
      return middleware.sendApiResponse(
        res,
        Codes.SUCCESS,
        "Doctor fetch successfully",
        doctors
      );
    } catch (error) {
      return middleware.sendApiResponse(
        res,
        Codes.INTERNAL_ERROR,
        error.message,
        null
      );
    }
  },

  // addToFavourite
  async addToFavourite(id, { docterId }, res) {
    try {
      console.log(id, docterId);

      const userProfile = await User.findOne({ user: id });
      console.log(userProfile);

      // Check if already in favourites
      if (userProfile.favourites.includes(docterId)) {
        return middleware.sendApiResponse(
          res,
          Codes.VALIDATION_ERROR,
          "Already added to favourites",
          null
        );
      }

      userProfile.favourites.push(docterId);
      await userProfile.save();

      return middleware.sendApiResponse(
        res,
        Codes.SUCCESS,
        "Added to favourites successfully",
        { favourites: userProfile }
      );
    } catch (error) {
      return middleware.sendApiResponse(
        res,
        Codes.INTERNAL_ERROR,
        error.message,
        null
      );
    }
  },

  // bookAppointment
  async bookAppointment(id, decryptData, res) {
    try {
      // console.log(id, decryptData);
      const { doctor, date, time, status, paymentStatus } = decryptData;

      if (new Date(decryptData.date) < new Date()) {
        return middleware.sendApiResponse(
          res,
          Codes.VALIDATION_ERROR,
          "Date must be today or in the future",
          null
        );
      }

      const isBooked = await Appointment.findOne({
        patient: id,
        doctor,
        date,
        time,
      });
      if (isBooked) {
        return middleware.sendApiResponse(
          res,
          Codes.VALIDATION_ERROR,
          "Already appointment booked",
          null
        );
      }

      const book = await Appointment.create({
        doctor,
        patient: id,
        date,
        time,
        status,
        paymentStatus,
      });

      await book.save();

      return middleware.sendApiResponse(
        res,
        Codes.VALIDATION_ERROR,
        "Appointment booked successfully",
        book
      );
    } catch (error) {
      return middleware.sendApiResponse(
        res,
        Codes.INTERNAL_ERROR,
        error.message,
        null
      );
    }
  },
};

export default userModule;
