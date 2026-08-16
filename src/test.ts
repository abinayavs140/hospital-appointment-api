import prisma from "./lib/prisma";

import {
  createPatient,
  getPatient,
  searchPatients,
  updatePatientPhone,
  deletePatient,
} from "./patients";

import {
  createDoctor,
  getDoctor,
  listDoctorsBySpecialty,
  deleteDoctor,
} from "./doctors";

import {
  bookAppointment,
  getAppointmentFull,
  getDoctorUpcomingAppointments,
  setAppointmentStatus,
  cancelAllPatientAppointments,
  deleteAppointment,
} from "./appointments";

async function main() {
  console.log("===== PATIENT CRUD =====");

  const patient = await createPatient({
    name: "Test Patient",
    email: "test.patient@example.com",
    phone: "9876500000",
    dateOfBirth: new Date("2000-01-15"),
  });

  console.log("1. createPatient:", patient);

  const foundPatient = await getPatient(patient.id);

  console.log("2. getPatient:", foundPatient);

  const searchedPatients = await searchPatients("Test");

  console.log("3. searchPatients:", searchedPatients);

  const updatedPatient = await updatePatientPhone(
    patient.id,
    "9999999999"
  );

  console.log("4. updatePatientPhone:", updatedPatient);

  console.log("===== DOCTOR CRUD =====");

  const doctor = await createDoctor({
    name: "Dr. Test Doctor",
    specialty: "Cardiology",
    email: "test.doctor@hospital.io",
  });

  console.log("5. createDoctor:", doctor);

  const foundDoctor = await getDoctor(doctor.id);

  console.log("6. getDoctor:", foundDoctor);

  const cardiologists = await listDoctorsBySpecialty(
    "Cardiology"
  );

  console.log("7. listDoctorsBySpecialty:", cardiologists);

  console.log("===== APPOINTMENT CRUD =====");

  const appointment = await bookAppointment(
    patient.id,
    doctor.id,
    new Date("2026-08-25T10:00:00"),
    "Test appointment"
  );

  console.log("8. bookAppointment:", appointment);

  const fullAppointment = await getAppointmentFull(
    appointment.id
  );

  console.log(
    "9. getAppointmentFull:",
    fullAppointment
  );

  const upcomingAppointments =
    await getDoctorUpcomingAppointments(doctor.id);

  console.log(
    "10. getDoctorUpcomingAppointments:",
    upcomingAppointments
  );

  const completedAppointment = await setAppointmentStatus(
    appointment.id,
    "completed"
  );

  console.log(
    "11. setAppointmentStatus:",
    completedAppointment
  );

  const cancelledCount =
    await cancelAllPatientAppointments(patient.id);

  console.log(
    "12. cancelAllPatientAppointments:",
    cancelledCount
  );

  console.log("===== DELETE OPERATIONS =====");

  const deletedAppointment =
    await deleteAppointment(appointment.id);

  console.log(
    "13. deleteAppointment:",
    deletedAppointment
  );

  const deletedDoctor = await deleteDoctor(doctor.id);

  console.log(
    "14. deleteDoctor:",
    deletedDoctor
  );

  const deletedPatient = await deletePatient(patient.id);

  console.log(
    "15. deletePatient:",
    deletedPatient
  );
}

main()
  .catch((error) => {
    console.error("Test failed:", error);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });