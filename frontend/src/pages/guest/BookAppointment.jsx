import PageHeader from '../../components/PageHeader';

export default function BookAppointment() {
  return (
    <div>
      <PageHeader
        title="Book an appointment"
        description="Pick a pet, a service and a time."
      />
      <p className="text-sm text-gray-500">TODO: service picker, time slots, confirm button</p>
    </div>
  );
}
