import React, { useEffect, useState } from 'react';
import { useAuth } from '../../../context/AuthContext';
import { baseUrl } from '../../../common/constant';
import axios from 'axios';
import Skeleton from '../../common/Skeletion';

const HomeTab = () => {
    const [userCount, setUserCount] = useState<number>(0);
    const [qrCodeCount, setQrCodeCount] = useState<number>(0);
    const [qrCodeScans, setQrCodeScans] = useState<number>(0);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const { token } = useAuth();

    const fetchUsers = async () => {
        try {
            const { data } = await axios.get(
                `${baseUrl}/user/allWithoutDummies`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            setUserCount(data.count);
        } catch (err) {
            console.error(err);
            setError("Failed to fetch users.");
        }
    };

    const fetchQrCodes = async () => {
        try {
            const { data } = await axios.get(
                `${baseUrl}/qrcodes/all`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            setQrCodeCount(data.count);
        } catch (err) {
            console.error(err);
            setError("Failed to fetch QR Codes.");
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
        const fetchAll = async () => {
            try {
                setLoading(true);

                await Promise.all([
                    fetchUsers(),
                    fetchQrCodes(),
                    fetchScans(),
                ]);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchAll();
    }, []);

    if (error) {
        return (
            <div className="text-red-500 font-medium">
                {error}
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-6">
            {/* USERS */}
            <div className="bg-white rounded-2xl shadow-sm p-5 md:p-6">
                <p className="text-sm md:text-base text-gray-700 font-medium">
                    TOTAL USERS
                </p>

                {loading ? (
                    <Skeleton className="h-12 w-32 mt-4" />
                ) : (
                    <p className="text-3xl md:text-5xl mt-4 font-bold text-black">
                        {userCount}
                    </p>
                )}
            </div>

            {/* QR CODES */}
            <div className="bg-white rounded-2xl shadow-sm p-5 md:p-6">
                <p className="text-sm md:text-base text-gray-700 font-medium">
                    TOTAL QR CODES
                </p>

                {loading ? (
                    <Skeleton className="h-12 w-32 mt-4" />
                ) : (
                    <p className="text-3xl md:text-5xl mt-4 font-bold text-black">
                        {qrCodeCount}
                    </p>
                )}
            </div>

            {/* SCANS */}
            <div className="bg-white rounded-2xl shadow-sm p-5 md:p-6 sm:col-span-2 xl:col-span-1">
                <p className="text-sm md:text-base text-gray-700 font-medium">
                    TOTAL SCANS
                </p>

                {loading ? (
                    <Skeleton className="h-12 w-32 mt-4" />
                ) : (
                    <p className="text-3xl md:text-5xl mt-4 font-bold text-black">
                        {qrCodeScans}
                    </p>
                )}
            </div>
        </div>
    );
};

export default HomeTab;