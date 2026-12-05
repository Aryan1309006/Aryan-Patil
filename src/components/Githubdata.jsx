import { useEffect, useState } from "react";
import { GitHubCalendar } from "react-github-calendar";
import {
  FiCode,
  FiExternalLink,
  FiFolder,
  FiStar,
  FiUserPlus,
  FiUsers,
} from "react-icons/fi";
import { SiGithub } from "react-icons/si";

export default function Githubdata() {
  const [user, setUser] = useState(null);
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    const fetchGithubData = async () => {
      try {
        const [userResponse, reposResponse] = await Promise.all([
          fetch("https://api.github.com/users/Aryan1309006", {
            signal: controller.signal,
          }),
          fetch(
            "https://api.github.com/users/Aryan1309006/repos?sort=updated&per_page=100",
            { signal: controller.signal }
          ),
        ]);

        if (!userResponse.ok || !reposResponse.ok) {
          throw new Error("Failed to fetch GitHub data");
        }

        const [userData, reposData] = await Promise.all([
          userResponse.json(),
          reposResponse.json(),
        ]);

        setUser(userData);
        setRepos(
          reposData
            .filter((repo) => !repo.fork)
            .sort(
              (first, second) =>
                second.stargazers_count - first.stargazers_count
            )
            .slice(0,4 )
        );
      } catch (err) {
        if (err.name !== "AbortError") {
          console.error("GitHub API error:", err);
          setError("Unable to load GitHub data right now.");
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    };

    fetchGithubData();

    return () => controller.abort();
  }, []);

  return (
    <section id="github" className="w-full max-w-4xl mx-auto px-4 sm:px-6 py-8">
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
      <div className="w-full rounded-2xl border border-emerald-500/20 bg-[#0f172a] p-4 sm:p-6 overflow-x-auto">
        <div className="min-w-fit flex justify-center">
          <GitHubCalendar
            username="Aryan1309006"
            colorScheme="dark"
            blockSize={12}
            blockMargin={3}
            fontSize={13}
          />
        </div>

        <p className="mt-4 text-center text-xs text-gray-500 sm:hidden">
          ← Swipe horizontally to view the full calendar →
        </p>
      </div>

      {/* Stats */}
      {user && (
        <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          <StatCard
            title="Followers"
            value={user.followers ?? 0}
            icon={<FiUsers />}
          />

          <StatCard
            title="Following"
            value={user.following ?? 0}
            icon={<FiUserPlus />}
          />

          <StatCard
            title="Repositories"
            value={user.public_repos ?? 0}
            icon={<FiFolder />}
          />

          <StatCard
            title="Top Repositories"
            value={repos.length}
            icon={<FiCode />}
          />
        </div>
      )}

      <div className="mt-8">
        <h3 className="mb-4 text-xl font-semibold text-slate-100">
          Popular Repositories
        </h3>

        {loading ? (
          <div className="rounded-2xl border border-slate-800 bg-[#0f172a] p-6 text-center text-sm text-gray-400">
            Loading repositories...
          </div>
        ) : error ? (
          <div className="rounded-2xl border border-red-500/20 bg-red-500/10 p-6 text-center text-sm text-red-400">
            {error}
          </div>
        ) : repos.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {repos.map((repo) => (
              <article
                key={repo.id}
                className="flex h-full flex-col rounded-xl border border-slate-800 bg-[#0f172a] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400"
              >
                <div className="flex items-start justify-between gap-3">
                  <h4 className="break-all font-semibold text-slate-100">
                    {repo.name}
                  </h4>
                  <a
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${repo.name} on GitHub`}
                    className="shrink-0 text-gray-400 transition hover:text-cyan-400"
                  >
                    <FiExternalLink className="text-lg" />
                  </a>
                </div>

                {repo.description && (
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-gray-400">
                    {repo.description}
                  </p>
                )}

                <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-gray-400">
                  {repo.language && (
                    <span className="flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-cyan-400" />
                      {repo.language}
                    </span>
                  )}
                  <span className="flex items-center gap-1.5">
                    <FiStar className="text-yellow-400" />
                    {repo.stargazers_count}
                  </span>
                  <span>{repo.private ? "Private" : "Public"}</span>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-slate-800 bg-[#0f172a] p-6 text-center text-sm text-gray-400">
            No public repositories found.
          </div>
        )}
      </div>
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
