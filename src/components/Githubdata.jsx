import { useEffect, useState } from "react";
import {GitHubCalendar} from "react-github-calendar";
import { FiCode, FiFolder, FiUserPlus, FiUsers } from "react-icons/fi";
import { SiGithub } from "react-icons/si";

export default function Githubdata() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetch("https://api.github.com/users/Aryan1309006")
      .then((res) => res.json())
      .then((data) => setUser(data));
  }, []);

  return (
    <section className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-7 md:py-5">
      {/* Heading */}
      <div className="flex items-center gap-3">
        <div className="p-3 rounded-2xl border border-cyan-500/30 bg-cyan-500/10">
          <SiGithub className="text-3xl text-cyan-400" />
        </div>

        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">
          GitHub Contributions
        </h2>
      </div>

      <hr className="my-6 border-slate-800" />

      {/* Calendar */}
    <div className="max-w-[90vw] md:min-w-full rounded-2xl border border-emerald-500/20 bg-[#0f172a] p-4 sm:p-6 overflow-x-hidden mx-auto">
  {/* <div className="">
  <div className="min-w-[720px] "> */}
    <GitHubCalendar
      username="Aryan1309006"
      colorScheme="dark"
      blockSize={12}
      blockMargin={2}
      fontSize={13}
      
    />
 

  <p className="mt-4 text-center text-xs text-gray-500 sm:hidden">
    ← Swipe horizontally to view the full calendar →
  </p>
</div>

      {/* Stats */}
    {user && (
  <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
    <StatCard
      title="Followers"
      value={user.followers}
      icon={<FiUsers />}
    />

    <StatCard
      title="Following"
      value={user.following}
      icon={<FiUserPlus />}
    />

    <StatCard
      title="Repositories"
      value={user.public_repos}
      icon={<FiFolder />}
    />

    
    <StatCard title="Projects" value="12+" icon={<FiCode />} />
  </div>
)}
    </section>
  );
}
function StatCard({ title, value, icon }) {
  return (
    <div className="rounded-xl border border-emerald-500/20 bg-[#0f172a] p-5 text-center transition-all duration-300 hover:border-cyan-400 hover:-translate-y-1">
      <div className="flex justify-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-cyan-500/10 border border-cyan-500/20">
          <span className="text-cyan-400 text-2xl">
            {icon}
          </span>
        </div>
      </div>

      <h3 className="mt-4 text-2xl sm:text-3xl font-bold text-white">
        {value}
      </h3>

      <p className="mt-2 text-sm text-gray-400">
        {title}
      </p>
    </div>
  );
}