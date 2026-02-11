const User = require('../users/user.model');
const Doctor = require('../doctors/doctor.model');
const { hashPassword } = require('../../utils/password');
const Appointment = require('../appointments/appointment.model');


exports.getAllDoctors = async () => {
  const doctors = await User.find({ role: 'doctor' });
  return doctors;
};

exports.createDoctor = async (data) => {

  const {
    name,
    email,
    password,
    specialization,
    experience,
    availableSlots,
  } = data;

  const exists = await User.findOne({ email });
  if (exists) throw new Error("User already exists");

  const hashedPassword = await hashPassword(password);

  const user = await User.create({
    name,
    email,
    password: hashedPassword,
    role: 'doctor'
  });

  const doctor = await Doctor.create({
    userId: user._id,
    specialization,
    experience,
    availableSlots,
  });

  return { user, doctor };
};


exports.getDoctorById = async (id) => {
  return Doctor.findById(id).populate("userId", "name email role");
};


exports.updateDoctor = async (id, data) => {
  return Doctor.findByIdAndUpdate(id, data, { new: true });
};

exports.deleteDoctor = async (id) => {
  const doctor = await Doctor.findById(id);
  if (!doctor) throw new Error("Doctor not found");

  // Delete doctor profile
  await Doctor.findByIdAndDelete(id);

  // Delete linked user
  await User.findByIdAndDelete(doctor.userId);

  return true;
};


//all appointments
exports.adminGetAllAppointments = async (query) => {
  let filter = {};


  if (query.doctorName) {
    const doctor = await User.findOne({
      name: query.doctorName,
      role: "doctor",
    });

    if (!doctor) {
      return [];
    }

    filter.doctorId = doctor._id;
  }

  return Appointment.find(filter)
    .populate("patientId", "name email")
    .populate("doctorId", "name email specialization")
    .sort({ createdAt: -1 });
};