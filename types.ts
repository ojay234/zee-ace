
export interface NavItem {
    label: string;
    path: string;
}

export interface Project {
    id: string;
    title: string;
    location: string;
    type: 'Residential' | 'Commercial' | 'Industrial';
    status: 'Completed' | 'Ongoing' | 'Upcoming';
    description: string;
    imageUrl: string;
    price?: string;
}

export interface Service {
    id: string;
    title: string;
    description: string;
    icon: React.ReactNode;
}

export interface TeamMember {
    id: string;
    name: string;
    role: string;
    bio: string;
    imageUrl: string;
}

export interface Message {
    role: 'user' | 'model';
    text: string;
}
