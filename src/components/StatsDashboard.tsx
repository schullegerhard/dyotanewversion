import { StatsCard } from "./StatsCard";

export const StatsDashboard = () => {
  const statsData = [
    {
      title: "Total Project Delivered",
      value: "25+",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
        </svg>
      ),
      iconBgColor: "bg-indigo-100 text-indigo-500",
      chartPath: "M 0 30 C 20 10, 40 10, 60 20 S 80 35, 100 25 V 40 H 0 Z",
      gradientId: "blueGradient1",
      strokeColor: "#3B82F6",
    },
    {
      title: "Client Satisfaction",
      value: "100%",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      iconBgColor: "bg-green-100 text-green-500",
      chartPath: "M 0 10 L 25 12 L 50 8 L 75 11 L 100 10 V 40 H 0 Z",
      gradientId: "blueGradient2",
      strokeColor: "#3B82F6",
    },
    {
      title: "Countries Served",
      value: "5+",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2h8a2 2 0 002-2v-1a2 2 0 012-2h1.945M7.704 4.04a9 9 0 0110.592 0M7.704 4.04L7 4.74M7.704 4.04L8.5 7M16.296 4.04a9 9 0 00-10.592 0M16.296 4.04L17 4.74M16.296 4.04L15.5 7M12 21a9 9 0 00-9-9h18a9 9 0 00-9 9z" />
        </svg>
      ),
      iconBgColor: "bg-sky-100 text-sky-500",
      chartPath: "M 0 35 L 20 30 L 40 20 L 60 15 L 80 10 L 100 5 V 40 H 0 Z",
      gradientId: "blueGradient3",
      strokeColor: "#3B82F6",
    },
    {
      title: "Success Rate",
      value: "100%",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
        </svg>
      ),
      iconBgColor: "bg-teal-100 text-teal-500",
      chartPath: "M 0 8 L 20 12 L 40 8 L 60 11 L 80 9 L 100 10 V 40 H 0 Z",
      gradientId: "blueGradient4",
      strokeColor: "#3B82F6",
    },
  ];

  const recentProjects = [
    { name: "Agentic OS", icon: "M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4", bgColor: "bg-indigo-100", textColor: "text-indigo-500" },
    { name: "VoiceAi Agent", icon: "M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z", bgColor: "bg-blue-100", textColor: "text-blue-500" },
    { name: "CEO Dashboard", icon: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z", bgColor: "bg-fuchsia-100", textColor: "text-fuchsia-500" },
    { name: "AI CRM Dashboard", icon: "M16 8v8m-4-5v5m-4-2v2m-2 4h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z", bgColor: "bg-sky-100", textColor: "text-sky-500" },
    { name: "Lead Generation", icon: "M13 7h8m0 0v8m0-8l-8 8-4-4-6 6", bgColor: "bg-amber-100", textColor: "text-amber-500" },
    { name: "Cold Calling", icon: "M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z", bgColor: "bg-rose-100", textColor: "text-rose-500" },
    { name: "Real Estate Property Analysis", icon: "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6", bgColor: "bg-teal-100", textColor: "text-teal-500" },
    { name: "Post Meeting Scheduler", icon: "M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z", bgColor: "bg-cyan-100", textColor: "text-cyan-500" },
  ];

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      {/* Top Stats Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4">
        {statsData.map((stat, index) => (
          <StatsCard key={index} {...stat} />
        ))}
      </div>

      {/* Projects Delivered Per Month Chart */}
      <div className="mt-6 p-4 lg:p-5 rounded-lg shadow-md bg-background border border-border">
        <h2 className="text-lg font-bold text-gray-800 mb-3">Projects Delivered Per Month</h2>
        <div className="w-full h-48 lg:h-64 flex items-center justify-center">
          <svg width="100%" height="100%" viewBox="0 0 800 300" preserveAspectRatio="xMidYMid meet" className="max-w-full">
            {/* Y-axis labels */}
            <text x="15" y="40" fontSize="12" fill="#a0aec0">10</text>
            <line x1="40" y1="40" x2="780" y2="40" stroke="#e2e8f0" strokeDasharray="4"/>
            <text x="20" y="90" fontSize="12" fill="#a0aec0">8</text>
            <line x1="40" y1="90" x2="780" y2="90" stroke="#e2e8f0" strokeDasharray="4"/>
            <text x="20" y="140" fontSize="12" fill="#a0aec0">6</text>
            <line x1="40" y1="140" x2="780" y2="140" stroke="#e2e8f0" strokeDasharray="4"/>
            <text x="20" y="190" fontSize="12" fill="#a0aec0">4</text>
            <line x1="40" y1="190" x2="780" y2="190" stroke="#e2e8f0" strokeDasharray="4"/>
            <text x="20" y="240" fontSize="12" fill="#a0aec0">2</text>
            <line x1="40" y1="240" x2="780" y2="240" stroke="#e2e8f0" strokeDasharray="4"/>

            {/* X-axis labels */}
            <text x="80" y="280" fontSize="12" fill="#a0aec0">Jan</text>
            <text x="160" y="280" fontSize="12" fill="#a0aec0">Feb</text>
            <text x="240" y="280" fontSize="12" fill="#a0aec0">Mar</text>
            <text x="320" y="280" fontSize="12" fill="#a0aec0">Apr</text>
            <text x="400" y="280" fontSize="12" fill="#a0aec0">May</text>
            <text x="480" y="280" fontSize="12" fill="#a0aec0">Jun</text>
            <text x="560" y="280" fontSize="12" fill="#a0aec0">Jul</text>
            <text x="640" y="280" fontSize="12" fill="#a0aec0">Aug</text>
            <text x="720" y="280" fontSize="12" fill="#a0aec0">Sep</text>

            <defs>
              <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.2"/>
                <stop offset="100%" stopColor="#3B82F6" stopOpacity="0"/>
              </linearGradient>
            </defs>

            <path d="M 60 140 C 90 120, 110 100, 140 110 S 190 150, 220 140 S 260 120, 290 130 S 330 160, 360 130 S 400 90, 430 100 S 470 120, 500 110 S 540 100, 570 110 S 610 130, 640 120 S 680 100, 710 110 S 750 140, 780 130" fill="url(#areaGradient)" stroke="none"/>
            <path d="M 60 140 C 90 120, 110 100, 140 110 S 190 150, 220 140 S 260 120, 290 130 S 330 160, 360 130 S 400 90, 430 100 S 470 120, 500 110 S 540 100, 570 110 S 610 130, 640 120 S 680 100, 710 110 S 750 140, 780 130" fill="none" stroke="#3B82F6" strokeWidth="3"/>
            
            <circle cx="140" cy="110" r="5" fill="#3B82F6" stroke="white" strokeWidth="2"/>
            <circle cx="430" cy="100" r="5" fill="#3B82F6" stroke="white" strokeWidth="2"/>
          </svg>
        </div>
      </div>

      {/* Recent Projects & Status */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mt-6">
        {/* Recent Projects */}
        <div className="lg:col-span-2 p-4 lg:p-5 rounded-lg shadow-md bg-background border border-border">
          <div className="flex justify-between items-center mb-3">
            <h2 className="text-lg font-bold text-gray-800">Recent Projects</h2>
            <a href="#" className="text-indigo-500 hover:text-indigo-600 font-semibold text-sm">View All</a>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {recentProjects.map((project, index) => (
              <div key={index} className="flex items-center p-2 rounded-lg hover:bg-gray-50 transition-colors duration-200">
                <div className="p-2 rounded-[10px] bg-gradient-to-r from-[#B8D4FF] to-[#3B82F6] text-white shadow-[0_1px_2px_0_#B8C1E6_inset,0_0.707px_0.707px_-0.583px_rgba(46,64,128,0.35),0_1.807px_1.807px_-1.167px_rgba(46,64,128,0.34),0_3.622px_3.622px_-1.75px_rgba(46,64,128,0.33),0_6.866px_6.866px_-2.333px_rgba(46,64,128,0.30),0_13.647px_13.647px_-2.917px_rgba(46,64,128,0.26),0_30px_30px_-3.5px_rgba(46,64,128,0.15)] hover:opacity-90 transition-opacity mr-3">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d={project.icon} />
                  </svg>
                </div>
                <p className="text-sm font-semibold text-gray-700">{project.name}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Project Status */}
        <div className="p-4 lg:p-5 rounded-lg shadow-md bg-background border border-border flex flex-col items-center justify-center">
          <h2 className="text-lg font-bold text-gray-800 self-start mb-3">Project Status</h2>
          <div className="relative w-36 h-36 lg:w-40 lg:h-40 my-2">
            <svg className="w-full h-full" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="40" fill="none" stroke="#e5e7eb" strokeWidth="12"/>
              {/* Data Segments with blue gradient colors */}
              {/* Delivered: 25+ projects */}
              <circle cx="50" cy="50" r="40" fill="none" stroke="#3B82F6" strokeWidth="12" strokeDasharray="251.2" strokeDashoffset="25.12" transform="rotate(-90 50 50)"/>
              {/* Working: 3 projects */}
              <circle cx="50" cy="50" r="40" fill="none" stroke="#60A5FA" strokeWidth="12" strokeDasharray="251.2" strokeDashoffset="25.12" transform="rotate(248.4 50 50)"/>
              {/* Remaining: 1 project */}
              <circle cx="50" cy="50" r="40" fill="none" stroke="#93C5FD" strokeWidth="12" strokeDasharray="251.2" strokeDashoffset="8.792" transform="rotate(284.4 50 50)"/>
              <text x="50" y="55" textAnchor="middle" fontSize="20" fontWeight="bold" fill="#1f2937">29</text>
              <text x="50" y="70" textAnchor="middle" fontSize="10" fill="#6b7280">Total</text>
            </svg>
          </div>
          <div className="w-full text-left space-y-2">
            <div className="flex items-center">
              <span className="h-3 w-3 bg-[#3B82F6] rounded-full mr-3"></span>
              <span className="text-sm font-medium text-gray-600">Delivered: 25+</span>
            </div>
            <div className="flex items-center">
              <span className="h-3 w-3 bg-[#60A5FA] rounded-full mr-3"></span>
              <span className="text-sm font-medium text-gray-600">Working: 3</span>
            </div>
            <div className="flex items-center">
              <span className="h-3 w-3 bg-[#93C5FD] rounded-full mr-3"></span>
              <span className="text-sm font-medium text-gray-600">Remaining: 1</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
