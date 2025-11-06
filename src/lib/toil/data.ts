import type { ServiceDetails } from './types';

export const mockServiceDetails: ServiceDetails[] = [
  {
    name: "API de Facturación",
    description: "Servicio encargado de la generación y gestión de facturas para clientes. Se integra con sistemas contables y de pago.",
    owner: "Equipo Core",
    squad: "Finanzas Tech",
    purpose: "Centralizar y automatizar todo el ciclo de vida de la facturación, desde la creación hasta el registro del pago, asegurando la consistencia y reduciendo errores manuales.",
    failureImpact: "La facturación se detiene, afectando directamente el flujo de caja de la empresa. Los clientes no pueden recibir sus facturas, lo que genera retrasos en los pagos e insatisfacción.",
    contacts: {
      technicalLead: { name: "Ana Torres", email: "ana.torres@example.com" },
      productOwner: { name: "Carlos Luna", email: "carlos.luna@example.com" },
    },
    repositories: [
      { name: "billing-api", url: "https://github.com/example/billing-api" },
      { name: "billing-frontend", url: "https://github.com/example/billing-frontend" },
    ],
    technologies: ["Node.js", "TypeScript", "PostgreSQL", "Docker", "Kubernetes"],
    cloudInfrastructure: {
      provider: "AWS",
      region: "us-east-1",
      resources: [
        { type: "EKS Cluster", name: "prod-eks-cluster" },
        { type: "RDS PostgreSQL", name: "billing-db-prod" },
      ],
    },
    diagrams: [
      { name: "Diagrama de Arquitectura", url: "https://via.placeholder.com/800x600.png?text=Diagrama+de+Arquitectura" },
      { name: "Diagrama de Flujo de Facturación", url: "https://via.placeholder.com/800x600.png?text=Diagrama+de+Flujo" },
    ],
  },
];