import HealthcareLoader from "@/components/ui/HealthcareLoader";

export default function Loading() {
  return (
    <HealthcareLoader
      fullScreen
      sublabel="Sync Healthcare"
      label="Loading synchronized medical data..."
    />
  );
}
