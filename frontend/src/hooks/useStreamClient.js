import { useState, useEffect } from "react";
import { StreamChat } from "stream-chat";
import { useAuth } from "@clerk/clerk-react"; 
import toast from "react-hot-toast";
import { initializeStreamClient, disconnectStreamClient } from "../lib/stream";
import { sessionApi } from "../api/sessions";

function useStreamClient(session, loadingSession, isHost, isParticipant) {
  const { getToken } = useAuth(); 
  const [streamClient, setStreamClient] = useState(null);
  const [call, setCall] = useState(null);
  const [chatClient, setChatClient] = useState(null);
  const [channel, setChannel] = useState(null);
  const [isInitializingCall, setIsInitializingCall] = useState(true);

  useEffect(() => {
    let videoCall = null;
    let chatClientInstance = null;
    let isMounted = true; 

    const initCall = async () => {
      if (!session?.callId) return;
      if (!isHost && !isParticipant) return;
      if (session.status === "completed") return;

      // 🔥 CRITICAL CHECK: Agar pehle se connect ho chuka hai ya process mein hai, toh block karo
      if (streamClient || call || chatClient) return;

      try {
        setIsInitializingCall(true);
        const clerkToken = await getToken();
        const response = await sessionApi.getStreamToken(clerkToken);
        const { token, userId, userName, userImage } = response;

        if (!isMounted) return;

        // 1. Initialize Video Client safely
        const client = await initializeStreamClient(
          { id: userId, name: userName, image: userImage },
          token
        );

        if (!isMounted) return;
        setStreamClient(client);

        videoCall = client.call("default", session.callId);
        await videoCall.join({ create: false });
        
        if (!isMounted) {
          if (videoCall.state.status !== "left") await videoCall.leave();
          return;
        }
        setCall(videoCall);

        // 2. Initialize Chat Client safely (Check if instance already exists to avoid consecutive calls)
        const apiKey = import.meta.env.VITE_STREAM_API_KEY;
        chatClientInstance = StreamChat.getInstance(apiKey);

        // Sirf tabhi connect karenge jab chat client pehle se connected NA ho
        if (!chatClientInstance.userID) {
          await chatClientInstance.connectUser(
            { id: userId, name: userName, image: userImage },
            token
          );
        }
        
        if (!isMounted) return;
        setChatClient(chatClientInstance);

        const chatChannel = chatClientInstance.channel("messaging", session.callId);
        await chatChannel.watch();
        
        if (!isMounted) return;
        setChannel(chatChannel);
      } catch (error) {
        if (isMounted) {
          toast.error("Failed to join video call");
        }
        console.error("Error init call", error);
      } finally {
        if (isMounted) {
          setIsInitializingCall(false);
        }
      }
    };

    if (session && !loadingSession) initCall();

    return () => {
      isMounted = false; 
      
      (async () => {
        if (videoCall) {
          try {
            if (videoCall.state && videoCall.state.status !== "left") {
              await videoCall.leave();
              console.log("Stream Video Call left.");
            }
          } catch (error) {
            console.log("Video leave ignored:", error.message);
          }
        }

        if (chatClientInstance) {
          try {
            await chatClientInstance.disconnectUser();
            console.log("Stream Chat disconnected.");
          } catch (error) {
            console.error("Chat disconnect error:", error);
          }
        }

        try {
          await disconnectStreamClient();
        } catch (error) {
          console.error("Global Client disconnect error:", error);
        }
      })();
    };
    // 🔥 OPTIMIZATION: Dependency array ko stable rakhein taaki baar-baar call trigger na ho
  }, [session?.callId, session?.status, loadingSession, isHost, isParticipant]); 

  return {
    streamClient,
    call,
    chatClient,
    channel,
    isInitializingCall,
  };
}

export default useStreamClient;