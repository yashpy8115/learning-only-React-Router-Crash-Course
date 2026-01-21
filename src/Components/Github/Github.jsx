import React from "react";
import { useLoaderData } from "react-router-dom";

export default function Github() {
  const data = useLoaderData();

  return (
    <div className="py-16 bg-gray-50">
      <div className="container m-auto px-6 text-gray-600 md:px-12 xl:px-6">
        <div className="mb-12 space-y-2 text-center">
          <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">
            GitHub Profile
          </h2>
          <p className="lg:mx-auto lg:w-6/12 text-gray-600">
            Real-time data fetched from GitHub API
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Profile Card */}
          <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
            <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
              <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-orange-500">
                <img 
                  src={data.avatar_url} 
                  alt="Git picture" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1 text-center md:text-left">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{data.name || "User"}</h3>
                <p className="text-gray-600 mb-4">@{data.login}</p>
                <p className="text-gray-700 mb-4">
                  {data.bio || "No bio available."}
                </p>
                <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-orange-700">{data.public_repos}</p>
                    <p className="text-sm text-gray-600">Repositories</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-orange-700">{data.followers}</p>
                    <p className="text-sm text-gray-600">Followers</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-orange-700">{data.following}</p>
                    <p className="text-sm text-gray-600">Following</p>
                  </div>
                </div>
              </div>
            </div>
            
             <div className="mt-8 text-center text-gray-500 text-sm">
                Location: {data.location || "Not specified"}
             </div>
          </div>
          
           <div className="text-center">
            <a
              href={data.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-gray-900 hover:bg-gray-800 text-white font-medium py-3 px-6 rounded-lg transition duration-200"
            >
              View Full GitHub Profile
            </a>
          </div>

        </div>
      </div>
    </div>
  );
}

export const githubInfoLoader = async () => {
    const response = await fetch('https://api.github.com/users/hiteshchoudhary')
    return response.json()
}
