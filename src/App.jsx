import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { Dashboard } from "./Dashboard/Dashboard";
import { Auth } from "./Auth/Auth";
import { FinancialRecordsProvider } from "./Contexts/financial_record";
import {
  SignedIn,
  SignedOut,
  SignInButton,
  UserButton,
  RedirectToSignIn,
} from "@clerk/clerk-react";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  return (
    <Router>
      {/* Background */}
      <div className="absolute inset-0 z-[-20] bg-slate-950">
        <div className="absolute inset-0
          bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),
              linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)]
          bg-[size:14px_24px]
          [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]">
        </div>
      </div>

      <div className="relative min-h-screen p-6 text-white">
        {/* Navbar */}
        <div className="flex justify-between items-center mb-10 bg-black/30 backdrop-blur-md border border-white/10 px-6 py-3 rounded-2xl shadow-lg">
          <Link to="/" className="text-2xl font-bold text-white hover:text-pink-400 transition">
            Dashboard
          </Link>

          <SignedOut>
            <SignInButton mode="modal">
              <button className="text-white bg-gradient-to-br from-green-400 to-blue-600 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-green-200 dark:focus:ring-green-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center">
                Login
              </button>
            </SignInButton>
          </SignedOut>

          <SignedIn>
            <UserButton
              appearance={{
                elements: {
                  userButtonAvatarBox: "rounded-full ring-2 ring-pink-400",
                  userButtonTrigger: "hover:opacity-80 transition",
                },
              }}
            />
          </SignedIn>
        </div>

        {/* Routes */}
        <Routes>
          <Route
            path="/"
            element={
              <>
                <SignedIn>
                  <FinancialRecordsProvider>
                    <Dashboard />
                  </FinancialRecordsProvider>
                </SignedIn>
                <SignedOut>
                  <RedirectToSignIn />
                </SignedOut>
              </>
            }
          />
          <Route path="/auth" element={<Auth />} />
        </Routes>
      </div>

      {/* Toast Container */}
      <ToastContainer position="top-right" autoClose={3000} />
    </Router>
  );
}

export default App;
