import ProjectsHeader from './ProjectsHeader';
import ProjectsDescription from './ProjectsDescription';
import ProjectsCards from './ProjectsCards';

export default function ProjectsContent() {
    return (
        <main id="main" className="mx-auto max-w-210 px-8 py-3 md:px-6 mt-16">
            <ProjectsHeader />
            <ProjectsDescription />
            <ProjectsCards />
        </main>
    );
}
