import Button from "@/src/components/Button";

export default function Dashboard() {
  return (
    <div className="min-h-screen pt-24 pb-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
            <p className="mt-2 text-gray-600">Welcome back, Alex. Here is your activity.</p>
          </div>
          <Button variant="outline" className="bg-white">Edit Profile</Button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center hover:shadow-md transition-shadow">
            <div className="w-14 h-14 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 mr-5">
              <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">Applied Jobs</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">12</p>
            </div>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center hover:shadow-md transition-shadow">
            <div className="w-14 h-14 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600 mr-5">
              <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"></path></svg>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">Saved Jobs</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">5</p>
            </div>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center hover:shadow-md transition-shadow">
            <div className="w-14 h-14 bg-purple-50 rounded-2xl flex items-center justify-center text-purple-600 mr-5">
              <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path></svg>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">Profile Views</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">48</p>
            </div>
          </div>
        </div>

        {/* Activity List */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="px-6 py-5 border-b border-gray-100 bg-gray-50/50 flex justify-between items-center">
            <h3 className="font-bold text-gray-900 text-lg">Recent Applications</h3>
            <Button variant="ghost" size="sm">View All</Button>
          </div>
          <ul className="divide-y divide-gray-100">
            {[
              { role: "Senior React Developer", company: "Google", date: "Oct 24, 2026", status: "In Review", statusColor: "text-blue-700 bg-blue-50 border-blue-200" },
              { role: "Frontend Engineer", company: "Spotify", date: "Oct 20, 2026", status: "Interview", statusColor: "text-emerald-700 bg-emerald-50 border-emerald-200" },
              { role: "UI Designer", company: "Netflix", date: "Oct 15, 2026", status: "Rejected", statusColor: "text-red-700 bg-red-50 border-red-200" },
            ].map((app, i) => (
              <li key={i} className="p-6 hover:bg-gray-50/80 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-gray-100 border border-gray-200 rounded-xl flex items-center justify-center font-bold text-gray-600 mr-4 text-xl">
                    {app.company.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-lg">{app.role}</h4>
                    <p className="text-sm text-gray-500 mt-1 font-medium">{app.company} &bull; Applied {app.date}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between sm:justify-end w-full sm:w-auto">
                  <span className={`px-4 py-1.5 rounded-full text-xs font-bold border ${app.statusColor}`}>
                    {app.status}
                  </span>
                  <Button variant="ghost" size="sm" className="ml-4 hover:bg-gray-200">Details</Button>
                </div>
              </li>
            ))}
          </ul>
        </div>

      </div>
    </div>
  );
}