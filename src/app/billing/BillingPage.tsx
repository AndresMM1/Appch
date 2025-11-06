"use client";

import { useState, useEffect } from "react";
import { Link } from 'react-router-dom';
import type { ServiceDetails, Incident, IncidentUpdate, Repository, CloudResource, Diagram } from "../../lib/toil/types";
import { Button } from "../../components/ui/button";
import {
  ArrowLeft,
  Loader2,
  Users,
  Code,
  Mail,
  GitBranch,
  Cloud,
  Server,
  Database,
  Network,
  Target,
  AlertTriangle,
  History,
  FileText,
  ExternalLink
} from "lucide-react";
import { Badge } from "../../components/ui/badge";
import { Separator } from "../../components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../components/ui/tabs";
import { getIncidents, getIncidentUpdates } from "../../lib/data";


// Import mock data directly
import { mockBillingDetails } from "../../lib/toil/billingData";



export default function BillingPage() {
  const [service, setService] = useState<ServiceDetails | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [latestIncident, setLatestIncident] = useState<Incident | null>(null);
  const [latestUpdate, setLatestUpdate] = useState<IncidentUpdate | null>(null);
  const [activeTab, setActiveTab] = useState("general");

  useEffect(() => {
    async function fetchData() {
      setIsLoading(true);
      try {
        // Directly use the first mock service detail
        const fetchedService = mockBillingDetails[0];
        
        if (fetchedService) {
          // Simulate network delay
          await new Promise(resolve => setTimeout(resolve, 300));
          setService(fetchedService);

          const allIncidents = await getIncidents();
          const serviceIncidents = allIncidents.filter((i: Incident) => i.service === fetchedService.name);
          const mostRecentIncident = serviceIncidents.length > 0 ? serviceIncidents[0] : null; // Assumes incidents are sorted by date desc
          
          if(mostRecentIncident) {
            setLatestIncident(mostRecentIncident);
            const updates = await getIncidentUpdates(mostRecentIncident.id);
            if(updates && updates.length > 0) {
                setLatestUpdate(updates[0]); // Assumes updates are sorted by date desc
            }
          }

        } else {
          setError("Los datos de ejemplo para el servicio no se pudieron cargar.");
        }
      } catch (e) {
        setError("Ocurrió un error al cargar los datos de ejemplo del servicio.");
        console.error(e);
      } finally {
        setIsLoading(false);
      }
    }

    fetchData();
  }, []);

  const cardStyle: React.CSSProperties = {
    border: '1px solid #e5e7eb',
    borderRadius: '0.75rem',
    backgroundColor: '#ffffff',
    boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
  };

  const cardHeaderStyle: React.CSSProperties = {
    padding: '1.5rem',
    borderBottom: '1px solid #e5e7eb',
  };
  
  const cardContentStyle: React.CSSProperties = {
    padding: '1.5rem',
  };
    
  const cardFooterStyle: React.CSSProperties = {
    padding: '1.5rem',
    paddingTop: '0',
  }

  const badgeStyle: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    padding: '0.25rem 0.75rem',
    borderRadius: '9999px',
    backgroundColor: '#f3f4f6',
    color: '#374151',
    fontSize: '0.75rem',
    fontWeight: 500,
  }
  
  const buttonStyle: React.CSSProperties = {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '0.5rem',
      padding: '0.5rem 1rem',
      border: '1px solid #d1d5db',
      borderRadius: '0.375rem',
      backgroundColor: 'transparent',
      cursor: 'pointer'
  }

  if (isLoading) {
    return (
      <div style={{ display: 'flex', height: '100vh', alignItems: 'center', justifyContent: 'center' }}>
        <Loader2 className="h-24 w-24 animate-spin text-primary opacity-50" />
      </div>
    );
  }

  if (error || !service) {
    return (
        <div className="flex min-h-screen items-center justify-center">
            <div style={cardStyle}>
                <div style={cardHeaderStyle}>
                    <h3 style={{fontSize: '1.25rem', fontWeight: 600}}>Servicio no encontrado</h3>
                </div>
                <div style={cardContentStyle}>
                    <p>{error || "El servicio que estás buscando no existe."}</p>
                </div>
                 <div style={{...cardFooterStyle, paddingTop: '1.5rem'}}>
                    <Link to="/services">
                        <button style={buttonStyle}>
                            <ArrowLeft className="mr-2 h-4 w-4" />
                            Volver a Servicios
                        </button>
                    </Link>
                </div>
            </div>
        </div>
    );
  }

  return (
    <div style={{ maxWidth: '1280px', margin: 'auto', padding: '2rem', fontFamily: 'sans-serif', color: '#111827' }}>
      <div style={cardStyle}>
        <div style={cardHeaderStyle}>
          <h1 style={{fontSize: '1.875rem', fontWeight: 700}}>{service.name}</h1>
          <p style={{fontSize: '1.125rem', color: '#6b7280', marginTop: '0.5rem'}}>{service.description}</p>
        </div>
        <div style={cardContentStyle}>
            <div style={{display: 'flex', flexWrap: 'wrap', gap: '1rem', fontSize: '0.875rem', marginBottom: '1.5rem'}}>
                <div style={{display: 'flex', alignItems: 'center', gap: '0.5rem'}}>
                    <Users />
                    <strong>Owner:</strong> <span style={badgeStyle}>{service.owner}</span>
                </div>
                <div style={{display: 'flex', alignItems: 'center', gap: '0.5rem'}}>
                    <Code />
                    <strong>Squad:</strong> <span style={badgeStyle}>{service.squad}</span>
                </div>
            </div>

            <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1rem', marginBottom: '1.5rem'}}>
                <div style={cardStyle}>
                    <div style={{...cardHeaderStyle, display:'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '0.5rem'}}>
                        <h4 style={{fontSize: '0.875rem', fontWeight: 500}}>Último Incidente</h4>
                        <FileText />
                    </div>
                    <div style={cardContentStyle}>
                        {latestIncident ? (
                            <>
                                <p style={{fontSize: '0.875rem', color: '#6b7280'}}>{latestIncident.description}</p>
                                <span style={{...badgeStyle, marginTop: '0.5rem'}}>{latestIncident.status}</span>
                            </>
                        ): (
                           <p style={{fontSize: '0.875rem', color: '#6b7280'}}>No hay incidentes registrados.</p> 
                        )}
                    </div>
                     {latestIncident && (
                        <div style={cardFooterStyle}>
                            <a href={`/incident/${latestIncident.id}`} style={{...buttonStyle, textDecoration: 'none', color: 'inherit'}}>
                                <ExternalLink />
                                Ver Incidente
                            </a>
                        </div>
                     )}
                </div>
                 <div style={cardStyle}>
                    <div style={{...cardHeaderStyle, display:'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '0.5rem'}}>
                        <h4 style={{fontSize: '0.875rem', fontWeight: 500}}>Último Cambio</h4>
                        <History />
                    </div>
                    <div style={cardContentStyle}>
                         {latestUpdate ? (
                            <>
                                <p style={{fontSize: '0.875rem', color: '#6b7280'}}>{latestUpdate.text}</p>
                                <p style={{fontSize: '0.75rem', color: '#6b7280', marginTop: '0.5rem'}}>{new Date(latestUpdate.timestamp).toLocaleString()}</p>
                            </>
                        ): (
                             <p style={{fontSize: '0.875rem', color: '#6b7280'}}>No hay cambios registrados.</p>
                        )}
                    </div>
                </div>
            </div>
            
            <div>
                <div role="tablist" style={{display: 'flex', gap: '0.25rem', backgroundColor: '#f3f4f6', borderRadius: '0.5rem', padding: '0.25rem'}}>
                    <button role="tab" style={{...buttonStyle, border: 'none', backgroundColor: activeTab === 'general' ? '#ffffff' : 'transparent', flex: 1}} onClick={() => setActiveTab('general')}>General</button>
                    <button role="tab" style={{...buttonStyle, border: 'none', backgroundColor: activeTab === 'infra' ? '#ffffff' : 'transparent', flex: 1}} onClick={() => setActiveTab('infra')}>Infraestructura</button>
                    <button role="tab" style={{...buttonStyle, border: 'none', backgroundColor: activeTab === 'diagrams' ? '#ffffff' : 'transparent', flex: 1}} onClick={() => setActiveTab('diagrams')}>Diagramas</button>
                </div>
                {activeTab === 'general' && (
                    <div style={{paddingTop: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem'}}>
                        <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem'}}>
                             <div>
                                <h3 style={{display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.125rem', fontWeight: 600, marginBottom: '0.75rem' }}><Target />Propósito del Servicio</h3>
                                <p style={{color: '#6b7280'}}>{service.purpose}</p>
                            </div>
                            <div>
                                <h3 style={{display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.125rem', fontWeight: 600, marginBottom: '0.75rem' }}><AlertTriangle/>Impacto de Falla</h3>
                                <p style={{color: '#6b7280'}}>{service.failureImpact}</p>
                            </div>
                        </div>
                         <hr style={{borderTop: '1px solid #e5e7eb'}}/>
                        <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem'}}>
                            <div>
                                <h3 style={{fontSize: '1.125rem', fontWeight: 600, marginBottom: '0.75rem'}}>Contactos</h3>
                                <div style={{display: 'flex', flexDirection: 'column', gap: '0.75rem'}}>
                                    <p style={{display: 'flex', alignItems: 'center', gap: '0.5rem'}}><Users/> <strong>Líder Técnico:</strong> {service.contacts.technicalLead.name} <a href={`mailto:${service.contacts.technicalLead.email}`}><Mail /></a></p>
                                    <p style={{display: 'flex', alignItems: 'center', gap: '0.5rem'}}><Users/> <strong>Product Owner:</strong> {service.contacts.productOwner.name} <a href={`mailto:${service.contacts.productOwner.email}`}><Mail /></a></p>
                                </div>
                            </div>
                             <div>
                                <h3 style={{fontSize: '1.125rem', fontWeight: 600, marginBottom: '0.75rem'}}>Repositorios</h3>
                                <ul style={{display: 'flex', flexDirection: 'column', gap: '0.5rem', listStyle: 'none', padding: 0}}>
                                {service.repositories.map((repo: Repository) => (
                                    <li key={repo.name} style={{display: 'flex', alignItems: 'center', gap: '0.5rem'}}>
                                    <GitBranch />
                                    <a href={repo.url} target="_blank" rel="noopener noreferrer" style={{color: '#3b82f6', textDecoration: 'none'}}>{repo.name}</a>
                                    </li>
                                ))}
                                </ul>
                            </div>
                            <div style={{gridColumn: 'span 2'}}>
                                <h3 style={{fontSize: '1.125rem', fontWeight: 600, marginBottom: '0.75rem'}}>Tecnologías</h3>
                                <div style={{display: 'flex', flexWrap: 'wrap', gap: '0.5rem'}}>
                                {service.technologies.map((tech: string) => <span key={tech} style={{...badgeStyle, border: '1px solid #e5e7eb'}}>{tech}</span>)}
                                </div>
                            </div>
                        </div>
                    </div>
                )}
                {activeTab === 'infra' && (
                     <div style={{paddingTop: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem'}}>
                         <h3 style={{fontSize: '1.125rem', fontWeight: 600, marginBottom: '0.75rem'}}>Infraestructura en Cloud</h3>
                         <div style={{display: 'flex', flexDirection: 'column', gap: '1rem'}}>
                            <p style={{display: 'flex', alignItems: 'center', gap: '0.5rem'}}><Cloud /> <strong>Proveedor:</strong> {service.cloudInfrastructure.provider}</p>
                            <p style={{display: 'flex', alignItems: 'center', gap: '0.5rem'}}><Cloud /> <strong>Región:</strong> {service.cloudInfrastructure.region}</p>
                            <div>
                                <h4 style={{fontWeight: 600, marginBottom: '0.5rem'}}>Recursos Principales:</h4>
                                <ul style={{listStyle: 'disc', paddingLeft: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.25rem'}}>
                                {service.cloudInfrastructure.resources.map((res: CloudResource) => {
                                    let Icon = Server;
                                    if (res.type.toLowerCase().includes('sql') || res.type.toLowerCase().includes('db')) Icon = Database;
                                    return (
                                        <li key={res.name} style={{display: 'flex', alignItems: 'center', gap: '0.5rem'}}>
                                        <Icon /> {res.type}: <strong>{res.name}</strong>
                                        </li>
                                    );
                                })}
                                </ul>
                            </div>
                         </div>
                    </div>
                )}
                {activeTab === 'diagrams' && (
                    <div style={{paddingTop: '1.5rem'}}>
                        <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem'}}>
                            {service.diagrams.map((diagram: Diagram) => (
                                <div key={diagram.name} style={cardStyle}>
                                    <div style={{...cardHeaderStyle, paddingBottom: '1rem'}}>
                                        <h4 style={{fontSize:'1rem', display: 'flex', alignItems: 'center', gap: '0.5rem'}}><Network />{diagram.name}</h4>
                                    </div>
                                    <div style={cardContentStyle}>
                                        <img src={diagram.url} alt={diagram.name} style={{width: '100%', borderRadius: '0.5rem', border: '1px solid #e5e7eb'}} />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
      </div>
    </div>
  );
}
