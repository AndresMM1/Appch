export interface Contact {
    name: string;
    email: string;
  }
  
  export interface Repository {
    name: string;
    url: string;
  }
  
  export interface CloudResource {
    name: string;
    type: string;
  }
  
  export interface Diagram {
    name: string;
    url: string;
  }
  
  export interface ServiceDetails {
    name: string;
    description: string;
    owner: string;
    squad: string;
    purpose: string;
    failureImpact: string;
    contacts: {
      technicalLead: Contact;
      productOwner: Contact;
    };
    repositories: Repository[];
    technologies: string[];
    cloudInfrastructure: {
      provider: string;
      region: string;
      resources: CloudResource[];
    };
    diagrams: Diagram[];
  }
  
  export interface Incident {
    id: string;
    service: string;
    description: string;
    status: string;
    timestamp: string;
  }
  
  export interface IncidentUpdate {
    id: string;
    incidentId: string;
    text: string;
    timestamp: string;
  }
  