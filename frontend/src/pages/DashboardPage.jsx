import { Bar } from "../components/loading/Skeletons";
import { useNavigate } from "react-router";
import { useUser } from "@clerk/clerk-react";
import { useState } from "react";
import { useActiveSessions, useCreateSession, useMyRecentSessions } from "../hooks/useSessions";

import "../styles/dashboard.css";
import Navbar from "../components/layout/Navbar";
import WelcomeSection from "../components/dashboard/WelcomeSection";
import StatsCards from "../components/dashboard/StatsCards";
import ActiveSessions from "../components/dashboard/ActiveSessions";
import RecentSessions from "../components/dashboard/RecentSessions";
import CreateSessionModal from "../components/dashboard/CreateSessionModal";

function DashboardPage() {
  const navigate = useNavigate();
  const { user } = useUser();
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [roomConfig, setRoomConfig] = useState({ problem: "", difficulty: "" });

  const createSessionMutation = useCreateSession();

  const active = useActiveSessions();
  const recent = useMyRecentSessions();

  const handleCreateRoom = () => {
    if (!roomConfig.problem || !roomConfig.difficulty) return;

    createSessionMutation.mutate(
      {
        problem: roomConfig.problem,
        difficulty: roomConfig.difficulty.toLowerCase(),
      },
      {
        onSuccess: (data) => {
          setShowCreateModal(false);
          navigate(`/session/${data.session._id}`);
        },
      }
    );
  };

  const activeSessions = active.data?.sessions || [];
  const recentSessions = recent.data?.sessions || [];

  const isUserInSession = (session) => {
    if (!user.id) return false;

    return session.host?.clerkId === user.id || session.participant?.clerkId === user.id;
  };

  return (
    <>
      <div className="studio-dashboard min-h-screen">
        <Navbar />
        <main className="studio-main">
          <WelcomeSection onCreateSession={() => setShowCreateModal(true)} />
          <StatsCards
            activeSessionsCount={active.isLoading ? <Bar className="h-7 w-8" /> : active.data ? activeSessions.length : "..."}
            recentSessionsCount={recent.isLoading ? <Bar className="h-7 w-8" /> : recent.data ? recentSessions.length : "..."}
          />
          <div className="studio-panels">
            <ActiveSessions
              sessions={activeSessions}
              isLoading={active.isLoading}
              error={active.isError && "Live sessions could not be loaded."}
              isRetrying={active.isFetching} onRetry={active.refetch}
              isUserInSession={isUserInSession}
            />
            <RecentSessions
              sessions={recentSessions}
              isLoading={recent.isLoading}
              error={recent.isError && "Session history could not be loaded."}
              isRetrying={recent.isFetching}
              onRetry={recent.refetch}
            />
          </div>
        </main>
      </div>

      <CreateSessionModal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        roomConfig={roomConfig}
        setRoomConfig={setRoomConfig}
        onCreateRoom={handleCreateRoom}
        isCreating={createSessionMutation.isPending}
        error={createSessionMutation.error}
      />
    </>
  );
}

export default DashboardPage;
