const myPrisma = require("./lib/prisma.ts");

async function addANewUser(userName : string, userEmail : string, userPassword : string) {
  const user = await myPrisma.prisma.users.create({
    data : {
      username : userName,
      email : userEmail,
      password : userPassword
  },
});
}

async function getUserByEmail(userEmail : string) {
  const user = await myPrisma.prisma.users.findMany({
    where : { email : userEmail }
  });
  return user[0];
}

async function changeUserPassword(userEmail : string, userPassword :  string) {
  const user = await myPrisma.prisma.users.updateMany({
    data : { password : userPassword },
    where : { email : userEmail },
  });
  console.log(user);
}

module.exports =  {myPrisma, addANewUser, getUserByEmail, changeUserPassword }