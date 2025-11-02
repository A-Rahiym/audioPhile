export function FeaturesList({ features }: { features: string[] }) {
  return (
    <div className="space-y-6">
      {features.map((feature, index) => (
        <p key={index} className="text-gray-600 leading-relaxed">
          {feature}
        </p>
      ))}
    </div>
  );
}