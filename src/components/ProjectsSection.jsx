import { ArrowRight, ExternalLink, Github } from 'lucide-react'
import React from 'react'

const projects = [
    {
        id: 1,
        title: "Contact App",
        description: "A beautiful contact app using React.",
        image: "/images/image1.png",
        tags: ["React", "JavaScript"],
        demoUrl: "#",
        githubUrl: "#"
    },
    {
        id: 2,
        title: "Ritu_creation",
        description: "A shoping app using React.",
        image: "/images/image2.png",
        tags: ["React", "Bootstrap"],
        demoUrl: "#",
        githubUrl: "#"
    },
    {
        id: 3,
        title: "My Portfolio",
        description: "A beautiful webpage using React.",
        image: "/images/image3.png",
        tags: ["React", "TailwindCSS"],
        demoUrl: "#",
        githubUrl: "#"
    },
]


function ProjectsSection() {
    return (
        <section id="project" className='py-24 px-4 relative'>
            <div className='container mx-auto max-w-5xl'>
                <h2 className='text-3xl md:text-4xl font-bold mb-4 text-center'>Featured <span className='text-primary'>Projects</span></h2>
                <p className='text-center text-muted-foreground mb-12 max-w-2xl mx-auto'>
                    Here are some of my recent projects. Each project was carefully
                    crafted with attention to detail, performance, and user experience.
                </p>

                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
                    {projects.map((project, key) => (
                        <div key={key} className='group bg-card rounded-lg overflow-hidden shadow-xs card-hover'>
                            <div className='h-48 overflow-hidden'>
                                <img src={project.image} alt={project.title}
                                    className='w-full h-full object-cover transition-transform duration-500 group-hover:scale-110' />
                            </div>
                            <div className='p-6'>
                                <div className='flex flex-wrap gap-2 mb-4'>
                                    {project.tags.map((tag) => (
                                        <span className='px-2 py-1 text-xs border font-medium rounded-full bg-primary/20 text-secondary-foreground'>{tag}</span>
                                    ))}
                                </div>

                                <h3 className='text-xl font-semibold mb-1'>{project.title}</h3>
                                <p className='text-muted-foreground text-sm mb-4'>{project.description}</p>
                                <div className='flex justify-between items-center'>
                                    <div className='flex space-x-3'>
                                        <a href={project.demoUrl}
                                            target='_blank'
                                            className='text-foreground/80 hover:text-primary transtion-colors duration-300'>
                                            <ExternalLink size={20} />
                                        </a>
                                        <a href={project.githubUrl}
                                            target='_blank'
                                            className='text-foreground/80 hover:text-primary transtion-colors duration-300'>
                                            <Github size={20} />
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
                <div className='text-center mt-12'>
                    <a href="https://github.com/kapiltaral" target='_blank' className='cosmic-button w-fit flex items-center mx-auto gap-2'>
                        Check My Github <ArrowRight size={16} />
                    </a>
                </div>
            </div>
        </section>
    )
}

export default ProjectsSection