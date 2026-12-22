import HealthcareLoader from "@/components/ui/HealthcareLoader";

export default function AuthLoading({
  label = "Verifying secure session",
}: {
  label?: string;
}) {
  return (
    <HealthcareLoader
      fullScreen
      sublabel="Sync Healthcare Security"
      label={`${label}...`}
    />
  );
}
