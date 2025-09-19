export interface Extension{
    name:string;
    description: string;
    logo: string;
    isActive: boolean;
}

export type FilterTypes = 'all' | 'active' | 'inactive';