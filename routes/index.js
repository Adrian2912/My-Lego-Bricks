var express = require('express');
var router = express.Router();
const bcrypt = require("bcrypt");
const db = require('../helpers/db.ts');

router.get('/', function(req, res, next) {
  if (!req.session.user) {
    res.render('login', {warningMessageValue : ""});
  } else {
    res.send("You are logged in");
  }
});

router.get('/register', (req, res) => {
  res.render('register');
});

router.get('/change-your-password', (req, res) => {
  res.render('changeYourPassword');
});

router.post('/register', async (req, res) => {
  const salt = 10;
  const username = req.body.username;
  const email = req.body.email;
  const password = await bcrypt.hash(req.body.password, salt);
  db.addANewUser(username, email, password);
  req.session.user = {username, email, password};
  res.send("User added successfully\n" + req.session.user);
});

router.post('/login', async (req, res) => {
  const user = await db.getUserByEmail(req.body.email);
  if (user !== undefined) {
    const passwordsAreEqual = await bcrypt.compare(req.body.password, user.password);
    if (passwordsAreEqual) {
      user.user_id = Number(user.user_id);
      req.session.user = user;
      res.send("Welcome back! " + req.session.user.username);
    } else {
      res.render("login", {warningMessageValue : "The password is wrong"});
    }
  } else {
    res.render("login", {warningMessageValue : "The user does not exist"});
  }
});

router.post('/change-password',  async (req, res) => {
 const user = await db.getUserByEmail(req.body.email);
 if (user !== undefined) {
  const salt = 10;
  const newPassword = await bcrypt.hash(req.body.password, salt); 
  await db.changeUserPassword(req.body.email, newPassword);
  res.redirect('/');
 } else {

 }
});
module.exports = router;
