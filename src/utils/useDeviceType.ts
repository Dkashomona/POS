import { useWindowDimensions } from "react-native";

export function useDeviceType() {
  const { width } = useWindowDimensions();

  if (width < 600) return "phone";
  if (width < 1024) return "tablet";
  return "desktop";
}
