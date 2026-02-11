const Appointment = require("./appointment.model");
const Doctor = require("../doctors/doctor.model");
const User = require("../users/user.model");
const {USER_ROLES} = require("../users/user.model");

exports.bookAppointment = async (patientId,data)=>{
    console.log(data,'book');
    const { doctorId, date, timeSlot, reason } = data;

  //Check patient role
  const patient = await User.findById(patientId);
  if (!patient || patient.role !== USER_ROLES.PATIENT) {
    throw new Error("Only patients can book appointments");
  }

  //Check doctor exists
  const doctor = await User.findById(doctorId);
  if (!doctor || doctor.role !== USER_ROLES.DOCTOR) {
    throw new Error("Invalid doctor");
  }

  //Check slot already booked (Extra safety)
  const exists = await Appointment.findOne({
    doctorId,
    date,
    timeSlot,
  });

  if (exists) {
    throw new Error("This time slot already booked");
  }

  const appointment = await Appointment.create({
    patientId,
    doctorId,
    date,
    timeSlot,
    reason,
  });

  return appointment;
}

// Get my appointments
exports.getMyAppointments = async (patientId)=>{
   return Appointment.find({ patientId })
    .populate("doctorId", "name email")
    .sort({ date: -1 });
}


exports.cancelAppointment = async (patientId, appointmentId)=>{
 const appointment = await Appointment.findById(appointmentId);

  if (!appointment) throw new Error("Appointment not found");

  // Ownership check
  if (appointment.patientId.toString() !== patientId) {
    throw new Error("Not allowed");
  }

  // Business rules
  if (appointment.status === "Completed") {
    throw new Error("Cannot cancel completed appointment");
  }

  if (appointment.status === "Cancelled") {
    throw new Error("Already cancelled");
  }

  appointment.status = "Cancelled";
  await appointment.save();
return appointment;
}