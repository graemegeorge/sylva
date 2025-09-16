import { RealtimeChat } from "@/components/realtime-chat";
import { createClient } from "@/lib/supabase/server";

export default async function ChatPage() {
  const supabase = await createClient();

  // You can also use getUser() which will be slower.
  const { data } = await supabase.auth.getClaims();

  const user = data?.claims;
  return <RealtimeChat roomName="my-chat-room" username={user?.email} />;
}
