import { Route, Routes } from 'react-router-dom';
import { Account } from './users/Account';
import { Auth } from './users/Auth';
import Dashboard from './dashboard/Dashboard';
import AppLayout from './layout/AppLayout';
import Forbidden from './pages/Forbidden';
import Placeholder from './pages/Placeholder';
import { RequireAuth, RequireRole } from './auth/guards';
import { ACCESS } from './auth/roles';

export default function App(){
    return(
        <Routes>
            <Route path="/" element={<Auth/>}/>
            <Route element={<RequireAuth />}>
                <Route element={<AppLayout />}>
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/account/:pathname" element={<Account />} />
                    <Route path="/forbidden" element={<Forbidden />} />

                    <Route element={<RequireRole roles={ACCESS.book} />}>
                        <Route path="/book" element={<Placeholder title="Book an appointment" />} />
                    </Route>

                    <Route element={<RequireRole roles={ACCESS.frontDesk} />}>
                        <Route path="/front-desk" element={<Placeholder title="Front desk" />} />
                    </Route>

                    <Route element={<RequireRole roles={ACCESS.schedule} />}>
                        <Route path="/schedule" element={<Placeholder title="Staff schedule" />} />
                    </Route>

                    <Route element={<RequireRole roles={ACCESS.manage} />}>
                        <Route path="/manage" element={<Placeholder title="Manage staff" />} />
                    </Route>
                </Route>
            </Route>
        </Routes>
    )
}
