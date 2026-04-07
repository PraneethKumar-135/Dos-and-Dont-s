"use client";

import { Provider } from "react-redux";
import { store } from "@/redux/store";
import { GoogleOAuthProvider } from "@react-oauth/google";
import { LoadScript } from "@react-google-maps/api";
import "@/utils/appInsights";

const libraries = ["places"];

export default function Providers({ children }) {
  return (
    <GoogleOAuthProvider clientId={process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID}>
      <LoadScript
        googleMapsApiKey={process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY}
        libraries={libraries}
        loadingElement={
          <div className="w-6 h-6 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mr-4 lg:hidden"></div>
        }
      >
        <Provider store={store}>{children}</Provider>
      </LoadScript>
    </GoogleOAuthProvider>
  );
}
