import { JetBrains_Mono } from "next/font/google";
import Header from "@/components/layout/Header";
import PageTransition from "@/components/layout/PageTransition";
import StairTransition from "@/components/layout/StairTransition";
import ChatWrapper from "@/components/chat/ChatWrapper";
import MotionProvider from "@/components/layout/MotionProvider";
import { ThemeProvider } from "@/components/theme/ThemeProvider";

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-jetBrainsMono",
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800"],
});

export default function MainLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className={jetBrainsMono.variable}>
        <ThemeProvider>
          <MotionProvider>
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:font-semibold focus:text-primary"
            >
              Skip to content
            </a>
            <Header />
            <StairTransition />
            <div id="main-content" className="pb-20 sm:pb-0">
              <PageTransition>{children}</PageTransition>
            </div>
            <ChatWrapper />
          </MotionProvider>
        </ThemeProvider>
    </div>
  );
}
