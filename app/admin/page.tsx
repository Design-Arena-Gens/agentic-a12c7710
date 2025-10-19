import LeadForm from "../../components/LeadForm";

export default function AdminPage() {
  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-semibold mb-4">Add Lead</h1>
      <LeadForm />
    </div>
  );
}
