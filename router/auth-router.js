const express=require("express");
const router=express.Router();
const upload = require("../middleware/upload");

const authController=require("../controllers/auth-controller");


router.route("/").get(authController.home);
router.route("/register").post(authController.register);
router.route("/login").post(authController.login);
router.route("/users").get(authController.getAllUsers);
router.route("/get-messages/:senderId/:receiverId").get( authController.getMessages);


module.exports=router;
