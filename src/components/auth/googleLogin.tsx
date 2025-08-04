"use client";

import React, { useState } from "react";
import { GoogleOAuthProvider, useGoogleLogin } from "@react-oauth/google";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import { Loader2 } from "lucide-react";
import api from "@/utils/api";

const GoogleLoginButton: React.FC = () => {
  const [isLoading, setIsLoading] = useState(false);

  const searchParams = useSearchParams();
  const login = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      setIsLoading(true);
      console.log(tokenResponse);
      try {
        const response = await api.post(
          `accounts/social-login/google/`, {
            access_token: tokenResponse.access_token,
          },
          
        );


        const data = response.data.data
        if (
          data?.user_details.country === null ||
          data?.user_details.user_type === null ||
          data?.user_details.gender === null
        ) {
          sessionStorage.setItem("newuser", "true");
        }

        try {
          const formData = new FormData();
          formData.append("token", data?.access);
          formData.append("refresh", data?.refresh);

          
            const callbackUrl = searchParams.get("callbackUrl");
            window.location.href = callbackUrl ?? "/dashboard";
          
        } catch {
          throw new Error(
            "Your account is verified, but login failed. Please try again."
          );
        }
      } catch (error: any) {
        alert(error.message);
      } finally {
        setIsLoading(false);
      }
    },
    onError: () => {
      alert("Google login failed. Please try again.");
    },
    flow: "implicit", // or 'auth-code' if your backend supports the authorization code flow
  });

  return (
    <>
      <div
        onClick={() => login()}
        className="flex items-center justify-center "
      >
        <div className="flex items-center gap-2 rounded-full bg-black text-yellow-400 border border-yellow-400 text-lg cursor-pointer transition-all hover:bg-yellow-400 hover:text-black hover:-translate-y-1 p-2">
          {isLoading && (
              <Loader2 className="animate-spin" />
          )}
          <Image
            src={"/images/svg/google.svg"}
            alt="google logo"
            width={100}
            height={100}
            className="w-5 h-5"
          />
          <p className="text-sm">Sign in with Google</p>
        </div>
      </div>
    </>
  );
};

const GoogleLoginComponent: React.FC = () => {
  return (
    <GoogleOAuthProvider clientId={process.env.NEXT_PUBLIC_AUTH_GOOGLE_ID!}>
      <GoogleLoginButton />
    </GoogleOAuthProvider>
  );
};

export default GoogleLoginComponent;
