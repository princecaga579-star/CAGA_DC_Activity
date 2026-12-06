
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProjectBySlug } from "@/lib/projects";

type Props = {
    params: Promise<{
        slug: string;
    }>;
};

export default async function ProjectPage({ params }: Props) {
    const { slug } = await params;

    // Trigger an error for the broken project.
    if (slug === "broken") {
        throw new Error("This project failed to load!");
    }

    const project = getProjectBySlug(slug);

    // Show not-found screen if project does not exist.
    if (!project) {
        notFound();
    }

    // Demo delay: wait 2 seconds to demonstrate loading.tsx.
    await new Promise((resolve) => setTimeout(resolve, 2000));

    return (
        <main className="max-w-4xl mx-auto p-8">
            <h1 className="text-4xl font-bold mb-4">
                {project.name}
            </h1>

            <p className="text-lg text-gray-600 mb-6">
                {project.description}
            </p>

            <Link
                href="/projects"
                className="text-blue-600 hover:underline"
            >
                ← Back to Projects
            </Link>
        </main>
    );
}
