import express from "express";
import middleware from "../../../../middleware/headerValidator.js";
import userController from "../controller/userController.js";
const router = express.Router();

// updateprofile
router.put(
  "/updateprofile",
  middleware.validateHeaderToken,
  userController.updateProfile
);

// getprofile
router.get(
  "/getprofile",
  middleware.validateHeaderToken,
  userController.getProfile
);

// getcategory
router.get(
  "/getcategory",
  userController.getCategory
);

// getdoctor
router.get(
  "/getdoctor",
  userController.getAllDocter
);


// getdoctorbyid
router.get(
  "/getdoctor/:id",
  userController.getDocterById
);

// addtofavourite
router.post("/addtofavourite", middleware.validateHeaderToken, userController.addToFavourite)

// bookappointment
router.post("/bookappointment", middleware.validateHeaderToken, userController.bookAppointment)


export default router;
