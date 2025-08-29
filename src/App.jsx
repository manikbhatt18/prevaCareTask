import FeatureShowcase from "./components/FeatureShowcase";
export default function App() {
  return (
    <main>
      {/* filler content above */}
      <div style={{ height: "75vh" }} />
      <FeatureShowcase />
      {/* filler content below so scroll exits sticky */}
      <div style={{ height: "50vh" }} />
    </main>
  );
}

