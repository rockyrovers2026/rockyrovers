import React from 'react';

const ProjectGallery: React.FC = () => {
    const projects = [
        {
            title: 'Project 1',
            description: 'Description of Project 1',
            imageUrl: '/path/to/image1.jpg'
        },
        {
            title: 'Project 2',
            description: 'Description of Project 2',
            imageUrl: '/path/to/image2.jpg'
        },
        {
            title: 'Project 3',
            description: 'Description of Project 3',
            imageUrl: '/path/to/image3.jpg'
        }
    ];

    return (
        <div className="project-gallery">
            <h2>Project Gallery</h2>
            <div className="gallery">
                {projects.map((project, index) => (
                    <div key={index} className="gallery-item">
                        <img src={project.imageUrl} alt={project.title} />
                        <h3>{project.title}</h3>
                        <p>{project.description}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ProjectGallery;