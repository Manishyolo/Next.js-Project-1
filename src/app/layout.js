import Navbar from "@/components/Navbar";
import { ThemeProvider } from "@/components/themeProvider";
import "./globals.css";

export default function RootLayout({ children }) {
  return (
    <html suppressHydrationWarning lang="en" className={`h-full antialiased`}>
      <body className="min-h-full flex flex-col">
         <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          > 
          <Navbar />
        <div className="flex-1">{children}</div>
          </ThemeProvider>
        
      </body>
    </html>
  );
}
