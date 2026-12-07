const db = require("../db/queries");

exports.usernamesListGet = async (req, res) => {
    const { search } = req.query;
    const usernames = search
        ? await db.searchUsernames(search)
        : await db.getAllUsernames();

        console.log("Usernames: ", usernames);
        res.render("index", {
            title: "Usernames",
            usernames,
            search: search || "",
        });
};

exports.usernameCreateGet = (req, res) => {
    res.render("new");
}

exports.usernameCreatePost = async (req, res) => {
    const { username } = req.body;
    await db.insertUsername(username);
    res.redirect("/");
};

exports.usernameDeleteGet = (req, res) => {
    res.render("delete");
}

exports.usernameDeletePost = async (req, res) => {
    await db.deleteAllUsernames();
    res.redirect("/");
};