import "./globals.css";
import { ProfileProvider } from "./context/ProfileContext";

export const metadata = {
  title: "Profile Manager",
  description: "3 Page React Demo",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <ProfileProvider>
          {children}
        </ProfileProvider>
      </body>
    </html>
  );
}
