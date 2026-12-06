
"use client";

type Props = {
    error: Error & { digest?: string };
    retry: () => void;
};

export default function ProjectsError({ error, retry }: Props) {
    return (
        <main className="flex min-h-[50vh] flex-col items-center justify-center p-8">
            <h1 className="text-3xl font-bold text-red-600 mb-4">
                Something Went Wrong!
            </h1>

            <p className="text-gray-600 mb-6">
                {error.message}
            </p>

            <button
                onClick={retry}
                className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
            >
                Try Again
            </button>
        </main>
    );
}
