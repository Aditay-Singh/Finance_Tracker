import React from "react";
import { SignIn } from "@clerk/clerk-react";

export const Auth = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-4 text-white">
      <div className="w-full max-w-md p-6 bg-white/10 rounded-xl shadow-lg">
        <h1 className="text-3xl font-bold mb-6 text-center">Welcome</h1>
        <SignIn
          appearance={{
            baseTheme: "dark",
            variables: {
              colorPrimary: "#8b5cf6",
              colorBackground: "rgba(255,255,255,0.1)",
              colorText: "#fff",
            },
          }}
        />
      </div>
    </div>
  );
};
