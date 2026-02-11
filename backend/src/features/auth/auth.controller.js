const AuthService = require("./auth.service");

exports.register = async (req,res)=>{
    try {
        const user = await AuthService.registerPatient(req.body);
        res.status(201).json({success:true,user});
    } catch (error) {
        res.status(500).json({success:false,message:error.message});
    }
}

exports.login = async (req, res) => {
  try {
    const { user, token } = await AuthService.loginUser(req.body);

    res.cookie("token", token, {
      httpOnly: true,
      secure: false, // true in production
      sameSite: "lax",
    });

    res.json({
      message: "Login success",
      user
    });
  } catch (error) {
    res.status(401).json({ message: error.message });
  }
};