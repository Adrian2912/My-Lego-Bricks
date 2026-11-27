const { Client } = require("pg");
const client = new Client({
    host : process.env.HOST,
    user : process.env.USER,
    port : process.env.PORT,
    password : process.env.PASSWORD,
    database : process.env.DATABASE
  });
client.connect();

async function addANewUser(username, email, password) {
  try {
    await client.query(`INSERT INTO public."users" (username, email, password) VALUES ('${username}', '${email}', '${password}');`);
  } catch (err) {
    console.error(err);
  }

}

async function getUserByEmail(email) {
  try {
    const user = await client.query(`SELECT * FROM public."users" WHERE email = '${email}';`);
    return user.rows[0];
  } catch (err) {
    console.error(err);
  }
}

async function changeUserPassword(email, newPassword) {
  try {
    await client.query(`UPDATE public."users" SET password = '${newPassword}' WHERE email = '${email}';`);
  } catch (err) {
    console.error(err);
  }
}

module.exports = { addANewUser, getUserByEmail, changeUserPassword }