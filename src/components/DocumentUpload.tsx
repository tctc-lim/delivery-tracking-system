'use client'

interface Props {
    deliveryId: string
    onUpload: (id: string, file: File) => void // Changed to pass file
}

export function DocumentUpload({ deliveryId, onUpload }: Props) {

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const selectedFile = e.target.files?.[0] || null
        if (selectedFile) {
            onUpload(deliveryId, selectedFile)
        }
    }

    return (
        <div className="space-y-4 p-4 border rounded-lg bg-white">
            <input
                type="file"
                accept=".pdf,.jpg,.png"
                onChange={handleChange}
                className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
            />
        </div>
    )
}