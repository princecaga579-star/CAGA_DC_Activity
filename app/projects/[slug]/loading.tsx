
export default function Loading() {
    return (
        <main className="flex min-h-[50vh] flex-col items-center justify-center p-8">
            <div className="text-5xl animate-spin mb-4">
                ⏳
            </div>

            <h1 className="text-2xl font-bold">
                Loading Project...
            </h1>

            <p className="text-gray-500 mt-2">
                Please wait while your project loads.
            </p>
        </main>
    );
}
