import type { Route } from "./+types/home";
import { Welcome } from "../welcome/welcome";
import { useEffect, useRef } from "react";
import { io } from "socket.io-client";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export default function Home() {
  const socketRef = useRef<ReturnType<typeof io> | null>(null);

  useEffect(() => {
    // Connect to Socket.io server
    socketRef.current = io("http://localhost:3000");

    socketRef.current.on("connect", () => {
      console.log("✅ Connected to server:", socketRef.current?.id);
    });

    socketRef.current.on("disconnect", () => {
      console.log("❌ Disconnected from server");
    });

    return () => {
      socketRef.current?.disconnect();
    };
  }, []);

  const handleClick = () => {
    console.log("Welcome to React Router!");
    // Send signal to server
    socketRef.current?.emit("client-signal", {
      message: "Hello from React client!",
      timestamp: new Date().toISOString(),
    });
  };

  return (
    <button
      className="bg-transparent px-4 py-2 rounded text-slate-900 dark:text-slate-100 hover:bg-slate-100/80 dark:hover:bg-slate-800/80"
      onClick={handleClick}
    >
      click me!
    </button>
  );
}
