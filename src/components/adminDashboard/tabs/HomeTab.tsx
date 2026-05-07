import React, { useEffect, useState } from 'react'
import { useAuth } from '../../../context/AuthContext';
import { baseUrl } from '../../../common/constant';
import axios from 'axios';

const HomeTab = () => {
    const [userCount, setUserCount] = useState<any>(0);
    const [qrCodeCount, setQrCodeCount] = useState<any>(0);
    const [qrCodeScans, setQrCodeScans] = useState<any>(0);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const { token } = useAuth()

    const fetchUsers = async () => {
        try {
            setLoading(true);
            const { data } = await axios.get(`${baseUrl}/user/allWithoutDummies`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });
            setUserCount(data.count);
        } catch (err) {
            console.error(err);
            setError("Failed to fetch users.");
        } finally {
            setLoading(false);
        }
    };

    const fetchQrCodes = async () => {
        try {
            setLoading(true);
            const { data } = await axios.get(`${baseUrl}/qrcodes/all`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });
            setQrCodeCount(data.count);
        } catch (err) {
            console.error(err);
            setError("Failed to fetch users.");
        } finally {
            setLoading(false);
        }
    };

    const fetchScans = async () => {
        try {
            const { data } = await axios.get(
                `${baseUrl}/scan/getAllScansWithoutDummy`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            setQrCodeScans(data.total);
        } catch (err) {
            console.error(err);
            setError("Failed to fetch scans.");
        }
    };

    useEffect(() => {
        fetchUsers();
        fetchQrCodes();
        fetchScans();
    }, []);
    return (
        <div className='grid grid-cols-3 gap-6'>
            <div className="row-span-2 bg-white rounded-xl shadow p-4 md:p-6">
                <p className="text-xl sm:text-2xl font-semibold">TOTAL USERS</p>
                <p className="text-4xl sm:text-6xl mt-2 font-bold">{userCount}</p>
            </div>
            <div className="row-span-2 bg-white rounded-xl shadow p-4 md:p-6">
                <p className="text-xl sm:text-2xl font-semibold">TOTAL QR CODES</p>
                <p className="text-4xl sm:text-6xl mt-2 font-bold">{qrCodeCount}</p>
            </div>
             <div className="row-span-2 bg-white rounded-xl shadow p-4 md:p-6">
                <p className="text-xl sm:text-2xl font-semibold">TOTAL Scans</p>
                <p className="text-4xl sm:text-6xl mt-2 font-bold">{qrCodeScans}</p>
            </div>
        </div>
    )
}

export default HomeTab