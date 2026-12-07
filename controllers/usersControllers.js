const db = require("../db/queries");

exports.usernamesListGet = async(req, res) => {
    const usernames = await db.getAllUsernames();
    console.log("Usernames : ", usernames);
    res.send("Usernames: " +  usernames.map((user) => user.username).join(", "));
};

exports.usernameCreateGet = (req, res) => {
    res.render("new");
}

exports.usernameCreatePost = async (req, res) => {
    const { username } = req.body;
    await db.insertUsernames(username);
    res.redirect("/");
};

exports.usernameDeleteGet = (req, res) => {
    res.render("delete");
}

exports.usernameDeletePost = async (req, res) => {
    await db.deleteAllUsernames();
    res.redirect("/");
};