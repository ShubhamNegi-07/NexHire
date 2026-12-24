import { VideoSkeleton } from "../loading/Skeletons";
import {
  CallControls,
  CallingState,
  SpeakerLayout,
  PaginatedGridLayout,
  useCallStateHooks,
} from "@stream-io/video-react-sdk";
import { FlipHorizontal2, MessageSquareIcon, UsersIcon, XIcon } from "lucide-react";
import { useState } from "react";
import { Channel, Chat, MessageInput, MessageList, Thread, Window } from "stream-chat-react";

import "@stream-io/video-react-sdk/dist/css/styles.css";
import "stream-chat-react/dist/css/v2/index.css";

function VideoCallUI({ chatClient, channel, onLeave }) {
  const { useCallCallingState, useParticipantCount, useHasOngoingScreenShare } = useCallStateHooks();
  const sharingScreen = useHasOngoingScreenShare();
  const callingState = useCallCallingState();
  const participantCount = useParticipantCount();
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [mirrorPreview, setMirrorPreview] = useState(false);

  if (callingState === CallingState.JOINING) {
    return <VideoSkeleton />;
  }

  return (
    <div className="h-full flex flex-col lg:flex-row gap-3 relative str-video">
      <div className="min-w-0 flex-1 flex flex-col gap-3">
        {/* Participants count badge and Chat Toggle */}
        <div className="flex flex-wrap items-center justify-between gap-2 bg-base-100 p-3 rounded-lg shadow">
          <div className="flex items-center gap-2">
            <UsersIcon className="w-5 h-5 text-primary" />
            <span className="font-semibold">
              {participantCount} {participantCount === 1 ? "participant" : "participants"}
            </span>
          </div>
          <div className="flex items-center gap-1">
          <button type="button" aria-label="Mirror my camera preview" aria-pressed={mirrorPreview}
            title="Mirror my camera preview" className={`btn btn-sm ${mirrorPreview ? "btn-primary" : "btn-ghost"}`}
            onClick={() => setMirrorPreview(value => !value)}>
            <FlipHorizontal2 className="size-4" />
          </button>
          {chatClient && channel && (
            <button
              aria-expanded={isChatOpen}
              onClick={() => setIsChatOpen(!isChatOpen)}
              className={`btn btn-sm gap-2 ${isChatOpen ? "btn-primary" : "btn-ghost"}`}
              title={isChatOpen ? "Hide chat" : "Show chat"}
            >
              <MessageSquareIcon className="size-4" />
              Chat
            </button>
          )}
          </div>
        </div>

        <div className="room-stage min-h-0 flex-1 rounded-xl overflow-hidden relative">
          {sharingScreen ? (
            <SpeakerLayout mirrorLocalParticipantVideo={mirrorPreview} />
          ) : (
            <PaginatedGridLayout mirrorLocalParticipantVideo={mirrorPreview} />
          )}
        </div>

        <div className="room-controls p-2 rounded-xl flex justify-center">
          <CallControls onLeave={onLeave} />
        </div>
      </div>

      {/* CHAT SECTION */}

      {chatClient && channel && isChatOpen && (
        <aside aria-label="Session chat" className="room-chat flex min-w-0 flex-col overflow-hidden">
          <div className="bg-neutral p-3 border-b border-neutral-content/20 flex items-center justify-between">
            <h3 className="font-semibold text-white">Session Chat</h3>
            <button
              onClick={() => setIsChatOpen(false)}
              className="text-neutral-content/80 hover:text-neutral-content transition-colors"
              title="Close chat"
            >
              <XIcon className="size-5" />
            </button>
          </div>
          <div className="flex-1 overflow-hidden stream-chat-dark">
            <Chat client={chatClient} theme="str-chat__theme-light">
              <Channel channel={channel}>
                <Window>
                  <MessageList />
                  <MessageInput />
                </Window>
                <Thread />
              </Channel>
            </Chat>
          </div>
        </aside>
      )}
    </div>
  );
}
export default VideoCallUI;
