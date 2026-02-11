const AdminService = require("./admin.service");

exports.getAllDoctors = async (req, res) => {
    try {
        const stats = await AdminService.getAllDoctors();
        res.status(200).json({ success: true, data: stats });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

exports.createDoctor = async (req, res) => {
    try {
       
        const result = await AdminService.createDoctor(req.body);
        res.status(201).json({ success: true, data: result, message: "Doctor created successfully" });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

exports.getDoctor = async (req, res) => {
    try {
        const doctor = await AdminService.getDoctorById(req.params.id);
        res.status(200).json({ success: true, data: doctor });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};


exports.updateDoctor = async (req, res) => {
  try {
    const doctor = await AdminService.updateDoctor(req.params.id, req.body);
    res.json({ success: true, data: doctor });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.deleteDoctor = async (req, res) => {
  try {
    await AdminService.deleteDoctor(req.params.id);
    res.json({ success: true, message: "Doctor deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};


exports.adminGetAllAppointments = async (req, res) => {
  try {
    const appointments = await AdminService.adminGetAllAppointments(req.query);
    res.status(200).json({ success: true, data: appointments });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};