import Codes from "../../../../config/status_code.js";
import middleware from "../../../../middleware/headerValidator.js";
import validatorRules from "../../validation_rules.js";
import authModule from "../module/authModule.js";

const authController = {
  // sign-up
  signup(req, res) {
    try {
      const { data: encryptData } = req.body;
      const decryptData = middleware.decryption(encryptData);

      const valid = middleware.checkValidationRules(
        decryptData,
        validatorRules.signupValidation
      );

      if (valid.status) {
        // console.log(decryptData);
        return authModule.signup(decryptData, res);
      } else {
        return middleware.sendApiResponse(
          res,
          Codes.VALIDATION_ERROR,
          valid.error,
          null
        );
      }
    } catch (error) {
      return middleware.sendApiResponse(res, Codes.ERROR, error.message, null);
    }
  },

  // login
  login(req, res) {
    try {
      const { data: encryptData } = req.body;
      const decryptData = middleware.decryption(encryptData);

      const valid = middleware.checkValidationRules(
        decryptData,
        !decryptData.login_type
          ? validatorRules.loginValidationNormal
          : validatorRules.loginValidationSocial
      );
      // console.log(decryptData);

      if (valid.status) {
        return authModule.login(decryptData, res);
      } else {
        return middleware.sendApiResponse(
          res,
          Codes.VALIDATION_ERROR,
          valid.error,
          null
        );
      }
    } catch (error) {
      return middleware.sendApiResponse(res, Codes.ERROR, error, null);
    }
  },

  // encrypt
  encrypt(req, res) {
    try {
      const data = req.body;
      const encryptData = middleware.encryption(data);
      return middleware.sendApiResponse(
        res,
        Codes.SUCCESS,
        "Encrypted successfully",
        encryptData
      );
    } catch (error) {
      return middleware.sendApiResponse(res, Codes.ERROR, error, null);
    }
  },
};

export default authController;
