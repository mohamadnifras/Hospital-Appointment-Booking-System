const User = require("../users/user.model");
const generateToken = require("../../utils/jwt");
const { hashPassword, matchPassword } = require("../../utils/password");


exports.registerPatient = async (data) => {

  const { name, email, password } = data;

  const exists = await User.findOne({ email });
  if (exists) throw new Error("User already exists");

  const hashedPassword = await hashPassword(password);

  const user = await User.create({
    name,
    email,
    password: hashedPassword, 
  });

  return user;
};

exports.loginUser = async (data) => {
    console.log(data,"login")
  const { email, password } = data;

  const user = await User.findOne({ email });
  if (!user) throw new Error("Invalid credentials");

  const isMatch = await matchPassword(password, user.password);
  if (!isMatch) throw new Error("Invalid credentials");

  const token = generateToken({
    id: user._id,
    role: user.role,
  });

  return { user, token };
};

