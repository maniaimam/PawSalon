import PageHeader from '../../components/PageHeader';

export default function MyAppointments() {
  return (
    <div>
      <PageHeader
        title="My appointments"
        description="Upcoming and past visits."
      />
      <p className="text-sm text-gray-500">TODO: upcoming list, cancel/reschedule</p>
    </div>
  );
}
