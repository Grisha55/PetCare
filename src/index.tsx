import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import App from "./app/App";

import { ThemeProvider } from "./app/providers/ThemeProvider";
import { AuthProvider } from "./app/providers/auth-provider";
import { PetProvider } from "./app/providers/pet-provider/PetProvider";
import { MedicalRecordsProvider } from "./app/providers/medical-records-provider/ui/MedicalRecordsProvider";
import { PassportProvider } from "./entities/passport/context";
import { ProfileProvider } from "./app/providers/profile-provider/ProfileProvider";
import { Provider } from "react-redux";
import { store } from "./shared/lib/redux/redux";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./shared/api/query-client";
import { SpeedInsights } from "@vercel/speed-insights/react";
import { AppPermissionsProvider } from "./shared/lib/authorization/AppCan";

createRoot(document.getElementById("root")!).render(
  <Provider store={store}>
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <ThemeProvider>
          <AuthProvider>
            <AppPermissionsProvider>
              <PetProvider>
                <PassportProvider>
                  <MedicalRecordsProvider>
                    <ProfileProvider>
                      <App />
                      <SpeedInsights />
                    </ProfileProvider>
                  </MedicalRecordsProvider>
                </PassportProvider>
              </PetProvider>
            </AppPermissionsProvider>
          </AuthProvider>
        </ThemeProvider>
      </BrowserRouter>
    </QueryClientProvider>
  </Provider>,
);
