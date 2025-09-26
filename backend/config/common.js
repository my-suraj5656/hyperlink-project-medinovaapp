import User from "../database/Models/user/mainUser.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import GLOBALS from "./constants.js";
// import randomstring from "randomstring";
import nodemailer from "nodemailer";
import otpGenerator from "otp-generator";

const common = {
  // Function for unique email
  async checkUniqueEmail(email) {
    try {
      const user = await User.findOne({ email });
      if (user) {
        return true;
      }
      return false;
    } catch (error) {
      throw new Error("Database error while checking email uniqueness");
    }
  },

  // Function for hashpassword
  async hashPassword(password) {
    try {
      const hashpassword = await bcrypt.hash(password, 10);
      return hashpassword;
    } catch (error) {
      throw new Error("Error while hashing password");
    }
  },

  // Function for compare password
  async comparePassword(password, userpassword) {
    try {
      const comparePassword = await bcrypt.compare(password, userpassword);
      if (comparePassword) {
        return true;
      } else {
        return false;
      }
    } catch (error) {
      throw new Error("Error while compareing password");
    }
  },

  // Function for create token
  generateToken(payload) {
    try {
      const token = jwt.sign(payload, GLOBALS.SECRETKEY, {
        expiresIn: "7d",
      });
      return token;
    } catch (error) {
      throw new Error("Error while generating token password");
    }
  },

  // Function for verify token
  verifyToken(token) {
    try {
      return jwt.verify(token, GLOBALS.SECRETKEY);
    } catch (error) {
      throw new Error("Error while verify token");
    }
  },

  // otp generator
  otpGenerator() {
    return otpGenerator.generate(4, {
      digits: true,
      upperCaseAlphabets: false,
      lowerCaseAlphabets: false,
      specialChars: false,
    });
  },

  // Funtion for pagination validation
  validationPagination(p, l) {
    if (isNaN(p) || isNaN(l) || p <= 0 || l <= 1) {
      return false;
    }
    return true;
  },

  // Function for create reset password mail
  async sendMail(email, html) {
    try {
      const transporter = nodemailer.createTransport({
        host: "smtp.gmail.com",
        port: 587,
        secure: false,
        requireTLS: true,
        auth: {
          user: GLOBALS.EMAIL_USER,
          pass: GLOBALS.EMAIL_PASSWORD,
        },
      });

      const mailOptions = {
        from: GLOBALS.EMAIL_USER,
        to: email,
        subject: "Your verification otp",
        html: html,
      };
      await transporter.sendMail(mailOptions);
      return true;
    } catch (error) {
      throw new Error("Error while reset sending mail ");
    }
  },
};
export default common;
