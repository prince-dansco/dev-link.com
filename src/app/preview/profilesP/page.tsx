
"use client";

import { useEffect } from "react";
import { useUserStore } from "../../store/useUserStore";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from 'next/link'

interface Link {
  id?: string;
  _id?: string;
  platform: string;
  url: string;
}

type PlatformKey = keyof typeof PLATFORM_CONFIGS;

const PLATFORM_CONFIGS = {
  GitHub: {
    color: "bg-[#1a1a1a] hover:bg-[#333333]",
    label: "GitHub",
  },
  LinkedIn: {
    color: "bg-[#0077B5] hover:bg-[#005885]",
    label: "LinkedIn",
  },
  Twitter: {
    color: "bg-[#1DA1F2] hover:bg-[#0d8fd9]",
    label: "Twitter",
  },
  YouTube: {
    color: "bg-[#FF0000] hover:bg-[#cc0000]",
    label: "YouTube",
  },
  Facebook: {
    color: "bg-[#1877F2] hover:bg-[#0d65d9]",
    label: "Facebook",
  },
  Instagram: {
    color: "bg-[#E1306C] hover:bg-[#c13584]",
    label: "Instagram",
  },
  Default: {
    color: "bg-[#633CFF] hover:bg-[#4e2ecc]",
    label: "Link",
  },
} as const;

function getPlatformConfig(platform: string) {
  return PLATFORM_CONFIGS[platform as PlatformKey] || PLATFORM_CONFIGS.Default;
}

export default function PreviewProfilePage() {
  const router = useRouter();
  const { user, links, loading, getUserProfile } = useUserStore();

  useEffect(() => {
    getUserProfile();
  }, [getUserProfile]);

  const fullName = user
    ? `${user.firstName || ""} ${user.lastName || ""}`.trim()
    : "";

  // Show loading spinner in the center when loading
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-4 border-[#633CFF] border-t-transparent rounded-full animate-spin" />
          <p className="text-gray-500 text-sm">Loading profile...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Top Bar - Always visible */}
      <header className="flex items-center justify-between px-6 py-4 bg-white border-b border-gray-100">
        <button
          onClick={() => router.back()}
          className="px-5 py-2.5 text-sm font-semibold text-[#633CFF] border-2 border-[#633CFF] rounded-lg hover:bg-[#633CFF]/5 transition-colors"
        >
          Back to Editor
        </button>

        <button
          onClick={() => navigator.clipboard.writeText(window.location.href)}
          className="px-5 py-2.5 text-sm font-semibold text-white bg-[#633CFF] rounded-lg hover:bg-[#4e2ecc] transition-colors"
        >
          Share Link
        </button>
      </header>

      <div className="h-77.5 bg-[#633CFF] rounded-b-[24px]" />

   
      <div className="flex justify-center -mt-57.5 px-4 pb-16">
        {!user ? (
        
          <div className="w-full max-w-87.25 bg-white rounded-3xl shadow-2xl shadow-black/10 px-14 py-12 flex items-center justify-center min-h-[400px]">
            <div className="text-center">
              <p className="text-gray-500 mb-4">Profile not found.</p>
              <Link href="/login" className="text-[#633CFF] hover:underline font-semibold">
                Session expired - Login again
              </Link>
            </div>
          </div>
        ) : (
         
          <div className="w-full max-w-87.25 bg-white rounded-3xl shadow-2xl shadow-black/10 px-14 py-12 flex flex-col items-center gap-6">
           
            <div className="w-26 h-26 rounded-full ring-4 ring-white shadow-lg overflow-hidden flex-shrink-0">
              {user.profileImage ? (
                <Image
                  src={user.profileImage}
                  alt={fullName}
                  width={104}
                  height={104}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-[#633CFF]/20 flex items-center justify-center">
                  <span className="text-3xl font-bold text-[#633CFF]">
                    {fullName ? fullName[0].toUpperCase() : "?"}
                  </span>
                </div>
              )}
            </div>

            {/* Name and Email */}
            <div className="flex flex-col items-center gap-1 text-center">
              <h1 className="text-[32px] font-bold text-gray-900 leading-tight">
                {fullName || "Anonymous"}
              </h1>

              {user.email && (
                <p className="text-gray-500 text-sm">{user.email}</p>
              )}
            </div>

            
            <div className="w-full flex flex-col gap-3 mt-2">
              {links && links.length > 0 ? (
                links.map((link: Link, i: number) => {
                  const cfg = getPlatformConfig(link.platform);
                  const linkId = link._id || link.id;

                  return (
                    <a
                      key={linkId}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex items-center justify-between w-full px-4 py-3.5 rounded-xl text-white text-sm font-medium transition-colors duration-200 ${cfg.color}`}
                      style={{ animationDelay: `${i * 0.07}s` }}
                    >
                      <span>{link.platform}</span>

                       <svg
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M3 8h10M9 4l4 4-4 4"
                        stroke="white"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    </a>
                  );
                })
              ) : (
                <p className="text-center text-gray-400 text-sm py-4">
                  No links added yet.
                </p>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}