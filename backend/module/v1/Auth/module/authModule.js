import common from "../../../../config/common.js";
import Codes from "../../../../config/status_code.js";
import Doctor from "../../../../database/Models/Doctor/docterschema.js";
import DeviceInfo from "../../../../database/Models/user/deviceInfo.js";
import MainUser from "../../../../database/Models/user/mainUser.js";
import User from "../../../../database/Models/user/userProfile.js";
import en from "../../../../languages/en.js";
import middleware from "../../../../middleware/headerValidator.js";

const authModule = {
  // signup
  async signup(decryptData, res) {
    try {
      const checEmailUnique = await common.checkUniqueEmail(decryptData.email);

      if (checEmailUnique) {
        return middleware.sendApiResponse(
          res,
          Codes.VALIDATION_ERROR,
          en.rest_keywords_duplicate_email,
          null
        );
      }

      // hash password
      if (decryptData.password) {
        const hashpassword = await common.hashPassword(decryptData.password);
        decryptData.password = hashpassword;
      }

      // create new user
      const newUser = new MainUser(decryptData);
      await newUser.save();

      let profile;

      if (newUser.role === "User") {
        profile = await User.create({
          user: newUser._id,
          fullname: decryptData.fullname,
          email: decryptData.email,
          phone: decryptData.phone,
        });

        newUser.profile = profile._id;
        await newUser.save();
      } else if (newUser.role === "Doctor") {
        profile = await Doctor.create({
          user: newUser._id,
          fullname: decryptData.fullname,
          email: decryptData.email,
          phone: decryptData.phone,
        });

        newUser.profile = profile._id;
        await newUser.save();
      }

      const updateduser = await MainUser.findById(newUser._id)
        .populate("profile")
        .select("-verifyotp -forgottoken -password");

      return middleware.sendApiResponse(
        res,
        Codes.SUCCESS,
        en.rest_signup_added_success,
        { user: updateduser }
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

  // login
  async login(decryptData, res) {
    try {
      const {
        login_type,
        social_id,
        fullname,
        email,
        password,
        device_type,
        device_name,
        model_name,
        uuid,
        os_version,
        ip,
      } = decryptData;

      let user;

      if (!login_type || login_type === "N") {
        // Normal login
        user = await MainUser.findOne({ email });
        if (!user) {
          return middleware.sendApiResponse(
            res,
            Codes.VALIDATION_ERROR,
            en.rest_keywords_invalid_logindetails,
            null
          );
        }

        if (password) {
          const isPasswordCorrect = await common.comparePassword(
            password,
            user.password
          );
          if (!isPasswordCorrect) {
            return middleware.sendApiResponse(
              res,
              Codes.UNAUTHORIZED,
              en.rest_keywords_invalid_logindetails,
              null
            );
          }
        }
      } else {
        // Social login
        user = await MainUser.findOne({
          social_id: social_id,
          login_type: login_type,
        });
        if (!user) {
          user = await MainUser.create({
            fullname: fullname,
            email,
            login_type: login_type,
            social_id: social_id,
            password: null,
          });
        }
      }

      // Generate token
      const token = common.generateToken({ email: user.email, _id: user._id });

      // Save/update device info
      await DeviceInfo.findOneAndUpdate(
        { user_id: user._id, uuid },
        {
          user_id: user._id,
          token,
          device_type,
          device_name,
          model_name,
          uuid,
          os_version,
          ip,
          lastSeen: new Date(),
        },
        { upsert: true, new: true }
      );

      return middleware.sendApiResponse(
        res,
        Codes.SUCCESS,
        en.rest_keywords_user_login_success,
        {
          token,
          user: { _id: user._id, fullname: user.fullname, email: user.email },
        }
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

export default authModule;
