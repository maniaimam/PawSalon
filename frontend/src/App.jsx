import { Route, Routes } from 'react-router-dom';
import { Account } from './users/Account';
import { Auth } from './users/Auth';
import Dashboard from './dashboard/Dashboard';

export default function App(){
    return(
        <Routes>
            <Route path="/" element={<Auth/>}/>
            <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
    )
}