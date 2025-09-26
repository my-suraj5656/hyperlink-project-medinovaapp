import common from "../../../../config/common.js";
import Codes from "../../../../config/status_code.js";
import middleware from "../../../../middleware/headerValidator.js";
import userModule from "../module/userModule.js";

const userController = {
  // updateProfile
  updateProfile(req, res) {
    try {
      const { data: encryptData } = req.body;
      const decryptData = middleware.decryption(encryptData);
      const id = req.user.id;

      return userModule.updateProfile(id, decryptData, res);
    } catch (error) {
      return middleware.sendApiResponse(res, Codes.ERROR, error.message, null);
    }
  },

  // getProfile
  getProfile(req, res) {
    try {
      const id = req.user.id;

      return userModule.getProfile(id, res);
    } catch (error) {
      return middleware.sendApiResponse(res, Codes.ERROR, error.message, null);
    }
  },

  // getCategory
  getCategory(req, res) {
    try {
      return userModule.getCategory(res);
    } catch (error) {
      return middleware.sendApiResponse(res, Codes.ERROR, error.message, null);
    }
  },

  // getAllDocter
  getAllDocter(req, res) {
    try {
      const { page, limit } = req.query;
      const p = Number(page);
      const l = Number(limit);
      const skip = (p - 1) * l;

      const valid = common.validationPagination(p, l);

      if (valid) {
        return userModule.getAllDocter(l, skip, res);
      } else {
        return middleware.sendApiResponse(
          res,
          Codes.VALIDATION_ERROR,
          "Page and Limit must be positive number",
          null
        );
      }
    } catch (error) {
      return middleware.sendApiResponse(res, Codes.ERROR, error.message, null);
    }
  },

  // getDocterById
  getDocterById(req, res) {
    try {
      const { id } = req.params;
      return userModule.getDocterById(id, res);
    } catch (error) {
      return middleware.sendApiResponse(res, Codes.ERROR, error.message, null);
    }
  },

  // addToFavourite
  addToFavourite(req, res) {
    try {
      const id = req.user.id;
      const docterId = req.query;

      return userModule.addToFavourite(id, docterId, res);
    } catch (error) {
      return middleware.sendApiResponse(res, Codes.ERROR, error.message, null);
    }
  },

  // bookAppointment
  bookAppointment(req, res) {
    try {
      const id = req.user.id;
      const { data: encryptData } = req.body;
      const decryptData = middleware.decryption(encryptData);

      return userModule.bookAppointment(id, decryptData, res);
    } catch (error) {
      return middleware.sendApiResponse(res, Codes.ERROR, error.message, null);
    }
  },
};

export default userController;
