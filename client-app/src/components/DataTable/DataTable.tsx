import * as React from 'react';
import type { urlData } from '../../interface/urlData';
import { Link } from 'react-router-dom';
import { serverUrl } from '../../helpers/Constants';
import axios from 'axios';

interface IDataTableProps {
    data: urlData[];
    // To implement the professional State-Lifting framework later, 
    // the parent component can use this trigger to re-fetch arrays seamlessly.
    onRefresh?: () => void; 
}

const DataTable: React.FunctionComponent<IDataTableProps> = (props) => {
    const { data, onRefresh } = props;
    console.log("Data in DataTable is :", data);

    // 1. Structural Copy Handler
    const handleCopy = async (shortCode: string) => {
        try {
            await navigator.clipboard.writeText(`${serverUrl}/shortUrl/${shortCode}`);
            alert("Link copied to clipboard!"); 
        } catch (err) {
            console.error("Failed to copy:", err);
        }
    };

    // 2. Structural Delete Handler
    const handleDelete = async (id: string) => {
        if (window.confirm("Are you sure you want to permanently delete this link?")) {
            try {
                await axios.delete(`${serverUrl}/shortUrl/${id}`);
                alert("Link deleted successfully!");
                // Triggers structural array reload on parent wrapper if prop is supplied
                if (onRefresh) {
                    onRefresh();
                } else {
                    // Fallback reminder log for developer reference
                    console.warn("Delete successful. Implement parent state update to clear row from UI.");
                }
            } catch (err) {
                console.error("Failed to delete record:", err);
            }
        }
    };

    const renderTableData = () => {
        if (!data || data.length === 0) {
            return (
                <tr>
                    <td colSpan={4} className="px-6 py-10 text-center text-sm font-medium text-gray-400 bg-gray-800">
                        No shortened URLs available yet. Paste a link above to get started!
                    </td>
                </tr>
            );
        }

        return data.map((item) => {
            return (
                <tr 
                    key={item._id} 
                    className="border-b border-gray-700 bg-gray-800 text-gray-200 transition-colors duration-150 hover:bg-gray-700 hover:text-white"
                >
                    {/* Full URL Column with truncation safeguard */}
                    <td className="px-6 py-4 font-normal text-sm max-w-xs truncate">
                        <Link 
                            to={item.fullUrl} 
                            target="_blank" 
                            rel="noreferrer noopener"
                            className="hover:text-blue-400 hover:underline transition-colors duration-100"
                            title={item.fullUrl}
                        >
                            {item.fullUrl}
                        </Link>
                    </td>

                    {/* Short URL Column */}
                    <td className="px-6 py-4 font-medium text-sm text-blue-400">
                        <Link 
                            to={`${serverUrl}/shortUrl/${item.shortUrl}`} 
                            target="_blank" 
                            rel="noreferrer noopener"
                            className="hover:underline hover:text-blue-300 transition-colors duration-100"
                        >
                            {item.shortUrl}
                        </Link>
                    </td>

                    {/* Clicks Badge Column */}
                    <td className="px-6 py-4 text-sm font-semibold">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-900 text-gray-300 border border-gray-600">
                            {item.clicks} clicks
                        </span>
                    </td>

                    {/* Operational Actions Column */}
                    <td className="px-6 py-4 text-sm">
                        <div className="flex items-center gap-4 text-gray-400">
                            {/* Copy Action Button */}
                            <button 
                                onClick={() => handleCopy(item.shortUrl)}
                                className="hover:text-blue-400 cursor-pointer p-1 rounded transition-colors duration-150 hover:bg-gray-900/40 outline-none" 
                                title="Copy Short Link"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-5">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 0 0 2.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 0 0-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75 2.25 2.25 0 0 0-.1-.664m-5.8 0A2.251 2.251 0 0 1 13.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25ZM6.75 12h.008v.008H6.75V12Zm0 3h.008v.008H6.75V15Zm0 3h.008v.008H6.75V18Z" />
                                </svg>
                            </button>

                            {/* Delete Action Button */}
                            <button 
                                onClick={() => handleDelete(item._id)}
                                className="hover:text-red-400 cursor-pointer p-1 rounded transition-colors duration-150 hover:bg-gray-900/40 outline-none" 
                                title="Delete Record"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-5">
                                    <path fillRule="evenodd" d="M16.5 4.478v.227a48.816 48.816 0 0 1 3.878.512.75.75 0 1 1-.256 1.478l-.209-.035-1.005 13.07a3 3 0 0 1-2.991 2.77H8.084a3 3 0 0 1-2.991-2.77L4.087 6.66l-.209.035a.75.75 0 0 1-.256-1.478A48.567 48.567 0 0 1 7.5 4.705v-.227c0-1.564 1.213-2.9 2.816-2.951a52.662 52.662 0 0 1 3.369 0c1.603.051 2.815 1.387 2.815 2.951Zm-6.136-1.452a51.196 51.196 0 0 1 3.273 0C14.39 3.05 15 3.684 15 4.478v.113a49.488 49.488 0 0 0-6 0v-.113c0-.794.609-1.428 1.364-1.452Zm-.355 5.945a.75.75 0 1 0-1.5.058l.347 9a.75.75 0 1 0 1.499-.058l-.346-9Zm5.48.058a.75.75 0 1 0-1.498-.058l-.347 9a.75.75 0 0 0 1.5.058l.345-9Z" clipRule="evenodd" />
                                </svg>
                            </button>
                        </div>
                    </td>
                </tr>
            );
        });
    };

    return (
        <div className="container mx-auto px-4 py-2">
            <div className="relative overflow-hidden border border-gray-700 shadow-md sm:rounded-xl">
                <table className="w-full table-fixed text-sm text-left text-gray-300">
                    <thead className="text-xs uppercase text-gray-400 bg-gray-900/80 border-b border-gray-700">
                        <tr>
                            <th scope="col" className="px-6 py-4.5 w-5/12 tracking-wider font-semibold">Full URL</th>
                            <th scope="col" className="px-6 py-4.5 w-3/12 tracking-wider font-semibold">Short Code</th>
                            <th scope="col" className="px-6 py-4.5 w-2/12 tracking-wider font-semibold">Usage</th>
                            <th scope="col" className="px-6 py-4.5 w-2/12 tracking-wider font-semibold">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-700">
                        {renderTableData()}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default DataTable;
