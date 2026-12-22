import HealthcareLoader from "@/components/ui/HealthcareLoader";

export default function DashboardLoading() {
  return (
    <HealthcareLoader
      sublabel="Sync Healthcare Portal"
      label="Preparing your clinical workspace..."
    />
  );
}
