import HealthcareLoader from "@/components/ui/HealthcareLoader";

export default function MarketingLoading() {
  return (
    <HealthcareLoader
      sublabel="Sync Healthcare"
      label="Loading doctors, products & care services..."
    />
  );
}
