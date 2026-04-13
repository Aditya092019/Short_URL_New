const jwt = require("jsonwebtoken");
const secret = "Piyush$123@$";

function setUser(user) {
  console.log("User before JWT:", user);
  return jwt.sign(
    {
      _id: user._id,
      email: user.email,
      role: user.role,
    },
    secret
  );
}

function getUser(token) {
   if(!token) return null;
   const decoded = jwt.verify(token, secret);
   console.log(decoded);
   try{
    return jwt.verify(token, secret);
   }catch (error){
     return null;
   }
}

module.exports = {
  setUser,
  getUser,
};