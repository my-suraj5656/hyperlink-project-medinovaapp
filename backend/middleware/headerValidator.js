import cryptoLib from "cryptlib";
import Validator from "validatorjs";
import GLOBALS from "../config/constants.js";
import Codes from "../config/status_code.js";
import common from "../config/common.js";
import en from "../languages/en.js";
import User from "../database/Models/user/mainUser.js";

// Check Validation Rules
const checkValidationRules = (decryptData, validatorRules) => {
  try {
    const rules = validatorRules;

    const v = new Validator(decryptData, rules);
    const validator = {
      status: true,
    };

    if (v.fails()) {
      const ValidatorErrors = v.errors.all();
      validator.status = false;
      for (const key in ValidatorErrors) {
        validator.error = ValidatorErrors[key][0];
        break;
      }
    }
    return validator;
  } catch (error) {
    console.log("checkValidatorRules error:- ", error.message);
  }
  return false;
};

// Function is for encryption
const encryption = (data) => {
  try {
    const shaKey = cryptoLib.getHashSha256(GLOBALS.KEY, 32);
    const response = cryptoLib.encrypt(
      JSON.stringify(data),
      shaKey,
      GLOBALS.IV
    );
    return response;
  } catch (error) {
    console.log("Encryption error:- ", error.message);
  }
};

// Function is for decryption
const decryption = (encryptData) => {
  try {
    const shaKey = cryptoLib.getHashSha256(GLOBALS.KEY, 32);
    const response = cryptoLib.decrypt(encryptData, shaKey, GLOBALS.IV);
    return JSON.parse(response);
  } catch (error) {
    console.log("Decryption error:- ", error.message);
  }
};

// Function to send response
const sendApiResponse = (res, resCode, msgKey, resData) => {
  const responsejson = {
    code: resCode,
    message: msgKey,
  };

  if (resData !== null) {
    responsejson.data = resData;
  }
  // const encryptedResponse = encryption(responsejson);
  return res.status(resCode).json(responsejson);
};

// Function for validation token
const validateHeaderToken = (req, res, next) => {
  try {
    const authHeader = req.headers["authorization"];
    if (!authHeader) {
      return sendApiResponse(
        res,
        Codes.UNAUTHORIZED,
        en.rest_keywords_token_not_provided,
        null
      );
    }

    const token = authHeader.split(" ")[1];
    if (!token) {
      return middleware.sendApiResponse(
        res,
        Codes.UNAUTHORIZED,
        "Invalid token",
        null
      );
    }

    // verify token
    const decoded = common.verifyToken(token);
    if (!decoded) {
      return sendApiResponse(
        res,
        Codes.UNAUTHORIZED,
        en.rest_keywords_tokeninvalid,
        null
      );
    }

    req.user = { id: decoded._id, email: decoded.email, token: token };
    next();
  } catch (error) {
    return sendApiResponse(
      res,
      Codes.UNAUTHORIZED,
      en.rest_keywords_tokeninvalid,
      null
    );
  }
};

// Function for protectRoutes
const protectRoutes = async (req, res, next) => {
  try {
    const id = req.user.id;
    const userData = await User.findOne({ _id: id });
    console.log(userData);

    if (userData.role !== "Restaurant") {
      return sendApiResponse(
        res,
        Codes.UNAUTHORIZED,
        "You are not authorized to access this resource",
        null
      );
    }
    next();
  } catch (error) {
    return sendApiResponse(
      res,
      Codes.UNAUTHORIZED,
      en.rest_keywords_tokeninvalid,
      null
    );
  }
};
export default {
  sendApiResponse,
  decryption,
  encryption,
  checkValidationRules,
  validateHeaderToken,
  protectRoutes,
};
