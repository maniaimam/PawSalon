import PageHeader from '../../components/PageHeader';

export default function MyPets() {
  return (
    <div>
      <PageHeader
        title="My pets"
        description="Your dogs and their grooming notes."
      />
      <p className="text-sm text-gray-500">TODO: list pets, add/edit pet form</p>
    </div>
  );
}
