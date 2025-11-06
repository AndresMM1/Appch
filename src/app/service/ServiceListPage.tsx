import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Loader2, Search, Server, Database, Cloud, Users, Box, Globe, Zap, Wifi, Key } from 'lucide-react';

type Service = {
  SERVICE_NAME: string;
  Canal: string | null;
};

// Return an icon element based on a canal name (case-insensitive checks)
function getCanalIcon(canal?: string | null) {
  if (!canal) return <Box size={16} color="#6b7280" />;
  const c = canal.toLowerCase();
  if (c.includes('switch') || c.includes('switches')) return <Server size={16} color="#6b7280" />;
  if (c.includes('transvers') || c.includes('transversal')) return <Database size={16} color="#6b7280" />;
  if (c.includes('cloud')) return <Cloud size={16} color="#6b7280" />;
  if (c.includes('access') || c.includes('manager') || c.includes('auth') || c.includes('idm')) return <Users size={16} color="#6b7280" />;
  if (c.includes('digipass') || c.includes('token') || c.includes('2fa')) return <Key size={16} color="#6b7280" />;
  if (c.includes('network') || c.includes('net')) return <Wifi size={16} color="#6b7280" />;
  if (c.includes('zap') || c.includes('automation')) return <Zap size={16} color="#6b7280" />;
  if (c.includes('global') || c.includes('transversales')) return <Globe size={16} color="#6b7280" />;
  return <Box size={16} color="#6b7280" />;
}

export default function ServiceListPage() {
  const [services, setServices] = useState<Service[]>([]);
  const [filteredServices, setFilteredServices] = useState<Service[]>([]);
  const [canales, setCanales] = useState<string[]>([]);
  const [selectedCanal, setSelectedCanal] = useState<string>('All');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchServices() {
      setIsLoading(true);
      try {
        const response = await fetch('https://045498d8c2eae9f4994f58cd02cb99.e0.environment.api.powerplatform.com/powerautomate/automations/direct/workflows/04b1144263da4f43a8073aac608d2cb2/triggers/manual/paths/invoke?api-version=1&sp=%2Ftriggers%2Fmanual%2Frun&sv=1.0&sig=H8Dkdab2KfRMjcnNndqj3Y3-cukCBotl7JYnTZURPes');
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        const fetchedServices: Service[] = data.value.filter((s: Service) => s.SERVICE_NAME && s.Canal);
        
        setServices(fetchedServices);
        setFilteredServices(fetchedServices);

        const uniqueCanales = [...new Set(fetchedServices.map(s => s.Canal).filter(Boolean) as string[])];
        setCanales(['All', ...uniqueCanales]);

      } catch (e) {
        setError('Failed to fetch services.');
        console.error(e);
      } finally {
        setIsLoading(false);
      }
    }
    fetchServices();
  }, []);

  useEffect(() => {
    let result = services;

    if (selectedCanal !== 'All') {
      result = result.filter(service => service.Canal === selectedCanal);
    }

    if (searchTerm) {
      result = result.filter(service =>
        service.SERVICE_NAME.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredServices(result);
  }, [selectedCanal, searchTerm, services]);

  const cardStyle: React.CSSProperties = {
    border: '1px solid #e6edf3',
    borderRadius: '0.75rem',
    backgroundColor: '#ffffff',
    boxShadow: '0 4px 12px rgba(15,23,42,0.06)',
    padding: '1.5rem',
    width: '100%',
    maxWidth: 'none',
    boxSizing: 'border-box',
  };

  const inputGroupStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
    marginBottom: '1rem',
    flexWrap: 'wrap',
  };

  const inputStyle: React.CSSProperties = {
    flex: 1,
    minWidth: '220px',
    padding: '0.75rem 1rem',
    border: '1px solid #e6edf3',
    borderRadius: '0.5rem',
    backgroundColor: '#ffffff',
    color: '#111827',
    boxSizing: 'border-box',
    boxShadow: 'inset 0 1px 2px rgba(16,24,40,0.03)'
  };

  const selectStyle: React.CSSProperties = {
    width: '240px',
    minWidth: '160px',
    padding: '0.75rem 1rem',
    border: '1px solid #e6edf3',
    borderRadius: '0.5rem',
    appearance: 'none',
    backgroundColor: '#ffffff',
    color: '#111827',
    boxSizing: 'border-box',
    boxShadow: 'inset 0 1px 2px rgba(16,24,40,0.03)'
  };

  const canalBadgeStyle: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.5rem',
    padding: '0.35rem 0.6rem',
    borderRadius: '999px',
    backgroundColor: '#eef2f7',
    color: '#0f172a',
    fontSize: '0.875rem',
  };

  const hoverCardStyle: React.CSSProperties = {
    transition: 'transform 160ms ease, box-shadow 160ms ease',
  };

  if (isLoading) {
    return (
      <div style={{ display: 'flex', height: '100vh', alignItems: 'center', justifyContent: 'center' }}>
        <Loader2 className="h-24 w-24 animate-spin text-primary opacity-50" />
      </div>
    );
  }

  if (error) {
    return <div style={{textAlign: 'center', padding: '2rem'}}>{error}</div>;
  }

  return (
    // Full-bleed wrapper so the page can expand outside any centered root container
    <div style={{ position: 'relative', left: '50%', right: '50%', marginLeft: '-50vw', marginRight: '-50vw', width: '100vw', boxSizing: 'border-box', padding: '2rem', fontFamily: 'sans-serif', color: 'black', backgroundColor: '#ffffff' }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        
        <div style={{ ...cardStyle, padding: '1.25rem 1.5rem', marginBottom: '1.5rem' }}>
          <div style={inputGroupStyle}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flex: 1 }}>
              <Search size={18} color="#9ca3af" />
              <input
                type="text"
                placeholder="Buscar servicio..."
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                style={inputStyle}
                aria-label="Buscar servicio"
              />
            </div>

            <select
              value={selectedCanal}
              onChange={e => setSelectedCanal(e.target.value)}
              style={selectStyle}
              aria-label="Filtrar por canal"
            >
              {canales.map(canal => (
                <option key={canal} value={canal}>
                  {canal === 'All' ? 'Todos los Canales' : canal}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}>
          {filteredServices.map(service => (
            <Link to={`/service/${encodeURIComponent(service.SERVICE_NAME.trim())}`} key={service.SERVICE_NAME} style={{ textDecoration: 'none', color: 'inherit' }}>
              <div
                style={{ ...cardStyle, padding: '1.25rem', cursor: 'pointer', ...hoverCardStyle }}
                onMouseOver={(e) => { e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.boxShadow = '0 6px 18px rgba(15,23,42,0.12)'; }}
                onMouseOut={(e) => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = cardStyle.boxShadow as string; }}
              >
                <h3 style={{ fontWeight: 700, marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem', justifyContent: 'center' }}>
                  <span style={canalBadgeStyle}>{getCanalIcon(service.Canal)}{service.Canal ? <span style={{ marginLeft: '0.4rem' }}>{service.Canal}</span> : <span style={{ marginLeft: '0.4rem' }}>Canal</span>}</span>
                </h3>
                <h4 style={{ fontSize: '1.125rem', fontWeight: 700, margin: '0.75rem 0', textAlign: 'center' }}>{service.SERVICE_NAME}</h4>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
