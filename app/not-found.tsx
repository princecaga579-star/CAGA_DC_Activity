
import Link from "next/link";

export default function NotFound() {
    return (
        <main className="flex min-h-[60vh] flex-col items-center justify-center p-8">
            <h1 className="text-7xl font-bold text-blue-600">
                404
            </h1>

            <h2 className="text-3xl font-bold mt-4">
                Project Not Found!
            </h2>

            <p className="text-gray-500 text-center mt-3 mb-6">
                Sorry, the project you are looking for does not exist.
                Please check the project name and try again.
            </p>

            <Link
                href="/"
                className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
            >
                Back to Home
            </Link>
        </main>
    );
}
