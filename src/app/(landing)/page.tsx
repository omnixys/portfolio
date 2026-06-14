'use client';

import CinematicLanding from "@/components/cinematic/CinematicLanding";
import OmnixysLoader from "@/components/OmnixysLoader";
import { useState } from "react";

export default function Home() {

    const [loading, setLoading] = useState(true);

  if (loading) {
    return (
      <OmnixysLoader
        onComplete={() => setLoading(false)}
      />
    );
  }

  return <CinematicLanding />;
}
