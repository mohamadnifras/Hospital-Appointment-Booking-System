const DoctorService = require("./doctor.service");

exports.getDoctorAppointments = async (req, res) => {
    try {
        const appointments = await DoctorService.getDoctorAppointments(req.user.id);
        res.status(200).json({ success: true, data: appointments });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};


exports.doctorUpdateOrDelete = async (req, res) => {
  try {

    const result = await DoctorService.doctorUpdateOrDelete(
      req.params.id,
      req.user.id,
    );

    res.json(result);

  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};