import React, { Suspense, useState } from "react";
import { useLoaderData } from "react-router";
import OurApp from "../OurApp/OurApp";

const AllApps = () => {
    const appsData = useLoaderData();
    const [searchTerm, setSearchTerm] = useState("");

    const filteredApps = appsData.filter((app) =>
        app.title.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="mt-10 px-4 md:mr-6">
            <div className="flex flex-col md:flex-row justify-between items-center">
                <h2 className="text-3xl font-bold text-center mb-4"> Total {filteredApps.length} Apps Found {" "}</h2>

                <div className="flex justify-center mb-6">
                    <input
                        type="text"
                        placeholder="Search apps by title..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="px-4 py-2 border rounded-l-md w-64 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                    <button
                        onClick={() => { }}
                        className="px-4 py-2 bg-[#632ee3] text-white rounded-r-md hover:bg-[#9f62f2] transition"
                    >
                        Search
                    </button>
                </div>
            </div>

            <Suspense fallback={<span>Loading apps...</span>}>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mt-5 p-3 md:max-w-[2500px] mx-auto">
                    {filteredApps.map((app) => (
                        <OurApp key={app.id} singleAppData={app}></OurApp>
                    ))}
                </div>
            </Suspense>
        </div>
    );
};

export default AllApps;
