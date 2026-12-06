
import Link from "next/link";
import { projects } from "@/lib/projects";

export default function ProjectsPage() {
    return (
        <main className="max-w-5xl mx-auto p-8">
            <h1 className="text-4xl font-bold mb-6">
                My Projects
            </h1>

            <div className="grid gap-5">
                {projects.map((project) => (
                    <div
                        key={project.slug}
                        className="border rounded-xl p-6 shadow-sm"
                    >
                        <h2 className="text-2xl font-bold mb-2">
                            {project.name}
                        </h2>

                        <p className="text-gray-600 mb-4">
                            {project.description}
                        </p>

                        <Link
                            href={`/projects/${project.slug}`}
                            className="text-blue-600 hover:underline"
                        >
                            View Project →
                        </Link>
                    </div>
                ))}
            </div>
        </main>
    );
}
