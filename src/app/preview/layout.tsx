import { Metadata } from "next";




export const metadata: Metadata = {
  title: "Devlink main layout",
  description: "Devlink limited plc",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
 

    <main className="">
     
        {children}
    
    </main>

    </>


       
  );
}
