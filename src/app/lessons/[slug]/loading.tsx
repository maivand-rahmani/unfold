import { messagesFor } from "@/shared/config/messages";

export default function Loading() {
  return (
    <p role="status" style={{ padding: "2rem" }}>
      {messagesFor().loading}
    </p>
  );
}
