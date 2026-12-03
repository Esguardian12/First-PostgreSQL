exports.usernamesListGet = (req, res) => {
    console.log("usernames will be logged here - wip");
    res.send("Check your terminal for usernames!");
};

exports.usernameCreateGet = (req, res) => {
    res.render("new");
}

exports.usernameCreatePost = (req, res) => {
    console.log("username to be saved: ", req.body.username);
    res.redirect("/");
};