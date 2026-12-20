import { Link } from 'react-router-dom';
import PageHeader from '../../components/PageHeader';

// Index page for /manage. Links to the pages nested under it in App.jsx.
export default function ManageHome() {
  return (
    <div>
      <PageHeader title="Manage" description="Salon settings for managers." />
      <ul className="flex flex-col gap-2 text-sm">
        <li><Link to="staff" className="underline">Staff</Link></li>
        <li><Link to="services" className="underline">Services</Link></li>
      </ul>
    </div>
  );
}
