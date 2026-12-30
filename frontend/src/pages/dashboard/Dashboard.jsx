import { useAuth } from '../../auth/AuthProvider';
import { useState } from 'react';

const sampleAppointments = [
  {
    id: 1,
    timeRange: '9:00 to 10:00',
    dogName: 'Dog 1',
    breed: 'Breed',
    ownerName: 'Owner',
    serviceName: 'Service',
    groomerName: 'Groomer 1',
    status: 'Booked',
    hasAllergies: true,
  },
  {
    id: 2,
    timeRange: '10:00 to 11:30',
    dogName: 'Dog 2',
    breed: 'Breed',
    ownerName: 'Owner',
    serviceName: 'Service',
    groomerName: 'Groomer 2',
    status: 'In Progress',
    hasAllergies: false,
  },
  {
    id: 3,
    timeRange: '1:00 to 2:00',
    dogName: 'Dog 3',
    breed: 'Breed',
    ownerName: 'Owner',
    serviceName: 'Service',
    groomerName: 'Groomer 1',
    status: 'Completed',
    hasAllergies: false,
  },
];

const statusOptions = ['Booked', 'In Progress', 'Completed', 'Cancelled', 'No-Show'];


export default function Dashboard() {
  const { role } = useAuth();
  const [appointments, setAppointments] = useState(sampleAppointments);
  const [selectedGroomer, setSelectedGroomer] = useState('All groomers');
  const [dayOffset, setDayOffset] = useState(0);

    const groomerNames = [
    'All groomers',
    ...new Set(appointments.map((appointment) => appointment.groomerName)),
  ];

  const visibleAppointments = appointments.filter(
    (appointment) =>
      selectedGroomer === 'All groomers' || appointment.groomerName === selectedGroomer
  );

  const handleStatusChange = (appointmentId, newStatus) => {
    setAppointments((currentAppointments) =>
      currentAppointments.map((appointment) =>
        appointment.id === appointmentId
          ? { ...appointment, status: newStatus }
          : appointment
      )
    );
  };

  const displayedDate = new Date();
  displayedDate.setDate(displayedDate.getDate() + dayOffset);

  if (!role) {
    return (
      <section className="max-w-xl bg-white border border-[#DCE4E1] rounded-xl p-6">
        <h2 className="text-[24px] font-extrabold">New account</h2>
        <p className="text-[#5B6C68] mt-2">
          Your account is waiting for an admin to assign your role. Please reach out to your admin.
        </p>
      </section>
    );
  }

  return (
    <section className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-[28px] font-extrabold">Daily schedule</h2>
          <p className="text-[#5B6C68]">{displayedDate.toDateString()}</p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setDayOffset(dayOffset - 1)}
            className="border border-[#C3D0CC] bg-white rounded-lg px-3 py-2 text-sm font-semibold"
          >
            Previous
          </button>
          <button
            type="button"
            onClick={() => setDayOffset(0)}
            className="border border-[#C3D0CC] bg-white rounded-lg px-3 py-2 text-sm font-semibold"
          >
            Today
          </button>
          <button
            type="button"
            onClick={() => setDayOffset(dayOffset + 1)}
            className="border border-[#C3D0CC] bg-white rounded-lg px-3 py-2 text-sm font-semibold"
          >
            Next
          </button>
          {groomerNames.map((groomerName) => (
            <button
              key={groomerName}
              type="button"
              onClick={() => setSelectedGroomer(groomerName)}
              className={
                selectedGroomer === groomerName
                  ? 'border border-[#1E5F59] bg-[#2B7A73] text-white rounded-lg px-3 py-2 text-sm font-semibold'
                  : 'border border-[#C3D0CC] bg-white rounded-lg px-3 py-2 text-sm font-semibold'
              }
            >
              {groomerName}
            </button>
          ))}

        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {statusOptions.map((statusOption) => (
          <span
            key={statusOption}
            className="rounded-full bg-[#E1F0ED] text-[#1E5F59] px-3 py-1 text-sm font-semibold"
          >
            {statusOption}:{' '}
            {appointments.filter((appointment) => appointment.status === statusOption).length}
          </span>
        ))}
      </div>

      <div className="bg-white border border-[#DCE4E1] rounded-xl divide-y divide-[#DCE4E1]">
        {visibleAppointments.map((appointment) => (
          <div key={appointment.id} className="flex flex-wrap items-center gap-4 px-5 py-4">
            <span className="font-semibold w-32">{appointment.timeRange}</span>
            <div className="flex-1 min-w-[180px]">
              <p className="font-bold">
                {appointment.dogName} · {appointment.breed}
                {appointment.hasAllergies && (
                  <span className="ml-2 rounded-full bg-[#FDECEA] text-[#B2382E] px-2 py-0.5 text-xs font-bold">
                    Allergies
                  </span>
                )}
              </p>
              <p className="text-sm text-[#5B6C68]">
                {appointment.serviceName} · {appointment.ownerName} · {appointment.groomerName}
              </p>
            </div>
            <select
              value={appointment.status}
              onChange={(event) => handleStatusChange(appointment.id, event.target.value)}
              className="border border-[#C3D0CC] bg-white rounded-lg px-3 py-2 text-sm font-semibold"
            >
              {statusOptions.map((statusOption) => (
                <option key={statusOption} value={statusOption}>
                  {statusOption}
                </option>
              ))}
            </select>
          </div>
        ))}

        {visibleAppointments.length === 0 && (
          <p className="px-5 py-8 text-center text-[#5B6C68]">No appointments blah blah.</p>
        )}
      </div>
    </section>
  );
}