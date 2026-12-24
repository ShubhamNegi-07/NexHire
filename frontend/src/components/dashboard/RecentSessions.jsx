import { SessionCardsSkeleton } from "../loading/Skeletons";
import { useRef } from "react";
import { useClearMyHistory } from "../../hooks/useSessions";
import { AlertCircle, Code2, Clock, Users, History, Loader, RefreshCw } from "lucide-react";
import { getDifficultyBadgeClass } from "../../lib/utils";
import { formatDistanceToNow } from "date-fns";

function RecentSessions({ sessions, isLoading, error, isRetrying, onRetry }) {
  const dialog = useRef(null);
  const clear = useClearMyHistory();
  return (
    <div className="studio-panel card bg-base-100">
      <div className="card-body">
        <div className="flex flex-wrap items-center gap-3 mb-6">
          <div className="workspace-icon size-9">
            <Clock className="size-5" />
          </div>
          <h2 className="text-2xl font-black">Session history</h2>
          {sessions.length > 0 && (
            <button className="btn btn-ghost btn-sm ml-auto" onClick={() => dialog.current.showModal()}>
              Clear history
            </button>
          )}
          <dialog className="room-picker" ref={dialog} aria-labelledby="clear-history-title"
            onCancel={event => { if (clear.isPending) event.preventDefault(); }}>
            <header><h2 id="clear-history-title">Clear session history?</h2></header>
            <div className="picker-body">
              <p>This removes all completed sessions from your dashboard. Other participants keep their history.</p>
              <div className="modal-action">
                <button autoFocus className="btn btn-ghost" disabled={clear.isPending} onClick={() => dialog.current.close()}>Cancel</button>
                <button className="btn btn-error" disabled={clear.isPending}
                  onClick={() => clear.mutate(undefined, { onSuccess: () => dialog.current?.close() })}>
                  {clear.isPending ? "Clearing..." : "Clear history"}
                </button>
              </div>
            </div>
          </dialog>
        </div>

        <div className="grid grid-cols-1 content-start gap-4 h-[min(400px,55dvh)] overflow-y-auto">
          {isLoading ? (
            <SessionCardsSkeleton history />
          ) : error ? (
            <div role="alert" className="col-span-full flex flex-col items-center justify-center gap-3 py-14 text-center">
              <AlertCircle className="size-9 text-error" aria-hidden="true" />
              <p className="max-w-sm text-sm text-base-content/70">{error}</p>
              <button className="btn btn-outline btn-sm gap-2" onClick={onRetry} disabled={isRetrying}>
                {isRetrying ? <Loader className="size-4 animate-spin" /> : <RefreshCw className="size-4" />}
                Retry
              </button>
            </div>
          ) : sessions.length > 0 ? (
            sessions.map((session) => (
              <div
                key={session._id}
                className={`card relative ${
                  session.status === "active"
                    ? "bg-success/10 border-success/30 hover:border-success/60"
                    : "bg-base-200 border-base-300 hover:border-primary/30"
                }`}
              >
                {session.status === "active" && (
                  <div className="self-end mt-3 mr-3">
                    <div className="badge badge-success gap-1">
                      <div className="w-1.5 h-1.5 bg-success rounded-full animate-pulse" />
                      ACTIVE
                    </div>
                  </div>
                )}

                <div className="card-body p-5">
                  <div className="flex items-start gap-3 mb-4">
                    <div
                      className={`workspace-icon size-12 ${
                        session.status === "active"
                          ? "workspace-icon-live"
                          : ""
                      }`}
                    >
                      <Code2 className="size-6" aria-hidden="true" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-base mb-1 break-words">{session.problem}</h3>
                      <span
                        className={`badge badge-sm ${getDifficultyBadgeClass(session.difficulty)}`}
                      >
                        {session.difficulty}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-2 text-sm opacity-80 mb-4">
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      <span>
                        {formatDistanceToNow(new Date(session.createdAt), {
                          addSuffix: true,
                        })}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4" />
                      <span>
                        {session.participant ? "2" : "1"} participant
                        {session.participant ? "s" : ""}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-base-300">
                    <span className="text-xs font-semibold opacity-80 uppercase">Completed</span>
                    <span className="text-xs opacity-40">
                      {new Date(session.updatedAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full studio-empty text-center">
              <div className="workspace-icon size-16 mx-auto mb-4">
                <History className="size-8" />
              </div>
              <p className="text-lg font-semibold opacity-70 mb-1">No sessions yet</p>
              <p className="text-sm opacity-50">Completed sessions will appear here.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default RecentSessions;
