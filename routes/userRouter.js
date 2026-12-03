const { Router } = require("express");
const usersController = require("../controllers/usersControllers");

const userRouter = Router();

userRouter.get("/", usersController.usernamesListGet);
userRouter.get("/new", usersController.usernameCreateGet);
userRouter.post("/new", usersController.usernameCreatePost);

module.exports = userRouter;