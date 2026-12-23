import HealthcareLoader from "@/components/ui/HealthcareLoader";

export default function AuthLoading({
  label = "Verifying",
}: {
  label?: string;
}) {
  return (
    <HealthcareLoader
      fullScreen
      sublabel="Sync Healthcare "
      label={`${label}...`}
    />
  );
}
