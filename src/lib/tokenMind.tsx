"use client";

import { useUserStore } from "@/app/store/useUserStore";
import React, { useEffect } from "react";
// import {useUserStore} from "../../store/useUserStore";

// interface TokenCheckerProps {
//   children: React.ReactNode;
// }

// export default function TokenChecker({ children }: TokenCheckerProps) {
//   const { checkTokenAndRedirect, startTokenChecker, stopTokenChecker } = useUserStore();

//   useEffect(() => {
//     checkTokenAndRedirect();

//     startTokenChecker(600000);

//     return () => {
//       stopTokenChecker();
//     };
//   }, [checkTokenAndRedirect, startTokenChecker, stopTokenChecker]);

//   useEffect(() => {
//     const handleUserActivity = () => {
//       const token = getTokenFromCookie();
//       if (token && isTokenExpired(token)) {
//         checkTokenAndRedirect();
//       }
//     };

//     window.addEventListener('click', handleUserActivity);
//     window.addEventListener('keydown', handleUserActivity);
//     window.addEventListener('scroll', handleUserActivity);

//     return () => {
//       window.removeEventListener('click', handleUserActivity);
//       window.removeEventListener('keydown', handleUserActivity);
//       window.removeEventListener('scroll', handleUserActivity);
//     };
//   }, [checkTokenAndRedirect]);

//   return <>{children}</>;
// }

// const getTokenFromCookie = () => {
//   if (typeof document === 'undefined') return null;

//   const cookies = document.cookie.split(';').reduce((acc, cookie) => {
//     const [key, value] = cookie.trim().split('=');
//     acc[key] = value;
//     return acc;
//   }, {} as Record<string, string>);

//   return cookies['jwt'] || null;
// };

// const isTokenExpired = (token: string): boolean => {
//   if (!token) return true;

//   try {
//     const base64Url = token.split('.')[1];
//     const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
//     const payload = JSON.parse(window.atob(base64));
//     const currentTime = Date.now() / 1000;
//     return payload.exp < currentTime;
//   } catch {
//     return true;
//   }
// };

import { usePathname } from "next/navigation";

// interface TokenCheckerProps {
//   children: React.ReactNode;
// }

// export default function TokenChecker({ children }: TokenCheckerProps) {
//   const pathname = usePathname();
//   const { checkTokenAndRedirect, startTokenChecker, stopTokenChecker } =
//     useUserStore();

//   useEffect(() => {
//     const publicRoutes = ["/login", "/signup", "/"];
//     if (publicRoutes.includes(pathname)) {
//       return;
//     }

//     checkTokenAndRedirect();
//     startTokenChecker(600000); 
//     return () => {
//       stopTokenChecker();
//     };
//   }, [pathname, checkTokenAndRedirect, startTokenChecker, stopTokenChecker]);

//   useEffect(() => {
//     const handleUserActivity = () => {
//       // Only check activity on protected routes
//       const publicRoutes = ["/login", "/signup", "/"];
//       if (publicRoutes.includes(pathname)) {
//         return;
//       }

//       const token = getTokenFromCookie();
//       if (token && isTokenExpired(token)) {
//         checkTokenAndRedirect();
//       }
//     };

//     window.addEventListener("click", handleUserActivity);
//     window.addEventListener("keydown", handleUserActivity);
//     window.addEventListener("scroll", handleUserActivity);

//     return () => {
//       window.removeEventListener("click", handleUserActivity);
//       window.removeEventListener("keydown", handleUserActivity);
//       window.removeEventListener("scroll", handleUserActivity);
//     };
//   }, [pathname, checkTokenAndRedirect]);

//   return <>{children}</>;
// }

// const getTokenFromCookie = () => {
//   if (typeof document === "undefined") return null;

//   const cookies = document.cookie.split(";").reduce(
//     (acc, cookie) => {
//       const [key, value] = cookie.trim().split("=");
//       acc[key] = value;
//       return acc;
//     },
//     {} as Record<string, string>,
//   );

//   return cookies["jwt"] || null;
// };

// const isTokenExpired = (token: string): boolean => {
//   if (!token) return true;

//   try {
//     const base64Url = token.split(".")[1];
//     const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
//     const payload = JSON.parse(window.atob(base64));
//     const currentTime = Date.now() / 1000;
//     return payload.exp < currentTime;
//   } catch {
//     return true;
//   }
// };

interface TokenCheckerProps {
  children: React.ReactNode;
}

export default function TokenChecker({ children }: TokenCheckerProps) {
  const pathname = usePathname();
  const { 
    checkTokenAndRedirect, 
    startTokenChecker, 
    stopTokenChecker,
    getTokenFromCookie,  // Get from store
    isTokenExpired       // Get from store
  } = useUserStore();

  useEffect(() => {
    const publicRoutes = ["/login", "/signup", "/"];
    if (publicRoutes.includes(pathname)) {
      return;
    }

    checkTokenAndRedirect();
    startTokenChecker(3600000); // 1 hour = 3,600,000ms
    
    return () => {
      stopTokenChecker();
    };
  }, [pathname, checkTokenAndRedirect, startTokenChecker, stopTokenChecker]);

  useEffect(() => {
    const handleUserActivity = () => {
      const publicRoutes = ["/login", "/signup", "/"];
      if (publicRoutes.includes(pathname)) {
        return;
      }

      const token = getTokenFromCookie();
      if (token && isTokenExpired(token)) {
        checkTokenAndRedirect();
      }
    };

    window.addEventListener("click", handleUserActivity);
    window.addEventListener("keydown", handleUserActivity);
    window.addEventListener("scroll", handleUserActivity);

    return () => {
      window.removeEventListener("click", handleUserActivity);
      window.removeEventListener("keydown", handleUserActivity);
      window.removeEventListener("scroll", handleUserActivity);
    };
  }, [pathname, checkTokenAndRedirect, getTokenFromCookie, isTokenExpired]);

  return <>{children}</>;
}