import { Route, Routes } from 'react-router-dom';
import { Account } from './users/Account';
import { Auth } from './users/Auth';
import AppLayout from './layout/AppLayout';
import { RequireAuth, RequireRole } from './auth/guards';
import { ACCESS } from './auth/roles';

import Dashboard from './pages/dashboard/Dashboard';
import Forbidden from './pages/Forbidden';

import BookAppointment from './pages/guest/BookAppointment';
import MyPets from './pages/guest/MyPets';
import MyAppointments from './pages/guest/MyAppointments';

import FrontDeskToday from './pages/front-desk/FrontDeskToday';
import Customers from './pages/front-desk/Customers';

import Schedule from './pages/schedule/Schedule';

import ManageHome from './pages/manage/ManageHome';
import Staff from './pages/manage/Staff';
import Services from './pages/manage/Services';

// Each flow is one RequireRole block. Who can open it lives in ACCESS (auth/roles.js).
export default function App(){
    return(
        <Routes>
            <Route path="/" element={<Auth/>}/>
            <Route element={<RequireAuth />}>
                <Route element={<AppLayout />}>
                    {/* Any signed-in user */}
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/account/:pathname" element={<Account />} />
                    <Route path="/forbidden" element={<Forbidden />} />

                    {/* Guest: signed-in customers */}
                    <Route element={<RequireRole roles={ACCESS.guest} />}>
                        <Route path="/book" element={<BookAppointment />} />
                        <Route path="/pets" element={<MyPets />} />
                        <Route path="/appointments" element={<MyAppointments />} />
                    </Route>

                    {/* Front desk: /front-desk and pages under it */}
                    <Route path="/front-desk" element={<RequireRole roles={ACCESS.frontDesk} />}>
                        <Route index element={<FrontDeskToday />} />
                        <Route path="customers" element={<Customers />} />
                    </Route>

                    {/* Schedule */}
                    <Route element={<RequireRole roles={ACCESS.schedule} />}>
                        <Route path="/schedule" element={<Schedule />} />
                    </Route>

                    {/* Manage: /manage and pages under it */}
                    <Route path="/manage" element={<RequireRole roles={ACCESS.manage} />}>
                        <Route index element={<ManageHome />} />
                        <Route path="staff" element={<Staff />} />
                        <Route path="services" element={<Services />} />
                    </Route>
                </Route>
            </Route>
        </Routes>
    )
}
