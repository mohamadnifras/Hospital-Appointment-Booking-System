const Appointment = require("../appointments/appointment.model");
const Notification = require("../notifications/notification.model");

exports.getDoctorAppointments = async (doctorId) => {
    return Appointment.find({ doctorId })
        .populate("patientId", "name email")
        .sort({ date: 1 });
};



exports.doctorUpdateOrDelete = async (
  appointmentId,
  doctorId,
) => {

  const appointment = await Appointment.findById(appointmentId);

  if (!appointment) throw new Error("Appointment not found");

  // Doctor ownership
  if (appointment.doctorId.toString() !== doctorId) {
    throw new Error("Not allowed");
  }

  // If Cancelled → Delete
  if (appointment.status === "Cancelled") {

    await Appointment.deleteOne({ _id: appointmentId });

    return {
      message: "Cancelled appointment deleted"
    };
  }

  // If Completed → Block
  if (appointment.status === "Completed") {
    throw new Error("Cannot update finished appointment");
  }

  let newStatus;

  // Status Flow
  if (appointment.status === "Pending") {
    newStatus = "Accepted";
  } 
  else if (appointment.status === "Accepted") {
    newStatus = "Completed";
  } 
  else {
    throw new Error("Invalid status flow");
  }

  // Update status
  appointment.status = newStatus;
  await appointment.save();

  // Notification
  await Notification.create({
    userId: appointment.patientId,
    message: `Your appointment is ${newStatus}`
  });

  return appointment;
};
