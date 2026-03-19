import VendorDocumentsForm from "@/components/vendor/VendorDocumentsForm"

export default function VendorDocuments() {
  return (
    <div className="space-y-6">
      <div className="rounded-lg bg-white p-6 shadow">
        <h1 className="text-2xl font-semibold">Vendor Documents & Profile</h1>
        <p className="mt-2 text-sm text-gray-600">
          Add or update your vendor details below. Email and phone are pulled from your account and cannot be changed here.
        </p>
      </div>

      <VendorDocumentsForm />
    </div>
  )
}