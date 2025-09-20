"use client"
import Both from "./Both";
import ClientOnly from "./ClientOnly";
import ServerOnly from "./ServerOnly";

export default function Home() {
  return (
    <main>
      <Both></Both>
      {/* <ClientOnly></ClientOnly> */}
      <ServerOnly></ServerOnly>
    </main>
  );
}
