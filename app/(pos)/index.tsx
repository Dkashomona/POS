import TabletPOS from "@/src/components/pos/TabletPOS";
import { initDB } from "@/src/services/offline/db";
import { useEffect } from "react";

export default function POS() {
  useEffect(() => {
    initDB();
  }, []);

  return <TabletPOS />;
}
