"use client"
import { Button } from "@/components/ui/button";
import { Podcast } from "lucide-react";
import { useUser } from "@clerk/nextjs";
import { SignInButton, SignUpButton } from "@clerk/nextjs";
import Link from "next/link";

export default function HomePage() {
  const { isSignedIn } = useUser();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-4 bg-gray-950">
      <div className="flex flex-col items-center justify-between gap-6">
        <div className="w-[150px] h-[150px] bg-gray-900 rounded-full flex items-center justify-center">
          <Podcast className="text-white" size={100} />
        </div>
        <h1 className="text-4xl font-bold text-white text-center">Welcome to PodConnect</h1>
        <p className="text-lg text-gray-300 text-center max-w-md">Connect with your favorite podcasts, share your thoughts, and discover new ones!</p>

        {!isSignedIn && (
          <SignInButton mode="modal">
            <Button size={"lg"} variant={"secondary"} className="cursor-pointer w-64 text-lg font-medium">Get start Now</Button>
          </SignInButton>
        )}

        {isSignedIn && (
          <Link href="/chat">
            <Button size={"lg"} variant={"secondary"} className="cursor-pointer w-64 text-lg font-medium">Start Conversation Now</Button>
          </Link>
        )}

      </div>
    </div>
  )
}