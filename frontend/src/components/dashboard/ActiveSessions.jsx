import { SessionCardsSkeleton } from "../loading/Skeletons";
import {
  ArrowRightIcon,
  Code2Icon,
  CrownIcon,
  VideoIcon,
  UsersIcon,
  RadioIcon,
  LoaderIcon,
  CircleAlertIcon,
  RefreshCwIcon,
} from "lucide-react";
import { Link } from "react-router";
import { getDifficultyBadgeClass } from "../../lib/utils";

function ActiveSessions({ sessions, isLoading, error, isRetrying, onRetry, isUserInSession }) {
  return (
    <div className="studio-panel card bg-base-100">
      <div className="card-body">
        {/* HEADERS SECTION */}
        <div className="flex items-center justify-between mb-6">
          {/* TITLE AND ICON */}
          <div className="flex items-center gap-3">
            <div className="workspace-icon workspace-icon-live size-9">
              <RadioIcon className="size-5" />
            </div>
            <h2 className="text-2xl font-black">Live sessions</h2>
          </div>

          <div className="flex items-center gap-2">
            <div className="size-2 bg-success rounded-full" />
            <span className="text-sm font-medium text-success">{isLoading || error ? "..." : sessions.length} active</span>
          </div>
        </div>

        {/* SESSIONS LIST */}
        <div className="space-y-3 h-[min(400px,55dvh)] overflow-y-auto pr-2">
          {isLoading ? (
            <SessionCardsSkeleton />
          ) : error ? (
            <div role="alert" className="flex flex-col items-center justify-center gap-3 py-14 text-center">
              <CircleAlertIcon className="size-9 text-error" aria-hidden="true" />
              <p className="max-w-sm text-sm text-base-content/70">{error}</p>
              <button className="btn btn-outline btn-sm gap-2" onClick={onRetry} disabled={isRetrying}>
                {isRetrying ? <LoaderIcon className="size-4 animate-spin" /> : <RefreshCwIcon className="size-4" />}
                Retry
              </button>
            </div>
          ) : sessions.length > 0 ? (
            sessions.map((session) => (
              <div
                key={session._id}
                className="card bg-base-200"
              >
                <div className="flex flex-wrap items-center justify-between gap-4 p-4">
                  {/* LEFT SIDE */}
                  <div className="flex items-center gap-3 min-w-0 basis-full sm:basis-0 sm:flex-1">
                    <div className="workspace-icon relative size-14">
                      <Code2Icon className="size-7" aria-hidden="true" />
                      <div className="absolute -top-1 -right-1 size-4 bg-success rounded-full border-2 border-base-100" />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        <h3 className="font-bold text-lg break-words">{session.problem}</h3>
                        <span
                          className={`badge badge-sm ${getDifficultyBadgeClass(
                            session.difficulty
                          )}`}
                        >
                          {session.difficulty.slice(0, 1).toUpperCase() +
                            session.difficulty.slice(1)}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 text-sm opacity-80">
                        <div className="flex items-center gap-1.5">
                          <CrownIcon className="size-4" />
                          <span className="font-medium">{session.host?.name}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <UsersIcon className="size-4" />
                          <span className="text-xs">{session.participant ? "2/2" : "1/2"}</span>
                        </div>
                        {session.participant && !isUserInSession(session) ? (
                          <span className="badge badge-error badge-sm">FULL</span>
                        ) : (
                          <span className="badge badge-success badge-sm">OPEN</span>
                        )}
                      </div>
                    </div>
                  </div>

                  {session.participant && !isUserInSession(session) ? (
                    <button className="btn btn-disabled btn-sm">Full</button>
                  ) : (
                    <Link to={`/session/${session._id}`} className="btn btn-primary btn-sm gap-2">
                      {isUserInSession(session) ? "Rejoin" : "Join"}
                      <ArrowRightIcon className="size-4" />
                    </Link>
                  )}
                </div>
              </div>
            ))
          ) : (
            <div className="studio-empty text-center">
              <div className="workspace-icon size-16 mx-auto mb-4">
                <VideoIcon className="size-8" />
              </div>
              <p className="text-lg font-semibold opacity-70 mb-1">No active sessions</p>
              <p className="text-sm opacity-50">Be the first to create one!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
export default ActiveSessions;
