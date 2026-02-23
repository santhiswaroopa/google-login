"use client";

import { useSession, signOut } from "next-auth/react";
import Image from "next/image";

export default function Dashboard() {
  const { data: session, status } = useSession();

  if (status === "loading") {
    return <div style={{ padding: 40 }}>Loading...</div>;
  }

  if (!session) {
    window.location.href = "/";
    return null;
  }

  return (
    <div className="layout">
      
      {/* Sidebar */}
      <aside className="sidebar">
        <h2 className="logo">SanthiApp</h2>

        <nav>
          <a className="active">Dashboard</a>
          <a>Projects</a>
          <a>Analytics</a>
          <a>Settings</a>
        </nav>
      </aside>

      {/* Main Content */}
      <div className="content">

        {/* Topbar */}
        <header className="topbar">
          <h1>Dashboard</h1>

          <div className="profile">
            {session.user?.image && (
              <Image
                src={session.user.image}
                alt="profile"
                width={36}
                height={36}
                className="avatar"
              />
            )}
            <span>{session.user?.email}</span>

            <button
              className="logout"
              onClick={() => signOut({ callbackUrl: "/" })}
            >
              Logout
            </button>
          </div>
        </header>

        {/* Stats Section */}
        <div className="cards">
          <div className="card">
            <h3>Total Projects</h3>
            <p>12</p>
          </div>

          <div className="card">
            <h3>Active Tasks</h3>
            <p>48</p>
          </div>

          <div className="card">
            <h3>Notifications</h3>
            <p>5</p>
          </div>
        </div>

        {/* Welcome Section */}
        <div className="welcome">
          <h2>Welcome back 👋</h2>
          <p>
            You are logged in as <strong>{session.user?.email}</strong>
          </p>
        </div>
      </div>
    </div>
  );
}