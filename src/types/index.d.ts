// This file declares TypeScript types and interfaces used throughout the project.

interface Project {
    id: number;
    title: string;
    description: string;
    imageUrl: string;
}

interface RobotSpec {
    name: string;
    value: string;
}

interface TeamMember {
    name: string;
    role: string;
    bio: string;
}