const appointmentService = require("./appointment.service");

exports.bookAppointment = async (req, res) => {
    try {
        const appointment = await appointmentService.bookAppointment(req.user.id, req.body);
        res.status(200).json({ message: "Appointment booked successfully", data: appointment });
    } catch (error) {
         res.status(400).json({ message: error.message });
    }
};

exports.getMyAppointments = async (req, res) => {
  const data = await appointmentService.getMyAppointments(req.user.id);
  res.json(data);
};

exports.cancelAppointment =async(req,res)=>{
    try {
        const appointment = await appointmentService.cancelAppointment(req.user.id, req.params.id);
        res.status(200).json({ message: "Appointment cancelled", data: appointment });
    } catch (error) {
         res.status(400).json({ message: error.message });
    }
}
